import {
  consentAllowsSend,
  isCanadianProspect,
  normalizeMessageId,
  outboundMonthKey,
  outboundSentGeneration,
  outboundSentListSql,
  parseTrackingChecks,
  planGmailSentSync,
  setTrackingHost
} from "./chunk-GXLYO5TM.js";
import {
  DEFAULT_SEND_WINDOW,
  OUTBOUND_BRAND_LABELS,
  buildReachRegion,
  inboundBodyText,
  inspectInboundMail,
  isAddressChangePhrase,
  isBrandDomainEmail,
  normalizeSuggestedEmail,
  rankSuggestedEmails
} from "./chunk-DO7HYWKV.js";

// src/server/tables.ts
var IDENT = /^[a-z][a-z0-9_]*$/;
var OUTBOUND_TABLE_KEYS = [
  "settings",
  "mailboxes",
  "prospects",
  "campaigns",
  "enrollments",
  "messages",
  "suppressions",
  "activities",
  "email_events",
  "sends",
  "send_failures",
  "usage"
];
function ident(name) {
  if (!IDENT.test(name)) throw new Error(`Invalid outbound table name: ${name}`);
  return name;
}
function columnsInCreateTable(sql, table) {
  const name = ident(table);
  const create = new RegExp(`create table(?: if not exists)? ${name} \\(([\\s\\S]*?)\\n\\s*\\)`, "i");
  const body = sql.match(create)?.[1];
  if (!body) throw new Error(`Outbound desk schema has no create table for ${name}.`);
  const cols = [];
  for (const line of body.split("\n")) {
    const match = line.trim().match(/^([a-z][a-z0-9_]*)\s+/);
    if (!match) continue;
    if (["primary", "unique", "constraint", "check", "foreign"].includes(match[1])) continue;
    cols.push(match[1]);
  }
  const alter = new RegExp(`alter table ${name} add column if not exists ([a-z][a-z0-9_]*)`, "gi");
  for (const match of sql.matchAll(alter)) cols.push(match[1]);
  return cols;
}
var REQUIRED = {
  settings: ["workspace_id", "sender_company", "postal_address"],
  mailboxes: ["id", "workspace_id", "email", "secret_enc", "status"],
  prospects: ["id", "workspace_id", "email", "list_name"],
  campaigns: ["id", "workspace_id", "name", "status", "settings", "steps"],
  enrollments: ["id", "workspace_id", "campaign_id", "prospect_id", "status", "step_index", "next_at"],
  messages: ["id", "workspace_id", "direction", "from_email", "to_email"],
  suppressions: ["workspace_id", "email", "reason"],
  activities: ["id", "workspace_id", "kind"],
  email_events: ["id", "workspace_id"],
  // Send ledger is keyed by enrollment step, not a standalone workspace id.
  sends: ["enrollment_id", "step_index"],
  send_failures: ["id", "workspace_id", "to_email", "reason"],
  usage: ["workspace_id", "month_key", "meter", "used"]
};
function assertOutboundDesk(schemaSql, tables) {
  for (const key of OUTBOUND_TABLE_KEYS) {
    const physical = tables[key];
    if (!physical) throw new Error(`Outbound desk tables.${key} is not mapped.`);
    ident(physical);
    const have = new Set(columnsInCreateTable(schemaSql, physical));
    for (const col of REQUIRED[key]) {
      if (!have.has(col)) {
        throw new Error(
          `Outbound desk ${physical} is missing required column ${col} (tables.${key}).`
        );
      }
    }
  }
}

// src/server/reply-stats.ts
function inboundMessageStatsSql(messagesTable) {
  return `select campaign_id,
       count(*) filter (where direction = 'out')::text as sent,
       count(distinct coalesce(enrollment_id, lower(from_email))) filter (where direction = 'in' and coalesce(classification, 'reply') <> 'bounce')::text as replied,
       count(distinct coalesce(enrollment_id, lower(from_email))) filter (where direction = 'in' and classification = 'interested')::text as interested
     from ${messagesTable} where workspace_id = $1 and campaign_id is not null group by campaign_id`;
}
function applyInboundReplyStats(campaigns, rows) {
  if (!campaigns?.length) return campaigns ?? [];
  const byId = new Map((rows ?? []).map((r) => [r.campaign_id, r]));
  return campaigns.map((c) => {
    const row = byId.get(c.id);
    if (!row) return c;
    return {
      ...c,
      stats: {
        ...c.stats,
        ...row.sent != null ? { sent: Number(row.sent) } : {},
        replied: Number(row.replied ?? 0),
        interested: Number(row.interested ?? 0)
      }
    };
  });
}

// src/server/store.ts
function outboundPauseNote(input) {
  const actor = String(input.actor || "").trim();
  if (!actor) return null;
  const at = input.at || (/* @__PURE__ */ new Date()).toISOString();
  const reason = String(input.reason || "").replace(/\s+/g, " ").trim().slice(0, 300);
  return `Paused by ${actor} at ${at}${reason ? `: ${reason}` : ""}`;
}
function outboundDeskObjectId(toEmail) {
  return `to:${String(toEmail || "").trim().toLowerCase()}`;
}
function createOutboundStore(opts) {
  assertOutboundDesk(opts.schemaSql, opts.tables);
  const t = {
    settings: ident(opts.tables.settings),
    mailboxes: ident(opts.tables.mailboxes),
    prospects: ident(opts.tables.prospects),
    campaigns: ident(opts.tables.campaigns),
    enrollments: ident(opts.tables.enrollments),
    messages: ident(opts.tables.messages),
    suppressions: ident(opts.tables.suppressions),
    activities: ident(opts.tables.activities),
    email_events: ident(opts.tables.email_events),
    sends: ident(opts.tables.sends),
    send_failures: ident(opts.tables.send_failures),
    usage: ident(opts.tables.usage)
  };
  async function gate() {
    if (opts.ready) await opts.ready();
  }
  async function q(text, params) {
    await gate();
    const res = await opts.query(text, params);
    return { rows: res.rows, rowCount: res.rowCount };
  }
  const newId = opts.newId;
  function iso(v) {
    if (!v) return null;
    return v instanceof Date ? v.toISOString() : String(v);
  }
  function ymd(v) {
    if (v instanceof Date) return v.toISOString().slice(0, 10);
    return String(v ?? "").slice(0, 10);
  }
  async function loadSettings(workspaceId) {
    await gate();
    const res = await q(
      `select sender_company, postal_address from ${t.settings} where workspace_id = $1`,
      [workspaceId]
    );
    const row = res.rows[0];
    return { workspaceId, senderCompany: row?.sender_company ?? "", postalAddress: row?.postal_address ?? "" };
  }
  async function saveSettings(s) {
    await gate();
    await q(
      `insert into ${t.settings} (workspace_id, sender_company, postal_address, updated_at)
     values ($1, $2, $3, now())
     on conflict (workspace_id) do update set sender_company = excluded.sender_company,
       postal_address = excluded.postal_address, updated_at = now()`,
      [s.workspaceId, s.senderCompany.trim(), s.postalAddress.trim()]
    );
  }
  async function loadTrackingChecks(workspaceId) {
    await gate();
    const res = await q(
      `select tracking_checks from ${t.settings} where workspace_id = $1`,
      [workspaceId]
    );
    return parseTrackingChecks(res.rows[0]?.tracking_checks);
  }
  async function saveTrackingHost(workspaceId, domain, host) {
    await gate();
    const current = await loadTrackingChecks(workspaceId);
    const next = setTrackingHost(current, domain, host);
    if (!next.ok) return next.message;
    await q(
      `insert into ${t.settings} (workspace_id, tracking_checks, updated_at)
     values ($1, $2::jsonb, now())
     on conflict (workspace_id) do update set tracking_checks = excluded.tracking_checks, updated_at = now()`,
      [workspaceId, JSON.stringify(next.checks)]
    );
    return null;
  }
  async function saveTrackingCheck(workspaceId, domain, check) {
    await gate();
    const current = await loadTrackingChecks(workspaceId);
    const key = domain.trim().toLowerCase();
    await q(
      `insert into ${t.settings} (workspace_id, tracking_checks, updated_at)
     values ($1, $2::jsonb, now())
     on conflict (workspace_id) do update set tracking_checks = excluded.tracking_checks, updated_at = now()`,
      [workspaceId, JSON.stringify({ ...current, [key]: check })]
    );
  }
  async function outboundFillUsed(workspaceId, now = /* @__PURE__ */ new Date()) {
    await gate();
    const res = await q(
      `select used from ${t.usage} where workspace_id = $1 and month_key = $2 and meter = 'fill'`,
      [workspaceId, outboundMonthKey(now)]
    );
    return Number(res.rows[0]?.used) || 0;
  }
  async function bumpOutboundFill(workspaceId, now = /* @__PURE__ */ new Date()) {
    await gate();
    await q(
      `insert into ${t.usage} (workspace_id, month_key, meter, used)
     values ($1, $2, 'fill', 1)
     on conflict (workspace_id, month_key, meter) do update set used = ${t.usage}.used + 1`,
      [workspaceId, outboundMonthKey(now)]
    );
  }
  function mapMailbox(r) {
    return {
      id: r.id,
      workspaceId: r.workspace_id,
      email: r.email,
      fromName: r.from_name,
      smtpHost: r.smtp_host,
      smtpPort: r.smtp_port,
      imapHost: r.imap_host,
      imapPort: r.imap_port,
      username: r.username,
      dailyCap: r.daily_cap,
      rampStartedOn: ymd(r.ramp_started_on),
      signature: r.signature,
      status: r.status,
      lastError: r.last_error,
      lastSentAt: iso(r.last_sent_at),
      secretEnc: r.secret_enc,
      imapLastUid: Number(r.imap_last_uid) || 0,
      imapSentLastUid: Number(r.imap_sent_last_uid) || 0
    };
  }
  function publicMailbox(m) {
    const { secretEnc: _s, imapLastUid: _u, imapSentLastUid: _sent, ...rest } = m;
    return rest;
  }
  async function listMailboxes(workspaceId) {
    await gate();
    const res = workspaceId ? await q(`select * from ${t.mailboxes} where workspace_id = $1 order by created_at`, [workspaceId]) : await q(`select * from ${t.mailboxes} where status <> 'paused' order by created_at`);
    return res.rows.map(mapMailbox);
  }
  async function getMailbox(workspaceId, id) {
    await gate();
    const res = await q(
      `select * from ${t.mailboxes} where workspace_id = $1 and id = $2`,
      [workspaceId, id]
    );
    return res.rows[0] ? mapMailbox(res.rows[0]) : null;
  }
  async function insertMailbox(m) {
    await gate();
    await q(
      `insert into ${t.mailboxes}
       (id, workspace_id, email, from_name, smtp_host, smtp_port, imap_host, imap_port, username, secret_enc, daily_cap, signature)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
     on conflict (workspace_id, email) do update set from_name = excluded.from_name, smtp_host = excluded.smtp_host,
       smtp_port = excluded.smtp_port, imap_host = excluded.imap_host, imap_port = excluded.imap_port,
       username = excluded.username, secret_enc = excluded.secret_enc, daily_cap = excluded.daily_cap,
       signature = excluded.signature, status = 'active', last_error = null`,
      [m.id, m.workspaceId, m.email, m.fromName, m.smtpHost, m.smtpPort, m.imapHost, m.imapPort, m.username, m.secretEnc, m.dailyCap, m.signature]
    );
  }
  async function updateMailbox(workspaceId, id, patch) {
    await gate();
    const note = patch.status === "paused" ? outboundPauseNote({ actor: patch.actor, reason: patch.reason, at: patch.at }) : null;
    await q(
      `update ${t.mailboxes} set
       daily_cap = coalesce($3, daily_cap),
       status = coalesce($4, status),
       signature = coalesce($5, signature),
       from_name = coalesce($6, from_name),
       last_error = case when $4 = 'active' then null when $4 = 'paused' then coalesce($7, last_error) else last_error end
     where workspace_id = $1 and id = $2`,
      [workspaceId, id, patch.dailyCap ?? null, patch.status ?? null, patch.signature ?? null, patch.fromName ?? null, note]
    );
  }
  async function deleteMailbox(workspaceId, id) {
    await gate();
    await q(`delete from ${t.mailboxes} where workspace_id = $1 and id = $2`, [workspaceId, id]);
  }
  async function setMailboxError(id, error) {
    await q(
      `update ${t.mailboxes} set last_error = $2, status = case when $2::text is null then status else 'error' end where id = $1`,
      [id, error ? error.slice(0, 500) : null]
    );
  }
  async function setMailboxImapUid(id, uid) {
    await q(`update ${t.mailboxes} set imap_last_uid = $2 where id = $1`, [id, uid]);
  }
  async function setMailboxSentImapUid(id, uid) {
    await q(`update ${t.mailboxes} set imap_sent_last_uid = $2 where id = $1`, [id, uid]);
  }
  async function readSentBackfill(id) {
    await gate();
    const res = await q(
      `select sent_backfill_uid, sent_backfill_done from ${t.mailboxes} where id = $1`,
      [id]
    );
    const row = res.rows[0];
    return { uid: Number(row?.sent_backfill_uid) || 0, done: Boolean(row?.sent_backfill_done) };
  }
  async function saveSentBackfill(id, uid, done) {
    await q(
      `update ${t.mailboxes} set sent_backfill_uid = $2, sent_backfill_done = $3 where id = $1`,
      [id, uid, done]
    );
  }
  async function recordManualOutboundReply(input) {
    await gate();
    const to = input.toEmail.trim().toLowerCase();
    if (!to) return false;
    const refs = [input.inReplyTo, ...input.references || []].filter((id) => Boolean(id && id.trim()));
    const wanted = [input.messageId, ...refs].map((id) => normalizeMessageId(id)).filter(Boolean);
    const known = wanted.length ? await q(
      `select message_id, direction, from_email from ${t.messages}
          where workspace_id = $1
            and lower(replace(replace(coalesce(message_id, ''), '<', ''), '>', '')) = any($2::text[])`,
      [input.workspaceId, wanted]
    ) : { rows: [] };
    const focusSends = await focusSendRefs(input.workspaceId, to, input.messageId, input.sentAt);
    const plan = planGmailSentSync({
      messageId: input.messageId,
      inReplyTo: input.inReplyTo,
      references: input.references,
      toEmail: to,
      sentAt: input.sentAt,
      ledgerMessageIds: known.rows.filter((r) => r.direction === "out").map((r) => r.message_id || ""),
      inboundMessageIdsFromLead: known.rows.filter((r) => r.direction === "in" && (r.from_email || "").toLowerCase() === to).map((r) => r.message_id || ""),
      focusSends
    });
    if (!plan.record) return false;
    if (!input.messageId && !plan.tagReply) return false;
    if (plan.tagReply) {
      const replyIds = refs.map((id) => normalizeMessageId(id)).filter(Boolean);
      if (replyIds.length) {
        await q(
          `update ${t.messages} set read = true
          where workspace_id = $1 and direction = 'in' and lower(from_email) = $2
            and lower(replace(replace(coalesce(message_id, ''), '<', ''), '>', '')) = any($3::text[])`,
          [input.workspaceId, to, replyIds]
        );
      }
      const prospect = await q(
        `select id from ${t.prospects}
        where workspace_id = $1 and lower(email) = $2 limit 1`,
        [input.workspaceId, to]
      );
      const prospectId = prospect.rows[0]?.id;
      if (prospectId) {
        await q(
          `insert into ${t.activities}
           (id, workspace_id, prospect_id, kind, mailbox_id, subject, body, notes)
         values ($1,$2,$3,'email',$4,$5,$6,'manual_gmail_reply')`,
          [
            newId("act"),
            input.workspaceId,
            prospectId,
            input.mailboxId,
            input.subject.slice(0, 500),
            input.body.slice(0, 2e4)
          ]
        );
      }
    }
    await q(
      `insert into ${t.messages}
       (id, workspace_id, campaign_id, enrollment_id, mailbox_id, direction, message_id, in_reply_to, from_email, to_email, subject, body, classification, read, source, created_at)
     values ($1,$2,null,null,$3,'out',$4,$5,(select email from ${t.mailboxes} where id = $3),$6,$7,$8,null,true,$9, coalesce($10::timestamptz, now()))`,
      [
        newId("msg"),
        input.workspaceId,
        input.mailboxId,
        input.messageId,
        input.inReplyTo,
        to,
        input.subject.slice(0, 500),
        input.body.slice(0, 2e4),
        plan.source,
        input.sentAt || null
      ]
    );
    return true;
  }
  async function focusSendRefs(workspaceId, toEmail, messageId, sentAt) {
    const mid = normalizeMessageId(messageId);
    const byId = mid ? await q(
      `select message_id from ${t.sends}
          where step_index = 0 and enrollment_id like 'focus:%'
            and lower(replace(replace(coalesce(message_id, ''), '<', ''), '>', '')) = $1`,
      [mid]
    ) : { rows: [] };
    const near = sentAt ? await q(
      `select to_email, created_at from ${t.messages}
          where workspace_id = $1 and direction = 'out' and source = 'focus'
            and lower(to_email) = $2
            and created_at between $3::timestamptz - interval '5 minutes' and $3::timestamptz + interval '5 minutes'`,
      [workspaceId, toEmail, sentAt]
    ) : { rows: [] };
    return [
      ...byId.rows.map((row) => ({ messageId: row.message_id })),
      ...near.rows.map((row) => ({ toEmail: row.to_email, sentAt: row.created_at }))
    ];
  }
  const ET_DAY_SQL = `(created_at at time zone 'America/New_York')::date = (now() at time zone 'America/New_York')::date`;
  async function sentTodayByMailbox(ids) {
    const out = /* @__PURE__ */ new Map();
    if (ids.length === 0) return out;
    const res = await q(
      `select mailbox_id, count(*)::text as n from ${t.messages}
     where direction = 'out' and mailbox_id = any($1) and ${ET_DAY_SQL}
     group by mailbox_id`,
      [ids]
    );
    for (const r of res.rows) out.set(r.mailbox_id, Number(r.n));
    return out;
  }
  async function sentTodayByCampaign(campaignId) {
    const res = await q(
      `select count(*)::text as n from ${t.messages}
     where direction = 'out' and campaign_id = $1 and ${ET_DAY_SQL}`,
      [campaignId]
    );
    return Number(res.rows[0]?.n ?? 0);
  }
  async function importProspects(workspaceId, listName, prospects) {
    await gate();
    let n = 0;
    for (const p of prospects) {
      if (isBrandDomainEmail(p.email)) continue;
      await q(
        `insert into ${t.prospects}
         (id, workspace_id, email, first_name, last_name, company, title, website, city, fields, list_name)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10::jsonb,$11)
       on conflict (workspace_id, email) do update set
         first_name = coalesce(excluded.first_name, ${t.prospects}.first_name),
         last_name = coalesce(excluded.last_name, ${t.prospects}.last_name),
         company = coalesce(excluded.company, ${t.prospects}.company),
         title = coalesce(excluded.title, ${t.prospects}.title),
         website = coalesce(excluded.website, ${t.prospects}.website),
         city = coalesce(excluded.city, ${t.prospects}.city),
         fields = ${t.prospects}.fields || excluded.fields,
         list_name = excluded.list_name`,
        [
          newId("pro"),
          workspaceId,
          p.email.toLowerCase(),
          p.firstName ?? null,
          p.lastName ?? null,
          p.company ?? null,
          p.title ?? null,
          p.website ?? null,
          p.city ?? null,
          JSON.stringify(p.fields ?? {}),
          listName
        ]
      );
      n++;
    }
    return n;
  }
  function isPoolListName(name) {
    return /\bpool\b/i.test(name.trim());
  }
  const POOL_CONTACTABLE_SQL = `
  and p.email !~* '@source\\.pending$'
  and not exists (
    select 1 from ${t.suppressions} s2
     where s2.workspace_id = p.workspace_id and lower(s2.email) = lower(p.email)
  )
  and not exists (
    select 1 from ${t.messages} m
     where m.workspace_id = p.workspace_id
       and lower(m.to_email) = lower(p.email)
       and m.direction = 'out'
  )`;
  async function listProspectLists(workspaceId) {
    await gate();
    const res = await q(
      `select p.list_name,
            count(distinct lower(p.email)) filter (
              where p.list_name !~* 'pool'
                 or (
                   p.email !~* '@source\\.pending$'
                   and not exists (
                     select 1 from ${t.suppressions} s
                      where s.workspace_id = p.workspace_id and lower(s.email) = lower(p.email)
                   )
                   and not exists (
                     select 1 from ${t.messages} m
                      where m.workspace_id = p.workspace_id
                        and lower(m.to_email) = lower(p.email)
                        and m.direction = 'out'
                   )
                 )
            )::text as n,
            count(distinct lower(p.email)) filter (
              where exists (
                select 1 from ${t.suppressions} s
                 where s.workspace_id = p.workspace_id and lower(s.email) = lower(p.email)
              )
            )::text as s
     from ${t.prospects} p
     where p.workspace_id = $1
     group by p.list_name
     order by p.list_name`,
      [workspaceId]
    );
    return res.rows.map((r) => ({ name: r.list_name, count: Number(r.n), suppressed: Number(r.s) }));
  }
  async function poolStats(workspaceId) {
    await gate();
    const res = await q(
      `select p.list_name,
            count(distinct lower(p.email))::text as total,
            count(distinct lower(p.email)) filter (where p.email ~* '@source\\.pending$')::text as pending,
            count(distinct lower(p.email)) filter (
              where exists (
                select 1 from ${t.messages} m
                 where m.workspace_id = p.workspace_id
                   and lower(m.to_email) = lower(p.email)
                   and m.direction = 'out'
              )
            )::text as contacted,
            count(distinct lower(p.email)) filter (where true ${POOL_CONTACTABLE_SQL})::text as ready
       from ${t.prospects} p
      where p.workspace_id = $1
      group by p.list_name
      order by p.list_name`,
      [workspaceId]
    );
    const mix = await q(
      `select p.list_name,
            coalesce(nullif(p.fields->>'source', ''), 'unknown') as source,
            count(distinct lower(p.email))::text as n
       from ${t.prospects} p
      where p.workspace_id = $1
      group by 1, 2
      order by 1, count(distinct lower(p.email)) desc`,
      [workspaceId]
    );
    return res.rows.map((r) => ({
      name: r.list_name,
      total: Number(r.total),
      phonePending: Number(r.pending),
      contacted: Number(r.contacted),
      contactableNeverEmailed: Number(r.ready),
      sources: mix.rows.filter((m) => m.list_name === r.list_name).slice(0, 8).map((m) => ({ source: m.source, count: Number(m.n) }))
    }));
  }
  async function listProspects(workspaceId, listName, limit = 500) {
    await gate();
    const poolFilter = isPoolListName(listName) ? POOL_CONTACTABLE_SQL : "";
    const res = await q(
      // Scalar subquery for suppressed reason (never LEFT JOIN: duplicate suppression
      // matches would inflate the pool table past contactableNeverEmailedCount / poolNow).
      // Pool desks also collapse duplicate emails (keep newest) so row count matches poolNow.
      isPoolListName(listName) ? `select * from (
           select distinct on (lower(p.email))
                  p.id, p.email, p.first_name, p.last_name, p.company, p.title, p.website, p.city, p.fields,
                  p.sort_key,
                  (select s.reason from ${t.suppressions} s
                    where s.workspace_id = p.workspace_id and lower(s.email) = lower(p.email)
                    limit 1) as suppressed
             from ${t.prospects} p
            where p.workspace_id = $1 and p.list_name = $2
            ${poolFilter}
            order by lower(p.email), p.created_at desc nulls last, p.id desc
         ) ranked
         order by sort_key asc nulls last, email asc
         limit $3` : `select p.id, p.email, p.first_name, p.last_name, p.company, p.title, p.website, p.city, p.fields,
              p.sort_key,
              (select s.reason from ${t.suppressions} s
                where s.workspace_id = p.workspace_id and lower(s.email) = lower(p.email)
                limit 1) as suppressed
         from ${t.prospects} p
        where p.workspace_id = $1 and p.list_name = $2
        order by p.sort_key asc nulls last, p.created_at desc
        limit $3`,
      [workspaceId, listName, limit]
    );
    return res.rows.map((r) => {
      const fields = r.fields && typeof r.fields === "object" ? r.fields : {};
      return {
        id: r.id,
        email: r.email,
        name: [r.first_name, r.last_name].filter(Boolean).join(" "),
        company: r.company,
        title: r.title,
        website: r.website,
        city: r.city,
        state: fields.state || "",
        revenue: fields.revenue || "",
        taxYear: fields.tax_year || "",
        source: fields.source || "",
        emailStatus: fields.email_status || "",
        fields,
        sortKey: r.sort_key,
        suppressed: r.suppressed
      };
    });
  }
  async function moveProspects(workspaceId, prospectIds, listName) {
    await gate();
    const ids = [...new Set(prospectIds.map((id) => id.trim()).filter(Boolean))].slice(0, 2e3);
    const target = listName.trim().slice(0, 80);
    if (!ids.length || !target) return 0;
    const res = await q(
      `with updated as (
       update ${t.prospects}
       set list_name = $3
       where workspace_id = $1 and id = any($2::text[])
       returning id
     )
     select count(*)::text as n from updated`,
      [workspaceId, ids, target]
    );
    return Number(res.rows[0]?.n ?? 0);
  }
  async function setProspectSort(workspaceId, items) {
    await gate();
    let n = 0;
    for (const item of items.slice(0, 2e3)) {
      const id = item.id.trim();
      if (!id) continue;
      await q(
        `update ${t.prospects} set sort_key = $3
       where workspace_id = $1 and id = $2`,
        [workspaceId, id, item.sortKey]
      );
      n++;
    }
    return n;
  }
  async function getProspectByEmail(workspaceId, email) {
    const res = await q(
      `select * from ${t.prospects} where workspace_id = $1 and email = $2`,
      [workspaceId, email.toLowerCase()]
    );
    return res.rows[0] ? mapProspect(res.rows[0]) : null;
  }
  function mapProspect(r) {
    return {
      id: r.id,
      email: r.email,
      firstName: r.first_name,
      lastName: r.last_name,
      company: r.company,
      title: r.title,
      website: r.website,
      city: r.city,
      fields: r.fields ?? {}
    };
  }
  function mapCampaign(r) {
    return {
      id: r.id,
      workspaceId: r.workspace_id,
      name: r.name,
      status: r.status,
      settings: { ...defaultCampaignSettings(), ...r.settings },
      steps: Array.isArray(r.steps) ? r.steps : [],
      createdAt: iso(r.created_at) ?? ""
    };
  }
  function defaultCampaignSettings() {
    return { window: { ...DEFAULT_SEND_WINDOW }, mailboxIds: [], stopOnReply: true, dailyLimit: 100 };
  }
  async function listCampaigns(workspaceId) {
    await gate();
    const res = await q(
      `select * from ${t.campaigns} where workspace_id = $1 order by created_at desc`,
      [workspaceId]
    );
    const stats = await q(
      `select campaign_id, count(*)::text as enrolled,
       count(*) filter (where status = 'active')::text as active,
       count(*) filter (where status = 'bounced')::text as bounced,
       count(*) filter (where status = 'unsubscribed')::text as unsubscribed
     from ${t.enrollments} where workspace_id = $1 group by campaign_id`,
      [workspaceId]
    );
    const msgs = await q(
      inboundMessageStatsSql(t.messages),
      [workspaceId]
    );
    const enrolled = new Map(stats.rows.map((r) => [r.campaign_id, r]));
    const campaigns = res.rows.map((r) => {
      const st = enrolled.get(r.id);
      return {
        ...mapCampaign(r),
        stats: {
          enrolled: Number(st?.enrolled ?? 0),
          active: Number(st?.active ?? 0),
          sent: 0,
          replied: 0,
          interested: 0,
          bounced: Number(st?.bounced ?? 0),
          unsubscribed: Number(st?.unsubscribed ?? 0)
        }
      };
    });
    return applyInboundReplyStats(campaigns, msgs.rows);
  }
  async function getCampaign(workspaceId, id) {
    await gate();
    const res = await q(
      `select * from ${t.campaigns} where workspace_id = $1 and id = $2`,
      [workspaceId, id]
    );
    return res.rows[0] ? mapCampaign(res.rows[0]) : null;
  }
  async function createCampaign(workspaceId, name, mailboxIds) {
    await gate();
    const id = newId("cmp");
    const settings = { ...defaultCampaignSettings(), mailboxIds };
    const steps = [
      { id: newId("stp"), delayDays: 0, variants: [{ subject: "", body: "" }] }
    ];
    await q(
      `insert into ${t.campaigns} (id, workspace_id, name, settings, steps) values ($1,$2,$3,$4::jsonb,$5::jsonb)`,
      [id, workspaceId, name.trim() || "New campaign", JSON.stringify(settings), JSON.stringify(steps)]
    );
    return id;
  }
  async function saveCampaign(workspaceId, id, patch) {
    await gate();
    await q(
      `update ${t.campaigns} set name = $3, steps = $4::jsonb, settings = $5::jsonb, updated_at = now()
     where workspace_id = $1 and id = $2`,
      [workspaceId, id, patch.name.trim() || "Campaign", JSON.stringify(patch.steps), JSON.stringify(patch.settings)]
    );
  }
  async function setCampaignStatus(workspaceId, id, status, by) {
    await gate();
    const note = status === "paused" ? outboundPauseNote({ actor: by?.actor, reason: by?.reason, at: by?.at }) : null;
    await q(
      `update ${t.campaigns} set status = $3,
       settings = case
         when $3 = 'paused' and $4::text is not null then coalesce(settings, '{}'::jsonb) || jsonb_build_object('pausedNote', $4::text)
         when $3 <> 'paused' then coalesce(settings, '{}'::jsonb) - 'pausedNote'
         else settings end,
       updated_at = now()
     where workspace_id = $1 and id = $2`,
      [workspaceId, id, status, note]
    );
  }
  async function deleteCampaign(workspaceId, id) {
    await gate();
    await q(`delete from ${t.enrollments} where workspace_id = $1 and campaign_id = $2`, [workspaceId, id]);
    await q(`delete from ${t.campaigns} where workspace_id = $1 and id = $2 and status <> 'active'`, [workspaceId, id]);
  }
  async function enrollList(workspaceId, campaignId, listName) {
    await gate();
    const candidates = await q(
      `select p.id, p.email, p.city, p.fields, p.consent_basis, p.consent_source
       from ${t.prospects} p
      where p.workspace_id = $1 and p.list_name = $2
        and not exists (
          select 1 from ${t.suppressions} s
           where s.workspace_id = p.workspace_id and s.email = p.email
        )
        and not exists (
          select 1 from ${t.enrollments} e
           where e.campaign_id = $3 and e.prospect_id = p.id
        )`,
      [workspaceId, listName, campaignId]
    );
    let enrolled = 0;
    for (const p of candidates.rows) {
      if (isBrandDomainEmail(p.email)) continue;
      const canadian = isCanadianProspect({
        email: p.email,
        city: p.city,
        fields: p.fields,
        country: typeof p.fields?.country === "string" ? p.fields.country : null,
        province: typeof p.fields?.province === "string" ? p.fields.province : null,
        state: typeof p.fields?.state === "string" ? p.fields.state : null,
        postalCode: typeof p.fields?.postalCode === "string" ? p.fields.postalCode : null
      });
      if (canadian) {
        const gate2 = consentAllowsSend({ basis: p.consent_basis, source: p.consent_source });
        if (!gate2.ok) continue;
      }
      const res = await q(
        `insert into ${t.enrollments} (id, workspace_id, campaign_id, prospect_id, next_at)
       values ('enr_' || substr(md5(random()::text || $3), 1, 16), $1, $2, $3, now() + interval '1 second')
       on conflict (campaign_id, prospect_id) do nothing`,
        [workspaceId, campaignId, p.id]
      );
      if ((res.rowCount ?? 0) > 0) enrolled++;
    }
    return enrolled;
  }
  async function countWorkspaceProspects(workspaceId) {
    await gate();
    const res = await q(`select count(*)::text as n from ${t.prospects} where workspace_id = $1`, [
      workspaceId
    ]);
    return Number(res.rows[0]?.n ?? 0) || 0;
  }
  async function countWorkspaceEnrollments(workspaceId) {
    await gate();
    const res = await q(
      `select count(distinct prospect_id)::text as n from ${t.enrollments} where workspace_id = $1`,
      [workspaceId]
    );
    return Number(res.rows[0]?.n ?? 0) || 0;
  }
  async function countEnrollableInList(workspaceId, campaignId, listName) {
    await gate();
    const res = await q(
      `select count(*)::text as n from ${t.prospects} p
      where p.workspace_id = $1 and p.list_name = $2
        and not exists (select 1 from ${t.suppressions} s where s.workspace_id = p.workspace_id and s.email = p.email)
        and not exists (select 1 from ${t.enrollments} e where e.campaign_id = $3 and e.prospect_id = p.id)`,
      [workspaceId, listName, campaignId]
    );
    return Number(res.rows[0]?.n ?? 0) || 0;
  }
  async function dueEnrollments(campaignId, limit) {
    const res = await q(
      `select e.id as enrollment_id, e.workspace_id, e.campaign_id, e.step_index, e.mailbox_id, e.thread_message_id, e.thread_subject,
       e.last_sent_at::text as last_sent_at,
       e.first_touch_sent_at::text as first_touch_sent_at,
       p.id, p.email, p.first_name, p.last_name, p.company, p.title, p.website, p.city, p.fields
     from ${t.enrollments} e
     join ${t.prospects} p on p.id = e.prospect_id
     where e.campaign_id = $1 and e.status = 'active' and e.next_at <= now()
       and e.first_touch_sent_at is not null
       and e.step_index > 0
       and not exists (select 1 from ${t.suppressions} s where s.workspace_id = p.workspace_id and s.email = p.email)
     order by e.next_at limit $2`,
      [campaignId, limit]
    );
    return res.rows.map((r) => ({
      id: r.enrollment_id,
      workspaceId: r.workspace_id,
      campaignId: r.campaign_id,
      stepIndex: r.step_index,
      mailboxId: r.mailbox_id,
      threadMessageId: r.thread_message_id,
      threadSubject: r.thread_subject,
      lastSentAt: r.last_sent_at ?? null,
      prospect: mapProspect(r)
    }));
  }
  async function closeSuppressedEnrollments(campaignId) {
    const res = await q(
      `update ${t.enrollments} e
        set status = case when s.reason = 'bounce' then 'bounced' else 'unsubscribed' end
       from ${t.prospects} p, ${t.suppressions} s
      where e.campaign_id = $1 and p.id = e.prospect_id
        and s.workspace_id = p.workspace_id and lower(s.email) = lower(p.email)
        and e.status in ('draft_pending_approval','active','paused')`,
      [campaignId]
    );
    return Number(res.rowCount) || 0;
  }
  async function overdueEnrollments(workspaceId, hours = 48) {
    await gate();
    const res = await q(
      `select case
              when exists (select 1 from ${t.suppressions} s where s.workspace_id = p.workspace_id and lower(s.email) = lower(p.email)) then 'suppressed'
              when e.step_index = 0 or e.first_touch_sent_at is null then 'awaitingFirstTouch'
              else 'overdue'
            end as kind,
            count(*) as n
       from ${t.enrollments} e
       join ${t.prospects} p on p.id = e.prospect_id
       join ${t.campaigns} c on c.id = e.campaign_id
      where e.workspace_id = $1 and e.status = 'active' and c.status = 'active'
        and e.next_at < now() - make_interval(hours => $2::int)
      group by 1`,
      [workspaceId, Math.max(1, Math.floor(hours))]
    );
    const out = { awaitingFirstTouch: 0, suppressed: 0, overdue: 0 };
    for (const r of res.rows) if (r.kind in out) out[r.kind] = Number(r.n) || 0;
    return out;
  }
  async function claimDueEnrollments(campaignId, limit, tickId) {
    await gate();
    await closeSuppressedEnrollments(campaignId).catch((err) => console.error("[outbound] close suppressed enrollments failed", err instanceof Error ? err.message.slice(0, 200) : err));
    const res = await q(
      `with claimed as (
       update ${t.enrollments} e
          set next_at = now() + interval '15 minutes'
        where e.id in (
          select e2.id
            from ${t.enrollments} e2
            join ${t.prospects} p on p.id = e2.prospect_id
           where e2.campaign_id = $1 and e2.status = 'active' and e2.next_at <= now()
             and e2.first_touch_sent_at is not null
             and e2.step_index > 0
             and not exists (
               select 1 from ${t.suppressions} s
                where s.workspace_id = p.workspace_id and s.email = p.email
             )
             and not exists (
               select 1 from ${t.sends} os
                where os.enrollment_id = e2.id and os.step_index = e2.step_index
             )
           order by e2.next_at
           for update of e2 skip locked
           limit $2
        )
        returning e.id, e.workspace_id, e.campaign_id, e.step_index, e.mailbox_id,
                  e.thread_message_id, e.thread_subject, e.last_sent_at, e.prospect_id
     )
     select c.id as enrollment_id, c.workspace_id, c.campaign_id, c.step_index, c.mailbox_id,
            c.thread_message_id, c.thread_subject, c.last_sent_at::text as last_sent_at,
            p.id, p.email, p.first_name, p.last_name, p.company, p.title, p.website, p.city, p.fields
       from claimed c
       join ${t.prospects} p on p.id = c.prospect_id`,
      [campaignId, limit]
    );
    void tickId;
    return res.rows.map((r) => ({
      id: r.enrollment_id,
      workspaceId: r.workspace_id,
      campaignId: r.campaign_id,
      stepIndex: r.step_index,
      mailboxId: r.mailbox_id,
      threadMessageId: r.thread_message_id,
      threadSubject: r.thread_subject,
      lastSentAt: r.last_sent_at ?? null,
      prospect: mapProspect(r)
    }));
  }
  async function claimOutboundSend(enrollmentId, stepIndex, messageId, mailboxId) {
    const res = await q(
      `insert into ${t.sends} (enrollment_id, step_index, message_id, mailbox_id)
     values ($1, $2, $3, $4)
     on conflict (enrollment_id, step_index) do nothing`,
      [enrollmentId, stepIndex, messageId, mailboxId]
    );
    return (res.rowCount ?? 0) > 0;
  }
  async function releaseOutboundSend(enrollmentId, stepIndex) {
    await q(`delete from ${t.sends} where enrollment_id = $1 and step_index = $2`, [
      enrollmentId,
      stepIndex
    ]);
  }
  async function hasOutboundSend(enrollmentId, stepIndex) {
    const res = await q(
      `select 1::text as n from ${t.sends}
      where enrollment_id = $1 and step_index = $2 limit 1`,
      [enrollmentId, stepIndex]
    );
    return Boolean(res.rows[0]);
  }
  const OUTBOUND_TICK_LOCK_KEY = 87201401;
  async function withOutboundTickLock(fn) {
    if (!opts.withAdvisoryLock) return null;
    return opts.withAdvisoryLock(OUTBOUND_TICK_LOCK_KEY, fn);
  }
  async function bumpEnrollmentNextAt(id, nextAt) {
    await q(`update ${t.enrollments} set next_at = $2 where id = $1 and status = 'active'`, [
      id,
      nextAt
    ]);
  }
  async function outboundReachSummary(workspaceId) {
    await gate();
    const res = await q(
      `select
       coalesce(nullif(trim(fields->>'county'),''), nullif(trim(city),''), nullif(trim(fields->>'state'),''), 'unknown') as region,
       count(*) filter (where coalesce(fields->>'email_status','') = 'ok'
         or (email !~* '@source\\.pending$' and coalesce(fields->>'email_status','') not in ('deduced','pending')))::text as ok,
       count(*) filter (where coalesce(fields->>'email_status','') = 'deduced')::text as deduced,
       count(*) filter (where coalesce(fields->>'email_status','') = 'pending'
         or email ~* '@source\\.pending$')::text as pending
     from ${t.prospects}
    where workspace_id = $1
      and list_name in ('Pavilion-pool', 'Pavilion-outbound')
    group by 1
    order by count(*) desc
    limit 80`,
      [workspaceId]
    );
    return res.rows.map((r) => {
      const built = buildReachRegion({
        region: r.region,
        crawlOk: Number(r.ok) || 0,
        deducedActive: Number(r.deduced) || 0,
        pendingEmailResolve: Number(r.pending) || 0
      });
      return {
        ...built,
        total: built.metroTotal,
        ok: built.crawlOk,
        deduced: built.deducedActive,
        pending: built.pendingEmailResolve
      };
    });
  }
  async function ensureFocusEnrollment(input) {
    await gate();
    const existing = await q(
      `select id, campaign_id from ${t.enrollments}
      where workspace_id = $1 and prospect_id = $2
        and status in ('draft_pending_approval', 'active')
        and step_index = 0 and first_touch_sent_at is null
      order by case when status = 'draft_pending_approval' then 0 else 1 end, created_at desc
      limit 1`,
      [input.workspaceId, input.prospectId]
    );
    if (existing.rows[0]) {
      return { enrollmentId: existing.rows[0].id, campaignId: existing.rows[0].campaign_id };
    }
    const campaigns = await listCampaigns(input.workspaceId);
    const chosen = input.campaignId && campaigns.find((c) => c.id === input.campaignId && c.steps[0]) || campaigns.find((c) => c.status === "active" && c.steps[0]) || campaigns.find((c) => c.steps[0]);
    if (!chosen) return null;
    const id = newId("enr");
    await q(
      `insert into ${t.enrollments} (id, workspace_id, campaign_id, prospect_id, next_at, status, step_index)
     values ($1,$2,$3,$4,now(),'draft_pending_approval',0)
     on conflict (campaign_id, prospect_id) do update set
       status = case
         when ${t.enrollments}.first_touch_sent_at is null
           and ${t.enrollments}.status in ('draft_pending_approval','active','paused')
         then 'draft_pending_approval'
         else ${t.enrollments}.status
       end,
       step_index = case
         when ${t.enrollments}.first_touch_sent_at is null
           and ${t.enrollments}.status in ('draft_pending_approval','active','paused')
         then 0
         else ${t.enrollments}.step_index
       end
     where ${t.enrollments}.first_touch_sent_at is null`,
      [id, input.workspaceId, chosen.id, input.prospectId]
    );
    const again = await q(
      `select id, campaign_id from ${t.enrollments}
      where workspace_id = $1 and prospect_id = $2 and campaign_id = $3
        and status in ('draft_pending_approval', 'active')
        and step_index = 0 and first_touch_sent_at is null
      order by created_at desc limit 1`,
      [input.workspaceId, input.prospectId, chosen.id]
    );
    const row = again.rows[0];
    return row ? { enrollmentId: row.id, campaignId: row.campaign_id } : null;
  }
  async function mailboxAlreadyEmailedProspect(input) {
    await gate();
    const email = String(input.email || "").trim().toLowerCase();
    if (!email) return false;
    const res = await q(
      `select 1::text as n from ${t.messages}
      where workspace_id = $1 and mailbox_id = $2 and direction = 'out'
        and lower(to_email) = $3
      limit 1`,
      [input.workspaceId, input.mailboxId, email]
    );
    return Boolean(res.rows[0]);
  }
  async function prospectHasFirstTouch(input) {
    await gate();
    const res = await q(
      `select 1::text as n from ${t.enrollments}
      where workspace_id = $1 and prospect_id = $2 and first_touch_sent_at is not null
      limit 1`,
      [input.workspaceId, input.prospectId]
    );
    return Boolean(res.rows[0]);
  }
  async function stampFirstTouchFromSent(input) {
    await gate();
    const email = String(input.email || "").trim().toLowerCase();
    if (!email) return null;
    const prospect = await q(
      `select id from ${t.prospects} where workspace_id = $1 and lower(email) = $2 limit 1`,
      [input.workspaceId, email]
    );
    const prospectId = prospect.rows[0]?.id;
    if (!prospectId) return null;
    if (await prospectHasFirstTouch({ workspaceId: input.workspaceId, prospectId })) {
      return { prospectId, already: true };
    }
    await ensureFocusEnrollment({
      workspaceId: input.workspaceId,
      prospectId,
      campaignId: input.campaignId || null
    });
    const activated = await markFirstTouchSent({
      workspaceId: input.workspaceId,
      prospectId,
      mailboxId: input.mailboxId,
      messageId: input.messageId || `sent-backfill:${email}`,
      subject: input.subject || "First touch (from Sent)"
    });
    if (activated && input.sentAt) {
      await q(
        `update ${t.enrollments} set first_touch_sent_at = $2, last_sent_at = $2 where id = $1`,
        [activated.enrollmentId, input.sentAt]
      );
    }
    return activated ? { prospectId, enrollmentId: activated.enrollmentId } : { prospectId, already: false };
  }
  async function markFirstTouchSent(input) {
    await gate();
    const found = await q(
      `select e.id, e.campaign_id, c.steps
       from ${t.enrollments} e
       join ${t.campaigns} c on c.id = e.campaign_id
      where e.workspace_id = $1
        and e.prospect_id = $2
        and e.status in ('draft_pending_approval', 'active')
        and e.step_index = 0
        and e.first_touch_sent_at is null
      order by case when e.status = 'draft_pending_approval' then 0 else 1 end, e.created_at desc
      limit 1`,
      [input.workspaceId, input.prospectId]
    );
    const row = found.rows[0];
    if (!row) return null;
    const steps = Array.isArray(row.steps) ? row.steps : [];
    const fu = steps[1];
    const delayDays = typeof fu?.delayDays === "number" ? fu.delayDays : 3;
    const nextAt = new Date(Date.now() + delayDays * 864e5);
    await q(
      `update ${t.enrollments} set
       status = 'active',
       first_touch_sent_at = now(),
       last_sent_at = now(),
       step_index = 1,
       mailbox_id = $2,
       thread_message_id = $3,
       thread_subject = $4,
       next_at = $5
     where id = $1`,
      [row.id, input.mailboxId, input.messageId, input.subject, nextAt.toISOString()]
    );
    return { enrollmentId: row.id, campaignId: row.campaign_id, nextAt: nextAt.toISOString() };
  }
  const cronBlocked = ["demo", ...opts.cronBlockedWorkspaces || []].map((w) => String(w || "").trim().toLowerCase()).filter(Boolean);
  function outboundCronAllowsWorkspace(workspaceId) {
    const id = String(workspaceId || "").trim().toLowerCase();
    if (!id) return false;
    if (opts.cronAllowWorkspaces) {
      return opts.cronAllowWorkspaces.map((w) => w.toLowerCase()).includes(id);
    }
    return !cronBlocked.some((w) => w.endsWith("*") ? id.startsWith(w.slice(0, -1)) : id === w);
  }
  async function activeCampaigns() {
    await gate();
    const res = await q(`select * from ${t.campaigns} where status = 'active'`);
    return res.rows.map(mapCampaign).filter((c) => outboundCronAllowsWorkspace(c.workspaceId));
  }
  async function recordOutbound(input) {
    const source = input.source || (input.campaignId ? "campaign" : "manual_gmail");
    const generation = opts.generationColumn ? outboundSentGeneration(input.generation) : null;
    await q(
      `insert into ${t.messages}
       (id, workspace_id, campaign_id, enrollment_id, mailbox_id, direction, message_id, in_reply_to, from_email, to_email, subject, body, step_index, variant_index, read, source, created_at${opts.generationColumn ? ", generation_json" : ""})
     values ($1,$2,$3,$4,$5,'out',$6,$7,$8,$9,$10,$11,$12,$13,true,$14, coalesce($15::timestamptz, now())${opts.generationColumn ? ", $16::jsonb" : ""})
     on conflict (mailbox_id, message_id) where message_id is not null do update set
       source = case
         when ${t.messages}.source in ('manual_gmail', '') and excluded.source = 'focus' then 'focus'
         else ${t.messages}.source
       end,
       campaign_id = coalesce(${t.messages}.campaign_id, excluded.campaign_id),
       enrollment_id = coalesce(${t.messages}.enrollment_id, excluded.enrollment_id),
       step_index = coalesce(${t.messages}.step_index, excluded.step_index)`,
      [
        newId("msg"),
        input.workspaceId,
        input.campaignId,
        input.enrollmentId,
        input.mailboxId,
        input.messageId,
        input.inReplyTo,
        input.fromEmail,
        input.toEmail,
        input.subject,
        input.body,
        input.stepIndex,
        input.variantIndex,
        source,
        input.sentAt || null,
        ...opts.generationColumn ? [generation ? JSON.stringify(generation) : null] : []
      ]
    );
    await q(`update ${t.mailboxes} set last_sent_at = now() where id = $1`, [input.mailboxId]);
    if (source !== "manual_gmail") {
      await deskEvent({
        step: "sent",
        workspaceId: input.workspaceId,
        objectId: outboundDeskObjectId(input.toEmail),
        source,
        request: `${source === "campaign" ? `Campaign step ${(input.stepIndex ?? 0) + 1}` : "Focus"} email: ${input.subject.slice(0, 160)}`,
        meta: {
          messageId: input.messageId,
          campaignId: input.campaignId,
          stepIndex: input.stepIndex,
          ...generation ? { kitId: generation.kitId, presetId: generation.presetId, edited: generation.edited === true } : {}
        }
      });
    }
  }
  async function deskEvent(e) {
    if (!opts.onDeskEvent) return;
    try {
      await opts.onDeskEvent(e);
    } catch {
    }
  }
  async function advanceEnrollment(input) {
    const res = await q(
      `update ${t.enrollments} set
       step_index = $2,
       next_at = coalesce($3, next_at),
       status = case when $3::timestamptz is null then 'finished' else status end,
       mailbox_id = $4,
       thread_message_id = coalesce(thread_message_id, $5),
       thread_subject = coalesce(thread_subject, $6),
       last_sent_at = now()
     where id = $1
       and ($7::int is null or step_index = $7)`,
      [
        input.id,
        input.nextStepIndex,
        input.nextAt,
        input.mailboxId,
        input.threadMessageId,
        input.threadSubject,
        input.expectedStepIndex ?? null
      ]
    );
    return (res.rowCount ?? 0) > 0;
  }
  async function setEnrollmentStatus(id, status) {
    await q(
      `update ${t.enrollments} set status = $2
      where id = $1 and status in ('draft_pending_approval','active','paused')`,
      [id, status]
    );
  }
  async function suppress(workspaceId, email, reason) {
    const addr = email.trim().toLowerCase();
    if (!addr.includes("@")) return;
    if (/@(auraflux\.co|onpavilion\.com|businessrocket\.ai|hskrg\.com)$/i.test(addr)) return;
    await q(
      `insert into ${t.suppressions} (workspace_id, email, reason) values ($1, $2, $3)
     on conflict (workspace_id, email) do update set reason = excluded.reason`,
      [workspaceId, addr, reason]
    );
    await q(
      `update ${t.enrollments} e set status = case when $3 = 'bounce' then 'bounced' else 'unsubscribed' end
     from ${t.prospects} p
     where p.id = e.prospect_id and p.workspace_id = $1 and lower(p.email) = $2
       and e.status in ('draft_pending_approval','active','paused','replied')`,
      [workspaceId, addr, reason]
    );
    if (reason === "bounce") {
      await q(
        `update ${t.activities} a
          set notes = 'bounce'
         from ${t.prospects} p
        where p.id = a.prospect_id and p.workspace_id = $1 and lower(p.email) = $2
          and a.kind = 'email' and coalesce(a.notes, '') <> 'bounce'`,
        [workspaceId, addr]
      );
    }
    if (opts.pushCrmSuppression) await opts.pushCrmSuppression(addr, reason);
  }
  async function unsubscribeEmail(workspaceId, email) {
    await gate();
    await suppress(workspaceId, email, "unsubscribe");
  }
  async function matchInbound(mailbox, input) {
    const emails = [input.fromEmail, ...input.candidates].map((e) => e.trim().toLowerCase()).filter(Boolean);
    const byMessageId = async (ids) => {
      const unique = [...new Set(ids.map((id) => id.trim()).filter(Boolean))];
      if (!unique.length) return null;
      const res = await q(
        `select enrollment_id, campaign_id, to_email from ${t.messages}
       where mailbox_id = $1 and direction = 'out' and message_id = any($2)
       order by created_at desc nulls last limit 1`,
        [mailbox.id, unique]
      );
      const row = res.rows[0];
      return row ? { enrollmentId: row.enrollment_id, campaignId: row.campaign_id, prospectEmail: row.to_email } : null;
    };
    const byAddress = async (addrs) => {
      const unique = [...new Set(addrs.map((e) => e.trim().toLowerCase()).filter(Boolean))];
      if (!unique.length) return null;
      const statuses = input.forBounce ? ["draft_pending_approval", "active", "paused", "replied", "bounced", "completed", "unsubscribed"] : ["draft_pending_approval", "active", "paused", "replied"];
      const res = await q(
        `select e.id as enrollment_id, e.campaign_id, p.email
         from ${t.enrollments} e
         join ${t.prospects} p on p.id = e.prospect_id
        where e.workspace_id = $1
          and lower(p.email) = any($2)
          and e.status = any($4)
        order by
          case when e.mailbox_id = $3 then 0 else 1 end,
          case e.status when 'active' then 0 when 'paused' then 1 when 'draft_pending_approval' then 2 else 3 end,
          e.last_sent_at desc nulls last
        limit 1`,
        [mailbox.workspaceId, unique, mailbox.id, statuses]
      );
      const row = res.rows[0];
      if (row) return { enrollmentId: row.enrollment_id, campaignId: row.campaign_id, prospectEmail: row.email };
      if (!input.forBounce) return null;
      const out = await q(
        `select enrollment_id, campaign_id, to_email from ${t.messages}
        where workspace_id = $1 and direction = 'out' and lower(to_email) = any($2)
        order by created_at desc nulls last limit 1`,
        [mailbox.workspaceId, unique]
      );
      const sent = out.rows[0];
      if (sent) return { enrollmentId: sent.enrollment_id, campaignId: sent.campaign_id, prospectEmail: sent.to_email };
      const prospect = await q(
        `select email from ${t.prospects}
        where workspace_id = $1 and lower(email) = any($2) limit 1`,
        [mailbox.workspaceId, unique]
      );
      return prospect.rows[0] ? { enrollmentId: null, campaignId: null, prospectEmail: prospect.rows[0].email } : null;
    };
    const fromIds = await byMessageId([
      ...input.inReplyTo ? [input.inReplyTo] : [],
      ...input.originalMessageIds ?? []
    ]);
    if (fromIds) {
      const fallback = await byAddress([fromIds.prospectEmail, ...emails]);
      return fallback ?? fromIds;
    }
    return byAddress(emails);
  }
  async function recordInbound(input) {
    const res = await q(
      `insert into ${t.messages}
       (id, workspace_id, campaign_id, enrollment_id, mailbox_id, direction, message_id, in_reply_to, from_email, to_email, subject, body, classification)
     values ($1,$2,$3,$4,$5,'in',$6,$7,$8,$9,$10,$11,$12)
     on conflict do nothing`,
      [
        newId("msg"),
        input.workspaceId,
        input.campaignId,
        input.enrollmentId,
        input.mailboxId,
        input.messageId,
        input.inReplyTo,
        input.fromEmail,
        input.toEmail,
        input.subject.slice(0, 500),
        input.body.slice(0, 2e4),
        input.classification
      ]
    );
    return (res.rowCount ?? 0) > 0;
  }
  const SENT_SOURCES = /* @__PURE__ */ new Set(["", "focus", "campaign", "crm_drip", "manual_gmail"]);
  const SENT_STATUSES = /* @__PURE__ */ new Set(["", "sent", "failed", "bounced", "replied", "unsubscribed"]);
  function sentFilters(input) {
    const source = SENT_SOURCES.has(input.source || "") ? input.source || "" : "";
    const status = SENT_STATUSES.has(input.status || "") ? input.status || "" : "";
    const q2 = (input.q || "").trim().slice(0, 120);
    return { source, status, q: q2 };
  }
  async function recordSendFailure(input) {
    await gate();
    const reason = input.reason.trim().slice(0, 500);
    if (!reason) return;
    let toEmail = (input.toEmail || "").trim().toLowerCase();
    let company = (input.company || "").trim();
    const prospectId = input.prospectId || null;
    if ((!toEmail || !company) && prospectId) {
      const row = await q(
        `select email, company from ${t.prospects} where workspace_id = $1 and id = $2 limit 1`,
        [input.workspaceId, prospectId]
      );
      if (row.rows[0]) {
        if (!toEmail) toEmail = row.rows[0].email.trim().toLowerCase();
        if (!company) company = row.rows[0].company || "";
      }
    }
    if (!toEmail) return;
    const dup = await q(
      `select 1 from ${t.send_failures}
      where workspace_id = $1 and lower(to_email) = $2 and reason = $3
        and created_at > now() - interval '10 minutes'
      limit 1`,
      [input.workspaceId, toEmail, reason]
    );
    if (dup.rows[0]) return;
    await q(
      `insert into ${t.send_failures}
       (id, workspace_id, prospect_id, mailbox_id, to_email, company, subject, body, source, step_index, reason)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
      [
        newId("fail"),
        input.workspaceId,
        prospectId,
        input.mailboxId || null,
        toEmail,
        company.slice(0, 300),
        (input.subject || "").slice(0, 300),
        (input.body || "").slice(0, 2e4),
        input.source || "focus",
        input.stepIndex ?? null,
        reason
      ]
    );
    await deskEvent({
      step: input.skipped ? "skipped" : "failed",
      workspaceId: input.workspaceId,
      objectId: outboundDeskObjectId(toEmail),
      source: input.source || "focus",
      request: `${input.source === "campaign" ? `Campaign step ${(input.stepIndex ?? 0) + 1}` : "Focus"} email${input.subject ? `: ${input.subject.slice(0, 160)}` : ""}`,
      reason,
      meta: { prospectId, mailboxId: input.mailboxId || null, stepIndex: input.stepIndex ?? null }
    });
  }
  async function listSent(input) {
    await gate();
    const filters = sentFilters(input);
    let dripEvents = null;
    let dripOptins = null;
    let dripSteps = null;
    if (opts.dripTables) {
      const drip = await q(`select to_regclass('public.${opts.dripTables.events}')::text as n`);
      if (drip.rows[0]?.n) {
        dripEvents = opts.dripTables.events;
        dripOptins = opts.dripTables.optins;
        dripSteps = opts.dripTables.steps;
      }
    }
    const res = await q(outboundSentListSql({
      messages: t.messages,
      prospects: t.prospects,
      suppressions: t.suppressions,
      failures: t.send_failures,
      activities: t.activities,
      dripEvents,
      dripOptins,
      dripSteps
    }), [input.workspaceId, input.date, filters.source, filters.status, filters.q, 200]);
    return res.rows.map((r) => ({
      id: r.id,
      sentAt: r.sent_at instanceof Date ? r.sent_at.toISOString() : String(r.sent_at),
      toEmail: r.to_email,
      company: r.company || "",
      subject: r.subject || "",
      source: r.source,
      stepIndex: Number(r.step_index) || 0,
      status: r.status,
      reason: r.reason || "",
      prospectId: r.prospect_id
    }));
  }
  async function sentDeskSummary(workspaceId) {
    await gate();
    const boxes = await q(
      `select mb.email, mb.daily_cap,
            (select count(*)::text from ${t.messages} m
              where m.mailbox_id = mb.id and m.direction = 'out'
                and (m.created_at at time zone 'America/New_York')::date
                    = (now() at time zone 'America/New_York')::date) as n
       from ${t.mailboxes} mb
      where mb.workspace_id = $1
      order by mb.email`,
      [workspaceId]
    );
    const failed = await q(
      `select count(*)::text as n from ${t.send_failures}
      where workspace_id = $1
        and (created_at at time zone 'America/New_York')::date
            = (now() at time zone 'America/New_York')::date`,
      [workspaceId]
    );
    return {
      mailboxes: boxes.rows.map((r) => ({
        email: r.email,
        sentToday: Number(r.n) || 0,
        cap: r.daily_cap > 0 ? r.daily_cap : 50
      })),
      failedToday: Number(failed.rows[0]?.n) || 0
    };
  }
  async function sentTimeline(workspaceId, prospectId) {
    if (!prospectId) return [];
    const res = await q(
      `select id, created_at, kind, outcome, subject, notes
       from ${t.activities}
      where workspace_id = $1 and prospect_id = $2
      order by created_at desc
      limit 40`,
      [workspaceId, prospectId]
    );
    return res.rows.map((r) => ({
      id: r.id,
      at: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at),
      kind: r.kind,
      outcome: r.outcome || "",
      subject: r.subject || "",
      notes: r.notes || ""
    }));
  }
  async function getSent(workspaceId, id) {
    await gate();
    if (id.startsWith("drip:")) {
      if (!opts.dripTables) return null;
      const eventId = id.slice(5);
      const dripEvents = ident(opts.dripTables.events);
      const dripOptins = ident(opts.dripTables.optins);
      const dripSteps = ident(opts.dripTables.steps);
      const res2 = await q(
        `select 'drip:' || e.id::text as id, e.created_at as sent_at, o.email as to_email,
              coalesce(nullif(p.company, ''), nullif(o.first_name, ''), '') as company,
              coalesce(st.subject, '') as subject, coalesce(st.body, '') as body, e.step_index,
              case when o.status = 'unsubscribed' then 'unsubscribed' else 'sent' end as status,
              p.id as prospect_id
         from ${dripEvents} e
         join ${dripOptins} o on o.id = e.subscriber_id
         left join ${dripSteps} st on st.campaign_id = e.campaign_id and st.step_index = e.step_index
         left join lateral (
           select id, company from ${t.prospects} where lower(email) = lower(o.email) limit 1
         ) p on true
        where e.id::text = $1 and e.event_type = 'sent'
        limit 1`,
        [eventId]
      );
      const row2 = res2.rows[0];
      if (!row2) return null;
      return {
        id: row2.id,
        sentAt: row2.sent_at instanceof Date ? row2.sent_at.toISOString() : String(row2.sent_at),
        toEmail: row2.to_email,
        company: row2.company || "",
        subject: row2.subject || "",
        body: row2.body || "",
        source: "crm_drip",
        stepIndex: Number(row2.step_index) || 0,
        status: row2.status,
        reason: "",
        timeline: await sentTimeline(workspaceId, row2.prospect_id)
      };
    }
    if (id.startsWith("fail")) {
      const res2 = await q(
        `select id, created_at, to_email, company, subject, body, source, step_index, reason, prospect_id
         from ${t.send_failures}
        where workspace_id = $1 and id = $2
        limit 1`,
        [workspaceId, id]
      );
      const row2 = res2.rows[0];
      if (!row2) return null;
      return {
        id: row2.id,
        sentAt: row2.created_at instanceof Date ? row2.created_at.toISOString() : String(row2.created_at),
        toEmail: row2.to_email,
        company: row2.company || "",
        subject: row2.subject || "",
        body: row2.body || "",
        source: row2.source,
        stepIndex: Number(row2.step_index) || 0,
        status: "failed",
        reason: row2.reason,
        timeline: await sentTimeline(workspaceId, row2.prospect_id)
      };
    }
    const res = await q(
      `select m.id, m.created_at, m.to_email,
            coalesce(nullif(p.company, ''), '') as company,
            m.subject, m.body, coalesce(nullif(m.source, ''), 'manual_gmail') as source, m.step_index,
            p.id as prospect_id,
            case
              when exists (
                select 1 from ${t.suppressions} s
                 where s.workspace_id = m.workspace_id and lower(s.email) = lower(m.to_email)
                   and s.reason in ('bounce', 'bounced')
              ) then 'bounced'
              when exists (
                select 1 from ${t.suppressions} s
                 where s.workspace_id = m.workspace_id and lower(s.email) = lower(m.to_email)
                   and s.reason in ('unsubscribe', 'unsubscribed')
              ) then 'unsubscribed'
              when exists (
                select 1 from ${t.messages} i
                 where i.workspace_id = m.workspace_id and i.direction = 'in'
                   and lower(i.from_email) = lower(m.to_email) and i.created_at >= m.created_at
              ) or exists (
                select 1 from ${t.suppressions} s
                 where s.workspace_id = m.workspace_id and lower(s.email) = lower(m.to_email) and s.reason = 'reply'
              ) then 'replied'
              else 'sent'
            end as status
       from ${t.messages} m
       left join lateral (
         select id, company from ${t.prospects}
          where workspace_id = m.workspace_id and lower(email) = lower(m.to_email) limit 1
       ) p on true
      where m.workspace_id = $1 and m.id = $2 and m.direction = 'out'
      limit 1`,
      [workspaceId, id]
    );
    const row = res.rows[0];
    if (!row) return null;
    return {
      id: row.id,
      sentAt: row.created_at instanceof Date ? row.created_at.toISOString() : String(row.created_at),
      toEmail: row.to_email,
      company: row.company || "",
      subject: row.subject || "",
      body: row.body || "",
      source: row.source,
      stepIndex: Number(row.step_index) || 0,
      status: row.status,
      reason: "",
      timeline: await sentTimeline(workspaceId, row.prospect_id)
    };
  }
  async function listInbox(workspaceId, filter, limit = 100) {
    await gate();
    const res = await q(
      `select m.id, m.campaign_id, c.name as campaign_name, m.mailbox_id, mb.email as mailbox_email, m.from_email,
       m.subject, m.body, m.classification, m.read, m.created_at, p.first_name, p.last_name, p.company
     from ${t.messages} m
     left join ${t.campaigns} c on c.id = m.campaign_id
     left join ${t.mailboxes} mb on mb.id = m.mailbox_id
     left join ${t.prospects} p on p.workspace_id = m.workspace_id and p.email = m.from_email
     where m.workspace_id = $1 and m.direction = 'in'
       and (
         ($2::text is null and coalesce(m.classification, 'reply') <> 'bounce')
         or ($2 = 'unread' and not m.read and coalesce(m.classification, 'reply') <> 'bounce')
         or ($2 is not null and $2 <> 'unread' and m.classification = $2)
       )
     order by m.created_at desc limit $3`,
      [workspaceId, filter, limit]
    );
    return res.rows.map((r) => ({
      id: r.id,
      campaignId: r.campaign_id,
      campaignName: r.campaign_name,
      mailboxId: r.mailbox_id,
      mailboxEmail: r.mailbox_email,
      fromEmail: r.from_email,
      subject: r.subject,
      body: r.body,
      classification: r.classification,
      read: r.read,
      createdAt: iso(r.created_at) ?? "",
      prospectName: [r.first_name, r.last_name].filter(Boolean).join(" ") || null,
      company: r.company
    }));
  }
  async function listMailboxThread(workspaceId, mailboxId, counterparty, limit = 200) {
    await gate();
    const res = await q(
      `select id, direction, from_email, to_email, subject, body, created_at, message_id from ${t.messages}
     where workspace_id = $1 and mailbox_id = $2
       and ((direction = 'in' and lower(from_email) = $3) or (direction = 'out' and lower(to_email) = $3))
     order by created_at asc limit $4`,
      [workspaceId, mailboxId, counterparty.toLowerCase(), limit]
    );
    return res.rows.map((r) => ({
      id: r.id,
      direction: r.direction,
      fromEmail: r.from_email,
      toEmail: r.to_email ?? "",
      subject: r.subject,
      body: r.body,
      createdAt: iso(r.created_at) ?? "",
      messageId: r.message_id
    }));
  }
  async function getInboundMessage(workspaceId, id) {
    await gate();
    const res = await q(
      `select id, mailbox_id, campaign_id, enrollment_id, message_id, from_email, subject from ${t.messages}
     where workspace_id = $1 and id = $2 and direction = 'in'`,
      [workspaceId, id]
    );
    return res.rows[0] ?? null;
  }
  async function markRead(workspaceId, id, read) {
    await gate();
    await q(`update ${t.messages} set read = $3 where workspace_id = $1 and id = $2`, [workspaceId, id, read]);
  }
  async function setClassification(workspaceId, id, cls) {
    await gate();
    await q(`update ${t.messages} set classification = $3 where workspace_id = $1 and id = $2`, [workspaceId, id, cls]);
  }
  const reviewTable = t.messages.endsWith("_messages") ? t.messages.replace(/_messages$/, "_mail_review") : `${t.messages}_mail_review`;
  if (!/^[a-z][a-z0-9_]*$/.test(reviewTable)) {
    throw new Error(`Outbound review table name is not safe: ${reviewTable}`);
  }
  const PLATFORM_NOTIFY_FROM = /^(noreply@business-updates\.facebook\.com|notification@facebookmail\.com|security@facebookmail\.com|businessprofile-noreply@google\.com|sc-noreply@google\.com|analytics-noreply@google\.com)$/i;
  function reviewBrandLabel(brand) {
    const normalized = normalizeReviewBrand(brand);
    if (normalized) return OUTBOUND_BRAND_LABELS[normalized];
    const raw = String(brand || "").trim();
    return raw || "Unknown";
  }
  function isOwnBrandReviewEmail(email) {
    return isBrandDomainEmail(email);
  }
  let reviewReady = null;
  const reviewBackfilled = /* @__PURE__ */ new Set();
  async function ensureReviewTable() {
    reviewReady ?? (reviewReady = (async () => {
      await q(
        `create table if not exists ${reviewTable} (
        id text primary key,
        workspace_id text not null,
        email text not null,
        brand text not null default '',
        campaign_id text,
        campaign_name text not null default '',
        kind text not null,
        reason text not null default '',
        suggested_email text not null default '',
        ooo_until text not null default '',
        status text not null default 'open',
        source text not null default '',
        defer_count int not null default 0,
        created_at timestamptz not null default now(),
        resolved_by text not null default '',
        resolved_at timestamptz,
        replaced_with text not null default '',
        source_message_id text not null default ''
      )`
      );
      await q(`alter table ${reviewTable} add column if not exists resolved_by text not null default ''`);
      await q(`alter table ${reviewTable} add column if not exists resolved_at timestamptz`);
      await q(`alter table ${reviewTable} add column if not exists replaced_with text not null default ''`);
      await q(`alter table ${reviewTable} add column if not exists source_message_id text not null default ''`);
      await q(
        `create unique index if not exists ${reviewTable}_email_kind on ${reviewTable} (workspace_id, email, kind) where status = 'open'`
      );
    })().catch((err) => {
      reviewReady = null;
      throw err;
    }));
    await reviewReady;
  }
  function mapReview(row) {
    const pick = rankSuggestedEmails(row.reason || "", [row.email]);
    const suggestedEmail = (row.suggested_email || pick.suggestedEmail || "").trim().toLowerCase();
    const alternatives = pick.alternatives.filter((addr) => addr !== suggestedEmail);
    return {
      id: row.id,
      email: row.email,
      brand: reviewBrandLabel(row.brand),
      campaignName: row.campaign_name,
      kind: row.kind,
      reason: row.reason,
      suggestedEmail,
      suggestedAlternatives: alternatives,
      oooUntil: row.ooo_until,
      createdAt: row.created_at,
      suppressed: Boolean(row.suppressed),
      status: String(row.status || "open"),
      resolvedBy: row.resolved_by || void 0,
      resolvedAt: row.resolved_at || void 0,
      replacedWith: row.replaced_with || void 0
    };
  }
  async function suppressEverywhere(email, reason) {
    const addr = email.trim().toLowerCase();
    if (!addr.includes("@")) return;
    if (/@(auraflux\.co|onpavilion\.com|businessrocket\.ai|hskrg\.com)$/i.test(addr)) return;
    if (/mailer-daemon|postmaster/i.test(addr)) return;
    await gate();
    await q(
      `insert into ${t.suppressions} (workspace_id, email, reason)
     select distinct workspace_id, $1, $2 from (
       select workspace_id from ${t.prospects}
       union select workspace_id from ${t.mailboxes}
       union select workspace_id from ${t.campaigns}
     ) workspaces
     on conflict (workspace_id, email) do update set reason = excluded.reason`,
      [addr, reason]
    );
    const status = reason === "bounce" ? "bounced" : "paused";
    await q(
      `update ${t.enrollments} e set status = $2
       from ${t.prospects} p
      where p.id = e.prospect_id and lower(p.email) = $1
        and e.status in ('draft_pending_approval','active','paused','replied')`,
      [addr, status]
    );
  }
  async function noteMailReview(input) {
    const email = input.email.trim().toLowerCase();
    if (!email.includes("@") || !input.kind) return { deferCount: 0 };
    if (isOwnBrandReviewEmail(email) || PLATFORM_NOTIFY_FROM.test(email)) return { deferCount: 0 };
    await gate();
    await ensureReviewTable();
    const sourceMessageId = normalizeMessageId(input.sourceMessageId || "") || "";
    if (input.source === "fixture") {
      const prior2 = await q(
        `select id, status from ${reviewTable} where workspace_id = $1 and email = $2 and kind = $3
        order by case when status = 'open' then 0 else 1 end, created_at desc
        limit 1`,
        [input.workspaceId, email, input.kind]
      );
      if (prior2.rows[0]) return { deferCount: 0 };
    }
    let campaignName = "";
    if (input.campaignId) {
      const named = await q(`select name from ${t.campaigns} where id = $1`, [input.campaignId]);
      campaignName = named.rows[0]?.name ?? "";
    }
    const existing = await q(
      `select id, defer_count, kind from ${reviewTable}
      where workspace_id = $1 and lower(email) = $2 and status = 'open'
      order by created_at desc
      limit 1`,
      [input.workspaceId, email]
    );
    const prior = Number(existing.rows[0]?.defer_count ?? 0);
    const deferCount = input.kind === "Deferred" && input.source === "sync" ? prior + 1 : Math.max(prior, input.kind === "Deferred" ? 1 : 0);
    const suggested = (input.suggestedEmail ?? "").trim().toLowerCase() || rankSuggestedEmails(input.reason, [email]).suggestedEmail;
    if (existing.rows[0]) {
      const nextKind = existing.rows[0].kind === "Bounced" && input.kind === "Deferred" ? "Bounced" : input.kind;
      await q(
        `update ${reviewTable}
          set kind = $2,
              brand = case when $8 = '' then brand else $8 end,
              reason = $3,
              suggested_email = case when $4 = '' then suggested_email else $4 end,
              ooo_until = case when $5 = '' then ooo_until else $5 end,
              campaign_name = case when $6 = '' then campaign_name else $6 end,
              defer_count = $7,
              source_message_id = case when $9 = '' then source_message_id else $9 end
        where id = $1`,
        [
          existing.rows[0].id,
          nextKind,
          input.reason.slice(0, 4e3),
          suggested,
          input.oooUntil ?? "",
          campaignName,
          deferCount,
          reviewBrandLabel(input.brand),
          sourceMessageId
        ]
      );
      await q(
        `update ${reviewTable}
          set status = 'dismissed'
        where workspace_id = $1 and lower(email) = $2 and status = 'open' and id <> $3`,
        [input.workspaceId, email, existing.rows[0].id]
      );
      return { deferCount };
    }
    const resolved = await q(
      `select id, coalesce(source_message_id, '') as source_message_id from ${reviewTable}
      where workspace_id = $1 and lower(email) = $2
        and status in ('done', 'dismissed', 'replaced')
      order by coalesce(resolved_at, created_at) desc
      limit 20`,
      [input.workspaceId, email]
    );
    if (resolved.rows.length) {
      const sameMessage = sourceMessageId ? resolved.rows.some((row) => normalizeMessageId(row.source_message_id) === sourceMessageId) : false;
      if (!sourceMessageId || sameMessage) return { deferCount: 0 };
    }
    await q(
      `insert into ${reviewTable}
      (id, workspace_id, email, brand, campaign_id, campaign_name, kind, reason, suggested_email, ooo_until, status, source, defer_count, source_message_id)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,'open',$11,$12,$13)`,
      [
        newId("rev"),
        input.workspaceId,
        email,
        reviewBrandLabel(input.brand),
        input.campaignId ?? null,
        campaignName,
        input.kind,
        input.reason.slice(0, 4e3),
        suggested,
        input.oooUntil ?? "",
        input.source,
        deferCount,
        sourceMessageId
      ]
    );
    return { deferCount };
  }
  function normalizeReviewBrand(brand) {
    const raw = String(brand || "").trim().toLowerCase().replace(/[\s_-]+/g, "");
    if (raw.includes("auraflux") || raw === "af") return "auraflux";
    if (raw.includes("businessrocket") || raw === "br") return "businessrocket";
    if (raw.includes("pavilion") || raw === "op" || raw === "onpavilion") return "pavilion";
    return "";
  }
  async function ensureFixtureOpen(input) {
    const email = input.email.trim().toLowerCase();
    const prior = await q(
      `select id, status, kind from ${reviewTable}
        where workspace_id = $1 and lower(email) = $2
          and (kind = $3 or status = 'open' or status in ('done', 'dismissed', 'replaced'))
        order by
          case when status = 'open' then 0
               when kind = $3 and status in ('done', 'dismissed', 'replaced') then 1
               when kind = $3 then 2
               else 3 end,
          created_at desc
        limit 1`,
      [input.workspaceId, email, input.kind]
    );
    if (prior.rows[0]) {
      if (["done", "dismissed", "replaced"].includes(prior.rows[0].status)) return;
      await q(
        `update ${reviewTable}
            set kind = $2,
                brand = $3,
                reason = $4,
                suggested_email = case when $5 = '' then suggested_email else $5 end,
                source = 'fixture'
          where id = $1 and status = 'open'`,
        [
          prior.rows[0].id,
          input.kind,
          reviewBrandLabel(input.brand),
          input.reason.slice(0, 4e3),
          (input.suggestedEmail ?? "").trim().toLowerCase()
        ]
      );
      await q(
        `update ${reviewTable}
            set status = 'dismissed'
          where workspace_id = $1 and lower(email) = $2 and status = 'open' and id <> $3`,
        [input.workspaceId, email, prior.rows[0].id]
      );
      return;
    }
    await noteMailReview({
      workspaceId: input.workspaceId,
      brand: reviewBrandLabel(input.brand),
      email,
      kind: input.kind,
      reason: input.reason,
      suggestedEmail: input.suggestedEmail,
      source: "fixture"
    });
  }
  async function seedReviewFixtures(workspaceId, brand) {
    const b = normalizeReviewBrand(brand);
    if (b === "auraflux" || !b) {
      if (b === "auraflux") {
        await q(
          `update ${reviewTable}
              set status = 'dismissed'
            where workspace_id = $1
              and status = 'open'
              and source = 'fixture'
              and lower(email) in ('info@c2operations.com', 'info@wwespta.org')`,
          [workspaceId]
        );
      }
      return;
    }
    if (b === "businessrocket") {
      await q(
        `update ${reviewTable}
            set status = 'dismissed'
          where workspace_id = $1
            and status = 'open'
            and source = 'fixture'
            and lower(email) = 'info@wwespta.org'`,
        [workspaceId]
      );
      await ensureFixtureOpen({
        workspaceId,
        brand: b,
        email: "info@c2operations.com",
        kind: "Bounced",
        reason: "451 4.4.4 Mail received as unauthenticated, incoming to a recipient domain configured in a hosted tenant which has no mail-enabled subscriptions. Action: failed."
      });
      await suppressEverywhere("info@c2operations.com", "bounce");
      return;
    }
    if (b === "pavilion") {
      await q(
        `update ${reviewTable}
            set status = 'dismissed'
          where workspace_id = $1
            and status = 'open'
            and source = 'fixture'
            and lower(email) = 'info@c2operations.com'`,
        [workspaceId]
      );
      await ensureFixtureOpen({
        workspaceId,
        brand: b,
        email: "info@wwespta.org",
        kind: "Address change",
        reason: "We are no longer using this email address. Please update your contacts to pta@wwespta.org.",
        suggestedEmail: "pta@wwespta.org"
      });
    }
  }
  async function backfillMailReview(workspaceId, brand) {
    await ensureReviewTable();
    await seedReviewFixtures(workspaceId, brand);
    const found = await q(
      `select from_email, subject, body, campaign_id, message_id
       from ${t.messages}
      where direction = 'in' and created_at >= now() - interval '30 days'
      order by created_at desc
      limit 400`
    );
    let noted = 0;
    for (const row of found.rows) {
      const inspection = inspectInboundMail({ from: row.from_email, subject: row.subject, text: row.body });
      if (inspection.kind === "human" || !inspection.reviewType) continue;
      const email = inspection.kind === "bounce" || inspection.kind === "deferred" ? inspection.finalRecipient || row.from_email : row.from_email;
      if (!email.includes("@")) continue;
      if (isOwnBrandReviewEmail(email) || PLATFORM_NOTIFY_FROM.test(email) || PLATFORM_NOTIFY_FROM.test(row.from_email)) {
        continue;
      }
      if ((inspection.kind === "auto" || inspection.kind === "ooo" || inspection.kind === "address_change") && /facebookmail\.com|facebook\.com|google\.com$/i.test(row.from_email)) {
        continue;
      }
      await noteMailReview({
        workspaceId,
        brand,
        campaignId: row.campaign_id,
        email,
        kind: inspection.reviewType,
        reason: inspection.reasonLine,
        suggestedEmail: inspection.suggestedEmail,
        oooUntil: inspection.oooUntil,
        source: "backfill",
        sourceMessageId: row.message_id
      });
      if (inspection.kind === "bounce") await suppressEverywhere(email, "bounce");
      noted += 1;
    }
    return noted;
  }
  async function unsuppressPlainAutoReplies(workspaceId) {
    await q(
      `delete from ${t.suppressions} s
      using ${reviewTable} r
     where s.workspace_id = $1
       and r.workspace_id = s.workspace_id
       and lower(s.email) = lower(r.email)
       and r.status = 'open'
       and (
         r.kind = 'Auto-reply'
         or r.kind like 'Out of office%'
         or r.kind = 'Address change'
       )
       and coalesce(s.reason, '') not in ('bounce', 'bounced')`,
      [workspaceId]
    );
    await q(
      `delete from ${t.suppressions} s
      using ${reviewTable} r
     where s.workspace_id = $1
       and r.workspace_id = s.workspace_id
       and lower(s.email) = lower(r.email)
       and r.status = 'open'
       and (r.kind = 'Auto-reply' or r.kind like 'Out of office%' or r.kind = 'Address change')`,
      [workspaceId]
    );
    await q(
      `update ${t.enrollments} e
        set status = 'active'
       from ${t.prospects} p, ${reviewTable} r
      where e.workspace_id = $1
        and p.id = e.prospect_id
        and r.workspace_id = e.workspace_id
        and lower(p.email) = lower(r.email)
        and r.status = 'open'
        and (r.kind = 'Auto-reply' or r.kind like 'Out of office%' or r.kind = 'Address change')
        and e.status in ('bounced', 'paused')`,
      [workspaceId]
    );
  }
  async function reclassifyOpenReview(workspaceId, brand) {
    await ensureReviewTable();
    await q(
      `update ${reviewTable}
        set status = 'dismissed'
      where workspace_id = $1
        and status = 'open'
        and (
          lower(email) ~* '@(auraflux\\.co|onpavilion\\.com|businessrocket\\.ai|hskrg\\.com)$'
          or lower(email) in (
            'noreply@business-updates.facebook.com',
            'notification@facebookmail.com',
            'security@facebookmail.com',
            'businessprofile-noreply@google.com',
            'sc-noreply@google.com',
            'analytics-noreply@google.com'
          )
        )`,
      [workspaceId]
    );
    const open = await q(
      `select id, email, kind, reason, suggested_email
       from ${reviewTable}
      where workspace_id = $1 and status = 'open'
      order by created_at desc
      limit 400`,
      [workspaceId]
    );
    for (const row of open.rows) {
      const msg = await q(
        `select subject, body from ${t.messages}
        where workspace_id = $1 and direction = 'in' and lower(from_email) = $2
        order by created_at desc
        limit 1`,
        [workspaceId, row.email.trim().toLowerCase()]
      );
      const fullText = inboundBodyText({
        text: msg.rows[0]?.body || row.reason,
        html: ""
      });
      const subject = msg.rows[0]?.subject || row.kind;
      const blob = `${subject}
${fullText}`;
      const inspection = inspectInboundMail({
        from: row.email,
        subject,
        text: fullText
      });
      const suggested = rankSuggestedEmails(blob, [row.email]).suggestedEmail || inspection.suggestedEmail || row.suggested_email || "";
      const goneBounce = inspection.kind === "bounce" || /no mail-enabled subscriptions|action:\s*failed|delivery status notification \(failure\)/i.test(blob);
      if (goneBounce) {
        await q(
          `update ${reviewTable}
            set kind = 'Bounced',
                brand = $2,
                reason = $3
          where id = $1`,
          [row.id, reviewBrandLabel(brand), (fullText || inspection.reasonLine).slice(0, 4e3)]
        );
        await suppressEverywhere(row.email, "bounce");
        continue;
      }
      const addressChange = inspection.kind === "address_change" || Boolean(suggested) || isAddressChangePhrase(blob) || row.kind === "Address change";
      if (addressChange && (row.kind === "Auto-reply" || row.kind.startsWith("Out of office") || row.kind === "Address change" || inspection.kind === "address_change" || inspection.kind === "auto" || inspection.kind === "ooo")) {
        await q(
          `update ${reviewTable}
            set kind = 'Address change',
                brand = $2,
                reason = $3,
                suggested_email = case when $4 = '' then suggested_email else $4 end
          where id = $1`,
          [row.id, reviewBrandLabel(brand), (fullText || row.reason).slice(0, 4e3), suggested.trim().toLowerCase()]
        );
        continue;
      }
      if (fullText && fullText !== row.reason) {
        await q(
          `update ${reviewTable}
            set reason = $2,
                brand = $3,
                kind = case when $4 = '' then kind else $4 end
          where id = $1`,
          [
            row.id,
            fullText.slice(0, 4e3),
            reviewBrandLabel(brand),
            inspection.reviewType || ""
          ]
        );
      }
    }
    await unsuppressPlainAutoReplies(workspaceId);
    await q(
      `update ${reviewTable}
        set brand = case
          when lower(brand) in ('businessrocket','br') then 'Business Rocket'
          when lower(brand) in ('pavilion','op','onpavilion') then 'Pavilion'
          when lower(brand) in ('auraflux','af') then 'AuraFlux'
          else brand
        end
      where workspace_id = $1 and status = 'open'
        and lower(brand) in ('businessrocket','pavilion','auraflux','br','op','af','onpavilion')`,
      [workspaceId]
    );
  }
  async function forceMailReviewBackfill(workspaceId, brand) {
    reviewBackfilled.delete(workspaceId);
    return backfillMailReview(workspaceId, brand);
  }
  async function listOpenReviewEmails(workspaceId) {
    await ensureReviewTable();
    const res = await q(
      `select distinct lower(email) as email from ${reviewTable}
      where workspace_id = $1 and status = 'open'
        and (kind = 'Auto-reply' or kind = 'Address change' or kind like 'Out of office%')
      limit 100`,
      [workspaceId]
    );
    return res.rows.map((r) => r.email).filter(Boolean);
  }
  async function applyInboundBodyToReview(input) {
    const email = input.fromEmail.trim().toLowerCase();
    if (!email.includes("@") || !input.text.trim()) return;
    const inspection = inspectInboundMail({
      from: email,
      subject: input.subject,
      text: input.text
    });
    if (inspection.kind === "human" || !inspection.reviewType) return;
    await q(
      `update ${t.messages}
        set body = $3, subject = case when $4 = '' then subject else $4 end
      where id = (
        select id from ${t.messages}
         where workspace_id = $1 and direction = 'in' and lower(from_email) = $2
         order by created_at desc
         limit 1
      )`,
      [input.workspaceId, email, input.text.slice(0, 2e4), input.subject.slice(0, 500)]
    );
    await noteMailReview({
      workspaceId: input.workspaceId,
      brand: input.brand,
      campaignId: input.campaignId ?? null,
      email,
      kind: inspection.reviewType,
      reason: inspection.reasonLine,
      suggestedEmail: inspection.suggestedEmail,
      oooUntil: inspection.oooUntil,
      source: "sync",
      sourceMessageId: input.sourceMessageId
    });
    if (inspection.kind === "bounce") await suppressEverywhere(email, "bounce");
  }
  async function listMailReview(workspaceId, brand, opts2) {
    await gate();
    const view = opts2?.view === "resolved" ? "resolved" : "open";
    await ensureReviewTable();
    if (view === "resolved") {
      const res2 = await q(
        `select * from (
          select distinct on (lower(r.email))
                 r.id, r.email, r.brand, r.campaign_name, r.kind, r.reason, r.suggested_email, r.ooo_until,
                 r.created_at::text as created_at, r.defer_count,
                 (s.email is not null) as suppressed,
                 r.status, r.resolved_by,
                 coalesce(r.resolved_at, s.created_at)::text as resolved_at,
                 r.replaced_with, r.source_message_id
            from ${reviewTable} r
            left join ${t.suppressions} s
              on s.workspace_id = r.workspace_id and lower(s.email) = lower(r.email)
           where r.workspace_id = $1
             and r.status in ('replaced', 'done')
           order by lower(r.email),
                    case when r.status = 'replaced' then 0 else 1 end,
                    coalesce(r.resolved_at, s.created_at, r.created_at) desc
        ) ranked
        order by coalesce(resolved_at::timestamptz, created_at::timestamptz) desc
        limit 200`,
        [workspaceId]
      );
      const fromReview = res2.rows.map(mapReview);
      const covered = new Set(fromReview.map((item) => item.email.trim().toLowerCase()).filter(Boolean));
      const coveredList = [...covered];
      const withMeta = await q(
        coveredList.length ? `select email, reason, created_at from ${t.suppressions}
            where workspace_id = $1
              and lower(email) <> all($2::text[])
            order by email
            limit 100` : `select email, reason, created_at from ${t.suppressions}
            where workspace_id = $1
            order by email
            limit 100`,
        coveredList.length ? [workspaceId, coveredList] : [workspaceId]
      );
      const fromSuppress = withMeta.rows.map((row) => {
        const email = String(row.email || "").trim().toLowerCase();
        const reason = String(row.reason || "bounce");
        const reasonLower = reason.toLowerCase();
        const actor = reasonLower.includes("bounce") ? "system \xB7 bounce import" : reasonLower.includes("unsubscribe") ? "system \xB7 unsubscribe" : reasonLower.includes("cross-brand") ? "system \xB7 cross-brand" : "system \xB7 suppression";
        const at = iso(row.created_at) || "";
        return {
          id: `supp_${email}`,
          email,
          brand: reviewBrandLabel(brand),
          campaignName: "",
          kind: "Suppression",
          reason,
          suggestedEmail: "",
          suggestedAlternatives: [],
          oooUntil: "",
          createdAt: at,
          suppressed: true,
          status: "done",
          resolvedBy: actor,
          // Never invent "now". Prefer suppression created_at; else omit (UI shows date from createdAt).
          resolvedAt: at || void 0
        };
      });
      const filledReview = fromReview.map((item) => {
        if (item.resolvedBy && item.resolvedAt) return item;
        const reasonLower = (item.reason || "").toLowerCase();
        const actor = item.resolvedBy || (reasonLower.includes("bounce") ? "system \xB7 bounce import" : reasonLower.includes("unsubscribe") ? "system \xB7 unsubscribe" : reasonLower.includes("cross-brand") ? "system \xB7 cross-brand" : "system");
        return {
          ...item,
          resolvedBy: actor,
          resolvedAt: item.resolvedAt || item.createdAt || void 0
        };
      });
      return [...filledReview, ...fromSuppress];
    }
    await seedReviewFixtures(workspaceId, brand);
    if (!reviewBackfilled.has(workspaceId)) {
      reviewBackfilled.add(workspaceId);
      try {
        await backfillMailReview(workspaceId, brand);
      } catch (err) {
        reviewBackfilled.delete(workspaceId);
        throw err;
      }
    }
    await reclassifyOpenReview(workspaceId, brand);
    const res = await q(
      `select * from (
        select distinct on (lower(r.email))
               r.id, r.email, r.brand, r.campaign_name, r.kind, r.reason, r.suggested_email, r.ooo_until,
               r.created_at::text as created_at, r.defer_count,
               (s.email is not null) as suppressed,
               r.status, r.resolved_by, r.resolved_at::text as resolved_at,
               r.replaced_with, r.source_message_id
          from ${reviewTable} r
          left join ${t.suppressions} s
            on s.workspace_id = r.workspace_id and lower(s.email) = lower(r.email)
         where r.workspace_id = $1 and r.status = 'open'
         order by lower(r.email), r.created_at desc
      ) latest
      order by created_at desc
      limit 200`,
      [workspaceId]
    );
    return res.rows.map(mapReview);
  }
  async function actMailReview(workspaceId, id, action, suggestedEmailOverride, resolvedBy) {
    await gate();
    await ensureReviewTable();
    const actor = (resolvedBy || "").trim().toLowerCase();
    const runReplace = async (tx) => {
      const res = await tx(
        `select email, suggested_email, status, reason from ${reviewTable} where id = $1 and workspace_id = $2 for update`,
        [id, workspaceId]
      );
      const row = res.rows[0];
      if (!row || row.status !== "open") return { ok: false, error: "That review item is already closed." };
      const ranked = rankSuggestedEmails(row.reason || "", [row.email]);
      const next = normalizeSuggestedEmail(
        suggestedEmailOverride || row.suggested_email || ranked.suggestedEmail
      );
      if (!next.includes("@")) return { ok: false, error: "No suggested address to use." };
      const oldEmail = row.email.trim().toLowerCase();
      await tx(
        `update ${t.prospects} set email = $2 where lower(email) = $1`,
        [oldEmail, next]
      );
      await tx(
        `update ${t.enrollments} e set status = 'active'
         from ${t.prospects} p
        where p.id = e.prospect_id and lower(p.email) = $1
          and e.status in ('bounced','paused')`,
        [next]
      );
      if (!/@(auraflux\.co|onpavilion\.com|businessrocket\.ai|hskrg\.com)$/i.test(oldEmail) && !/mailer-daemon|postmaster/i.test(oldEmail)) {
        await tx(
          `insert into ${t.suppressions} (workspace_id, email, reason)
         select distinct workspace_id, $1, 'bounce' from (
           select workspace_id from ${t.prospects}
           union select workspace_id from ${t.mailboxes}
           union select workspace_id from ${t.campaigns}
           union select $2::text as workspace_id
         ) workspaces
         on conflict (workspace_id, email) do update set reason = excluded.reason`,
          [oldEmail, workspaceId]
        );
        await tx(
          `update ${t.enrollments} e set status = 'bounced'
           from ${t.prospects} p
          where p.id = e.prospect_id and lower(p.email) = $1
            and e.status in ('draft_pending_approval','active','paused','replied')`,
          [oldEmail]
        );
      }
      await tx(
        `update ${reviewTable}
          set status = 'replaced',
              resolved_by = $2,
              resolved_at = now(),
              replaced_with = $3,
              suggested_email = $3
        where id = $1`,
        [id, actor, next]
      );
      await tx(
        `update ${reviewTable}
          set status = 'dismissed',
              resolved_by = case when resolved_by = '' then $3 else resolved_by end,
              resolved_at = coalesce(resolved_at, now())
        where workspace_id = $1 and lower(email) = $2 and status = 'open' and id <> $4`,
        [workspaceId, oldEmail, actor, id]
      );
      return { ok: true, replacedWith: next };
    };
    if (action === "dismiss") {
      await q(
        `update ${reviewTable}
          set status = 'dismissed', resolved_by = $2, resolved_at = now()
        where id = $1 and workspace_id = $3 and status = 'open'`,
        [id, actor, workspaceId]
      );
      return { ok: true };
    }
    if (action === "suppress") {
      const res = await q(
        `select email, status from ${reviewTable} where id = $1 and workspace_id = $2`,
        [id, workspaceId]
      );
      const row = res.rows[0];
      if (!row || row.status !== "open") return { ok: false, error: "That review item is already closed." };
      await suppressEverywhere(row.email, "bounce");
      await q(
        `update ${reviewTable}
          set status = 'done', resolved_by = $2, resolved_at = now()
        where id = $1`,
        [id, actor]
      );
      return { ok: true };
    }
    if (opts.withTransaction) {
      return opts.withTransaction(async (txQuery) => {
        const tx = async (text, params) => {
          const r = await txQuery(text, params);
          return { rows: r.rows, rowCount: r.rowCount };
        };
        return runReplace(tx);
      });
    }
    return runReplace(opts.query);
  }
  return {
    loadSettings,
    saveSettings,
    loadTrackingChecks,
    saveTrackingHost,
    saveTrackingCheck,
    outboundFillUsed,
    bumpOutboundFill,
    publicMailbox,
    listMailboxes,
    getMailbox,
    insertMailbox,
    updateMailbox,
    deleteMailbox,
    setMailboxError,
    setMailboxImapUid,
    setMailboxSentImapUid,
    readSentBackfill,
    saveSentBackfill,
    recordManualOutboundReply,
    sentTodayByMailbox,
    sentTodayByCampaign,
    importProspects,
    listProspectLists,
    poolStats,
    listProspects,
    moveProspects,
    setProspectSort,
    getProspectByEmail,
    defaultCampaignSettings,
    listCampaigns,
    getCampaign,
    createCampaign,
    saveCampaign,
    setCampaignStatus,
    deleteCampaign,
    enrollList,
    countWorkspaceProspects,
    countWorkspaceEnrollments,
    countEnrollableInList,
    dueEnrollments,
    claimDueEnrollments,
    closeSuppressedEnrollments,
    overdueEnrollments,
    claimOutboundSend,
    releaseOutboundSend,
    hasOutboundSend,
    withOutboundTickLock,
    bumpEnrollmentNextAt,
    outboundReachSummary,
    ensureFocusEnrollment,
    mailboxAlreadyEmailedProspect,
    prospectHasFirstTouch,
    stampFirstTouchFromSent,
    markFirstTouchSent,
    outboundCronAllowsWorkspace,
    activeCampaigns,
    recordOutbound,
    advanceEnrollment,
    setEnrollmentStatus,
    suppress,
    unsubscribeEmail,
    matchInbound,
    recordInbound,
    recordSendFailure,
    listSent,
    sentDeskSummary,
    getSent,
    listInbox,
    listMailboxThread,
    getInboundMessage,
    markRead,
    setClassification,
    suppressEverywhere,
    noteMailReview,
    listMailReview,
    forceMailReviewBackfill,
    listOpenReviewEmails,
    applyInboundBodyToReview,
    actMailReview
  };
}

// src/server/lease-lock.ts
import { randomUUID } from "crypto";
function LEASE_DDL_FOR(table) {
  if (!/^[a-z_][a-z0-9_]*$/.test(table)) {
    throw new Error(`createLeaseLock: invalid table name "${table}" \u2014 must match /^[a-z_][a-z0-9_]*$/`);
  }
  return `
create table if not exists ${table} (
  name text primary key,
  holder text not null,
  acquired_at timestamptz not null default now(),
  expires_at timestamptz not null
)`;
}
var OUTBOUND_TICK_LEASE_MS = 33e4;
function createLeaseLock({
  query,
  table
}) {
  if (!/^[a-z_][a-z0-9_]*$/.test(table)) {
    throw new Error(`createLeaseLock: invalid table name "${table}" \u2014 must match /^[a-z_][a-z0-9_]*$/`);
  }
  const acquireSql = `
insert into ${table} (name, holder, acquired_at, expires_at)
values ($1, $2, now(), now() + ($3::int * interval '1 millisecond'))
on conflict (name) do update
   set holder = excluded.holder, acquired_at = excluded.acquired_at, expires_at = excluded.expires_at
 where ${table}.expires_at < now()
returning holder`;
  const releaseSql = `delete from ${table} where name = $1 and holder = $2`;
  let ddlReady = null;
  return async function withLease(name, ttlMs, fn) {
    if (!ddlReady) {
      ddlReady = query(LEASE_DDL_FOR(table)).then(
        () => void 0,
        (err) => {
          ddlReady = null;
          throw err;
        }
      );
    }
    await ddlReady;
    const holder = randomUUID();
    const got = await query(acquireSql, [name, holder, Math.max(1e3, Math.round(ttlMs))]);
    if (!got.rows.length || got.rows[0]?.holder !== holder) return null;
    try {
      return await fn();
    } finally {
      await query(releaseSql, [name, holder]).catch(() => void 0);
    }
  };
}

// src/server/mailbox-sync.ts
var IMAP_FETCH_CHUNK = 20;
var IMAP_MAX_PER_TICK = 200;
function planUidSync(input) {
  const max = input.max ?? IMAP_MAX_PER_TICK;
  if (input.folder !== void 0 && input.cursor > 0 && (input.storedFolder ?? "INBOX") !== input.folder) {
    return { kind: "reset", reason: `cursor belongs to ${input.storedFolder || "INBOX (untracked)"}, now reading ${input.folder}` };
  }
  if (input.storedValidity && input.validity && input.storedValidity !== input.validity) {
    return { kind: "reset", reason: `UIDVALIDITY changed (${input.storedValidity} to ${input.validity})` };
  }
  if (input.cursor > 0 && input.uidNext > 0 && input.cursor >= input.uidNext) {
    return { kind: "reset", reason: `cursor ${input.cursor} is ahead of the mailbox (UIDNEXT ${input.uidNext})` };
  }
  const pending = [...new Set(input.pendingUids.map(Number))].filter((u) => u > input.cursor).sort((a, b) => a - b);
  if (!pending.length) return { kind: "none" };
  return { kind: "uids", uids: pending.slice(0, max), pending: pending.length };
}
function chunks(list, size = IMAP_FETCH_CHUNK) {
  const out = [];
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
  return out;
}
function accountKey(m) {
  return `${String(m.imapHost || "").toLowerCase()}|${String(m.username || "").trim().toLowerCase()}`;
}
function groupByAccount(rows, isSandbox) {
  const groups = /* @__PURE__ */ new Map();
  for (const r of rows) {
    const key = accountKey(r);
    groups.set(key, [...groups.get(key) ?? [], r]);
  }
  return [...groups.values()].map((list) => {
    const canonical = list.find((r) => !isSandbox(r.workspaceId)) ?? list[0];
    return { canonical, others: list.filter((r) => r !== canonical) };
  });
}
export {
  IMAP_FETCH_CHUNK,
  IMAP_MAX_PER_TICK,
  LEASE_DDL_FOR,
  OUTBOUND_TABLE_KEYS,
  OUTBOUND_TICK_LEASE_MS,
  accountKey,
  applyInboundReplyStats,
  assertOutboundDesk,
  chunks,
  columnsInCreateTable,
  createLeaseLock,
  createOutboundStore,
  groupByAccount,
  ident,
  inboundMessageStatsSql,
  outboundDeskObjectId,
  outboundPauseNote,
  planUidSync
};
