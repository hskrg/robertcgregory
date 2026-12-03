// src/generation-audit.ts
var MAX_JSON = 4e3;
function str(v, max = 200) {
  return typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null;
}
function strList(v) {
  if (!Array.isArray(v)) return void 0;
  const out = v.filter((x) => typeof x === "string" && x.trim() !== "").map((x) => x.trim().slice(0, 200));
  return out.length ? out.slice(0, 20) : void 0;
}
function plainDirection(v) {
  if (!v || typeof v !== "object" || Array.isArray(v)) return {};
  const out = {};
  for (const [k, x] of Object.entries(v)) {
    if (!/^[A-Za-z][A-Za-z0-9_]{0,40}$/.test(k)) continue;
    if (typeof x === "string") {
      if (x.trim()) out[k] = x.trim().slice(0, 600);
    } else if (Array.isArray(x)) {
      const list = strList(x);
      if (list) out[k] = list;
    } else if (typeof x === "number" || typeof x === "boolean") {
      out[k] = x;
    }
  }
  return out;
}
function outboundSentGeneration(raw, opts = {}) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const r = raw;
  const kitId = str(r.kitId, 120);
  const direction = plainDirection(r.direction);
  if (!kitId && !Object.keys(direction).length) return null;
  const out = {
    kitId,
    kitUpdatedAt: str(r.kitUpdatedAt, 40),
    presetId: str(r.presetId, 64),
    desk: str(r.desk, 20) || "outbound",
    direction,
    at: str(r.at, 40) || ""
  };
  if (opts.edited ?? r.edited === true) out.edited = true;
  const warnings = strList(r.warnings);
  if (warnings) out.warnings = warnings;
  const dropped = strList(r.dropped);
  if (dropped) out.dropped = dropped;
  if (JSON.stringify(out).length > MAX_JSON) {
    return { kitId: out.kitId, kitUpdatedAt: out.kitUpdatedAt, presetId: out.presetId, desk: out.desk, direction: {}, at: out.at, ...out.edited ? { edited: true } : {} };
  }
  return out;
}
function readOutboundSentGeneration(v) {
  if (typeof v === "string") {
    try {
      return outboundSentGeneration(JSON.parse(v));
    } catch {
      return null;
    }
  }
  return outboundSentGeneration(v);
}
function outboundGenerationColumnSql(table = "outbound_messages") {
  if (!/^[a-z][a-z0-9_]*$/.test(table)) throw new Error("Invalid outbound table name");
  return `alter table ${table} add column if not exists generation_json jsonb`;
}

// src/casl.ts
var CA_PROVINCES = /* @__PURE__ */ new Set([
  "ab",
  "bc",
  "mb",
  "nb",
  "nl",
  "ns",
  "nt",
  "nu",
  "on",
  "pe",
  "qc",
  "sk",
  "yt",
  "alberta",
  "british columbia",
  "manitoba",
  "new brunswick",
  "newfoundland",
  "newfoundland and labrador",
  "nova scotia",
  "northwest territories",
  "nunavut",
  "ontario",
  "prince edward island",
  "quebec",
  "saskatchewan",
  "yukon"
]);
var CA_POSTAL = /\b[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z][ -]?\d[ABCEGHJ-NPRSTV-Z]\d\b/i;
function isCanadianProspect(input) {
  const email = String(input.email || "").trim().toLowerCase();
  if (email.endsWith(".ca")) return true;
  const country = String(input.country || input.fields?.country || "").trim().toLowerCase();
  if (country === "ca" || country === "canada" || country === "can") return true;
  const region = String(input.province || input.state || input.fields?.province || input.fields?.state || "").trim().toLowerCase();
  if (region && CA_PROVINCES.has(region)) return true;
  const postal = String(input.postalCode || input.fields?.postalCode || input.fields?.postal || "");
  if (CA_POSTAL.test(postal)) return true;
  return false;
}
function consentAllowsSend(input) {
  const basis = String(input.basis || "none").trim().toLowerCase();
  if (basis === "express" || basis === "implied_ebr") return { ok: true };
  if (basis === "implied_published") {
    const src = String(input.source || "").trim();
    if (!/^https?:\/\//i.test(src)) {
      return { ok: false, reason: "Canadian prospect needs a public source URL for implied consent." };
    }
    return { ok: true };
  }
  return { ok: false, reason: "Canadian prospect needs a valid CASL consent basis before send." };
}
function complianceFooterLines(input) {
  const lines = ["", "--", input.senderCompany.trim(), input.postalAddress.trim()];
  if (input.canadian) {
    const contact = String(input.contactLine || "").trim();
    if (contact) lines.push(contact);
  }
  lines.push(`Not a fit? Unsubscribe here: ${input.unsubscribeUrl}`);
  return lines;
}

// src/usage.ts
var OUTBOUND_DEFAULT_MONTHLY_CAPS = {
  fill: 500,
  places: 0
};
function outboundMonthKey(d = /* @__PURE__ */ new Date()) {
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}
function remainingOutboundUsage(limit, used) {
  return Math.max(0, limit - Math.max(0, used));
}
function placesEnrichmentEnabled() {
  return false;
}
function fillUsageLine(used, cap = OUTBOUND_DEFAULT_MONTHLY_CAPS.fill) {
  return `Fill ${Math.max(0, Math.floor(used))} of ${cap} this month`;
}
function placesUsageLine() {
  return "Places is off. Cap 0.";
}
function fillCapAllows(used, cap = OUTBOUND_DEFAULT_MONTHLY_CAPS.fill) {
  const n = Math.max(0, Math.floor(used));
  if (n >= cap) return { ok: false, message: `Fill cap reached. ${n} of ${cap} this month.` };
  return { ok: true };
}

// src/tracking-gate.ts
function sendingDomainOf(email) {
  const domain = String(email || "").split("@")[1]?.trim().toLowerCase().replace(/\.$/, "") || "";
  return domain;
}
function isDedicatedTrackingHost(host, sendingDomain) {
  const h = String(host || "").trim().toLowerCase().replace(/\.$/, "");
  const d = String(sendingDomain || "").trim().toLowerCase().replace(/\.$/, "");
  if (!h || !d || h === d) return false;
  if (h.includes("/") || h.includes(" ") || h.includes(":")) return false;
  return h.endsWith(`.${d}`);
}
function parseTrackingChecks(raw) {
  if (!raw || typeof raw !== "object") return {};
  const out = {};
  for (const [domain, value] of Object.entries(raw)) {
    if (!value || typeof value !== "object") continue;
    const row = value;
    const host = String(row.host || "").trim().toLowerCase();
    const record = row.record === "A" || row.record === "CNAME" ? row.record : null;
    if (!host || !record) continue;
    const key = domain.trim().toLowerCase();
    if (!key) continue;
    out[key] = {
      host,
      record,
      ok: row.ok === true,
      checkedAt: String(row.checkedAt || "")
    };
  }
  return out;
}
function trackingCheckFromLookup(input) {
  const host = String(input.host || "").trim().toLowerCase();
  const checkedAt = String(input.checkedAt || "");
  if (input.cnames.length > 0) return { host, record: "CNAME", ok: true, checkedAt };
  if (input.addresses.length > 0) return { host, record: "A", ok: true, checkedAt };
  return { host, record: "CNAME", ok: false, checkedAt };
}
function setTrackingHost(checks, sendingDomain, host) {
  const domain = sendingDomain.trim().toLowerCase();
  const nextHost = host.trim().toLowerCase();
  if (!domain) return { ok: false, message: "Enter a sending domain before saving a tracking host." };
  if (!isDedicatedTrackingHost(nextHost, domain)) {
    return {
      ok: false,
      message: `The tracking host for ${domain} must be a subdomain of that sending domain.`
    };
  }
  return {
    ok: true,
    checks: {
      ...checks,
      [domain]: { host: nextHost, record: "CNAME", ok: false, checkedAt: "" }
    }
  };
}
function gateOutboundLiveSend(input) {
  const domain = sendingDomainOf(input.sendingEmail);
  if (!domain) {
    return { ok: false, message: "Live send refused. The From address has no sending domain." };
  }
  const check = input.checks?.[domain];
  if (!check?.host) {
    return {
      ok: false,
      message: `Live send refused. ${domain} has no tracking host. Add one in Settings and record a passed CNAME or A check.`
    };
  }
  if (!isDedicatedTrackingHost(check.host, domain)) {
    return {
      ok: false,
      message: `Live send refused. The tracking host for ${domain} must be a subdomain of that sending domain.`
    };
  }
  const passed = check.ok === true && (check.record === "CNAME" || check.record === "A") && Boolean(check.checkedAt);
  if (!passed) {
    return {
      ok: false,
      message: `Live send refused. ${domain} needs a passed CNAME or A check on ${check.host} before a live send.`
    };
  }
  return { ok: true, host: check.host };
}

// src/gmail-sent.ts
function normalizeMessageId(id) {
  return String(id || "").trim().replace(/[<>\s]/g, "").toLowerCase();
}
var FIVE_MINUTES_MS = 5 * 60 * 1e3;
function matchesFocusSend(input) {
  const mid = normalizeMessageId(input.messageId);
  const email = String(input.toEmail || "").trim().toLowerCase();
  const at = input.sentAt ? new Date(input.sentAt).getTime() : NaN;
  return input.focusSends.some((send) => {
    const sendId = normalizeMessageId(send.messageId);
    if (mid && sendId && mid === sendId) return true;
    const sendEmail = String(send.toEmail || "").trim().toLowerCase();
    const sendAt = send.sentAt ? new Date(send.sentAt).getTime() : NaN;
    return Boolean(
      email && email === sendEmail && Number.isFinite(at) && Number.isFinite(sendAt) && Math.abs(at - sendAt) <= FIVE_MINUTES_MS
    );
  });
}
function planGmailSentSync(input) {
  const mid = normalizeMessageId(input.messageId);
  const ledger = new Set(input.ledgerMessageIds.map((id) => normalizeMessageId(id)).filter(Boolean));
  if (mid && ledger.has(mid)) return { record: false, tagReply: false, source: "manual_gmail" };
  const focus = matchesFocusSend({
    messageId: input.messageId,
    toEmail: input.toEmail,
    sentAt: input.sentAt,
    focusSends: input.focusSends || []
  });
  if (focus) {
    const sameId = (input.focusSends || []).some((send) => {
      const sendId = normalizeMessageId(send.messageId);
      return Boolean(mid && sendId && mid === sendId);
    });
    if (sameId) return { record: true, tagReply: false, source: "focus" };
    return { record: false, tagReply: false, source: "focus" };
  }
  const inbound = new Set(input.inboundMessageIdsFromLead.map((id) => normalizeMessageId(id)).filter(Boolean));
  const refs = [input.inReplyTo, ...input.references || []].map((id) => normalizeMessageId(id)).filter(Boolean);
  const tagReply = refs.some((id) => inbound.has(id));
  return { record: true, tagReply, source: "manual_gmail" };
}

// src/sent-desk.ts
var IDENT = /^[a-z_][a-z0-9_]*$/;
function ident(name) {
  if (!IDENT.test(name)) throw new Error("Bad table name");
  return name;
}
function messageStatus(messages, suppressions) {
  return `case
    when exists (
      select 1 from ${messages} i
      where i.workspace_id = m.workspace_id and i.direction = 'in' and i.classification = 'bounce'
        and lower(i.from_email) = lower(m.to_email) and i.created_at >= m.created_at
    ) or exists (
      select 1 from ${suppressions} s
      where s.workspace_id = m.workspace_id and lower(s.email) = lower(m.to_email)
        and s.reason in ('bounce', 'bounced')
    ) then 'bounced'
    when exists (
      select 1 from ${messages} i
      where i.workspace_id = m.workspace_id and i.direction = 'in' and i.classification = 'unsubscribe'
        and lower(i.from_email) = lower(m.to_email) and i.created_at >= m.created_at
    ) or exists (
      select 1 from ${suppressions} s
      where s.workspace_id = m.workspace_id and lower(s.email) = lower(m.to_email)
        and s.reason in ('unsubscribe', 'unsubscribed')
    ) then 'unsubscribed'
    when exists (
      select 1 from ${messages} i
      where i.workspace_id = m.workspace_id and i.direction = 'in'
        and lower(i.from_email) = lower(m.to_email) and i.created_at >= m.created_at
    ) or exists (
      select 1 from ${suppressions} s
      where s.workspace_id = m.workspace_id and lower(s.email) = lower(m.to_email)
        and s.reason = 'reply'
    ) then 'replied'
    else 'sent'
  end`;
}
function messageSource() {
  return `case
    when m.source = 'manual_gmail' then 'manual_gmail'
    when m.source = 'focus' then 'focus'
    when m.source = 'campaign' then 'campaign'
    when m.source = 'crm_drip' then 'crm_drip'
    when m.campaign_id is null then 'manual_gmail'
    when m.step_index is not null and m.step_index > 0 then 'campaign'
    when exists (
      select 1 from ${"ACTIVITIES"} a
      join ${"PROSPECTS"} p2 on p2.id = a.prospect_id
      where p2.workspace_id = m.workspace_id and lower(p2.email) = lower(m.to_email)
        and a.kind = 'email'
        and a.created_at between m.created_at - interval '2 minutes' and m.created_at + interval '2 minutes'
    ) then 'focus'
    else 'campaign'
  end`;
}
function outboundSentListSql(t) {
  const messages = ident(t.messages);
  const prospects = ident(t.prospects);
  const suppressions = ident(t.suppressions);
  const failures = ident(t.failures);
  const activities = ident(t.activities);
  const sourceExpr = messageSource().replaceAll("ACTIVITIES", activities).replaceAll("PROSPECTS", prospects);
  const statusExpr = messageStatus(messages, suppressions);
  const ledger = `
    select m.id,
           m.created_at as sent_at,
           m.to_email,
           coalesce(nullif(p.company, ''), nullif(trim(concat_ws(' ', p.first_name, p.last_name)), ''), '') as company,
           m.subject,
           ${sourceExpr} as source,
           coalesce(m.step_index, 0) as step_index,
           ${statusExpr} as status,
           '' as reason,
           p.id as prospect_id
      from ${messages} m
      left join lateral (
        select id, company, first_name, last_name
          from ${prospects}
         where workspace_id = m.workspace_id and lower(email) = lower(m.to_email)
         limit 1
      ) p on true
     where m.workspace_id = $1 and m.direction = 'out'`;
  const failed = `
    select f.id,
           f.created_at as sent_at,
           f.to_email,
           f.company,
           f.subject,
           f.source,
           coalesce(f.step_index, 0) as step_index,
           'failed' as status,
           f.reason,
           f.prospect_id
      from ${failures} f
     where f.workspace_id = $1`;
  let drip = "";
  if (t.dripEvents && t.dripOptins && t.dripSteps) {
    const events = ident(t.dripEvents);
    const optins = ident(t.dripOptins);
    const steps = ident(t.dripSteps);
    drip = `
    union all
    select 'drip:' || e.id::text as id,
           e.created_at as sent_at,
           o.email as to_email,
           coalesce(nullif(p.company, ''), nullif(o.first_name, ''), '') as company,
           coalesce(st.subject, '') as subject,
           'crm_drip' as source,
           e.step_index,
           case
             when exists (
               select 1 from ${events} b
                where b.subscriber_id = e.subscriber_id and b.campaign_id = e.campaign_id
                  and b.step_index = e.step_index and b.event_type in ('bounced', 'bounce')
             ) then 'bounced'
             when exists (
               select 1 from ${events} u
                where u.subscriber_id = e.subscriber_id and u.event_type in ('unsubscribed', 'unsubscribe')
             ) or o.status = 'unsubscribed' then 'unsubscribed'
             else 'sent'
           end as status,
           '' as reason,
           p.id as prospect_id
      from ${events} e
      join ${optins} o on o.id = e.subscriber_id
      left join ${steps} st on st.campaign_id = e.campaign_id and st.step_index = e.step_index
      left join lateral (
        select id, company from ${prospects}
         where lower(email) = lower(o.email)
         limit 1
      ) p on true
     where e.event_type = 'sent'`;
  }
  return `
    select id, sent_at, to_email, company, subject, source, step_index, status, reason, prospect_id
      from (
        ${ledger}
        union all
        ${failed}
        ${drip}
      ) sent
     where ($2::date is null or (sent_at at time zone 'America/New_York')::date = $2::date)
       and ($3::text = '' or source = $3)
       and ($4::text = '' or status = $4)
       and (
         $5::text = ''
         or position(lower($5) in lower(to_email)) > 0
         or position(lower($5) in lower(company)) > 0
       )
     order by sent_at desc
     limit $6`;
}
var SENT_BACKFILL_SINCE = "2026-11-01";

export {
  outboundSentGeneration,
  readOutboundSentGeneration,
  outboundGenerationColumnSql,
  isCanadianProspect,
  consentAllowsSend,
  complianceFooterLines,
  OUTBOUND_DEFAULT_MONTHLY_CAPS,
  outboundMonthKey,
  remainingOutboundUsage,
  placesEnrichmentEnabled,
  fillUsageLine,
  placesUsageLine,
  fillCapAllows,
  sendingDomainOf,
  isDedicatedTrackingHost,
  parseTrackingChecks,
  trackingCheckFromLookup,
  setTrackingHost,
  gateOutboundLiveSend,
  normalizeMessageId,
  matchesFocusSend,
  planGmailSentSync,
  outboundSentListSql,
  SENT_BACKFILL_SINCE
};
