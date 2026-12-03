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

// ../contracts/dist/chunk-N3ETBM74.js
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));

// ../contracts/dist/index.js
var PROGRAM_MODULE_CONTRACT_VERSION = "programs.v1";
var PROGRAM_MODULE_CAPABILITY = {
  catalog: "programs.catalog",
  rollingEnrollment: "programs.rolling_enrollment",
  expressCheckout: "programs.express_checkout",
  roster: "programs.roster"
};
var PROGRAM_MODULE_CONTRACTS = {
  "site.programs": {
    version: PROGRAM_MODULE_CONTRACT_VERSION,
    capabilities: [
      PROGRAM_MODULE_CAPABILITY.catalog,
      PROGRAM_MODULE_CAPABILITY.rollingEnrollment
    ]
  },
  "portal.programs": {
    version: PROGRAM_MODULE_CONTRACT_VERSION,
    capabilities: [PROGRAM_MODULE_CAPABILITY.expressCheckout]
  },
  "staff.programs": {
    version: PROGRAM_MODULE_CONTRACT_VERSION,
    capabilities: [PROGRAM_MODULE_CAPABILITY.roster]
  }
};
var MODULE_PRODUCTS = ["pavilion", "businessrocket", "auraflux", "rcg"];
var MODULE_GROUPS = [
  "website",
  "portal",
  "staff",
  "commerce",
  "comms",
  "finance",
  "connect",
  "platform"
];
var PRODUCT_MODULE_IDS = [
  "site.home",
  "site.marketing_pages",
  "site.programs",
  "site.events",
  "site.fundraising",
  "site.retail",
  "site.membership_public",
  "site.signups",
  "site.surveys",
  "site.donate",
  "site.p2p",
  "site.custom_pages",
  "site.blog",
  "portal.family",
  "portal.membership",
  "portal.messages",
  "portal.community",
  "portal.raise",
  "portal.store_card",
  "portal.programs",
  "staff.membership",
  "staff.members",
  "staff.messages",
  "staff.community",
  "staff.events",
  "staff.signups",
  "staff.programs",
  "staff.cms",
  "staff.pages",
  "staff.brand",
  "staff.blog",
  "staff.comms",
  "staff.newsletter",
  "staff.retail",
  "staff.discounts",
  "staff.pos",
  "staff.finance",
  "staff.budget",
  "staff.expenses",
  "staff.timesheets",
  "staff.tax",
  "staff.check_in",
  "staff.directory_print",
  "staff.sms",
  "staff.help",
  "connect.legacyCms",
  "connect.square",
  "connect.square_ach",
  "connect.plaid",
  "connect.gmail",
  "connect.twilio",
  "platform.trial",
  "platform.fleet",
  "rcg.pool",
  "rcg.email_outbound",
  "rcg.roles",
  "rcg.community",
  "rcg.social_extras",
  "br.scheduling",
  "br.invoices",
  "br.crm_pipeline",
  "br.client_portal",
  "af.overview",
  "af.customers",
  "af.users",
  "af.support",
  "af.sms",
  "af.phone",
  "af.chat",
  "af.crm",
  "af.permissions",
  "af.site",
  "af.content",
  "af.jobs",
  "af.review",
  "af.generate",
  "af.canva"
];
var ALL = ["pavilion", "businessrocket", "auraflux"];
var PAVILION = ["pavilion"];
var PAVILION_BR = ["pavilion", "businessrocket"];
var BR = ["businessrocket"];
var AF = ["auraflux"];
var RCG = ["rcg"];
var MODULE_DEFINITIONS = [
  ["site.home", "Public home", "website", PAVILION_BR, "Visitor home and primary landing"],
  ["site.marketing_pages", "Marketing pages", "website", PAVILION_BR, "About, team, contact, legal"],
  ["site.programs", "Programs catalog", "website", PAVILION, "Enrichment and class catalog", ["website", "staff"], void 0, PROGRAM_MODULE_CONTRACTS["site.programs"]],
  ["site.events", "Events", "website", PAVILION_BR, "Public events and staff Events", ["website", "staff"]],
  ["site.fundraising", "Fundraising page", "website", PAVILION, "Public fundraising goals and sponsorships", ["website", "staff"]],
  ["site.retail", "Online store", "commerce", PAVILION, "Catalog, cart, and checkout", ["website", "staff"], ["connect.square"]],
  ["site.membership_public", "Public plans / join", "website", PAVILION_BR, "Public plans and add-ons checkout entry"],
  ["site.signups", "Public sign-up sheets", "website", PAVILION_BR, "Participant sign-up pages", ["website"], ["staff.signups"]],
  ["site.surveys", "Public surveys", "website", PAVILION_BR, "Survey forms and results", ["website", "staff"]],
  ["site.donate", "Donate", "commerce", PAVILION, "Flexible donation checkout", ["website", "portal"], ["connect.square"]],
  ["site.p2p", "Peer-to-peer fundraising", "commerce", PAVILION, "Campaign and personal share pages", ["website", "portal", "staff"], ["site.donate"]],
  ["site.custom_pages", "Custom pages builder", "website", PAVILION_BR, "Section canvas custom pages", ["website", "staff"], ["staff.pages"]],
  ["site.blog", "Public blog", "website", PAVILION_BR, "Public blog index and posts", ["website", "staff"]],
  ["portal.family", "Member portal hub", "portal", PAVILION_BR, "Signed-in home for members"],
  ["portal.membership", "Portal plans & add-ons", "portal", PAVILION_BR, "Plans, add-ons, tiers, and renewals", ["portal", "staff"], ["portal.family"]],
  ["portal.messages", "Portal inbox", "portal", PAVILION_BR, "Member inbox messages", ["portal", "staff"], ["portal.family"]],
  ["portal.community", "Community feed", "portal", PAVILION_BR, "Group activity feed", ["portal", "staff"], ["portal.family"]],
  ["portal.raise", "Portal raise / share links", "portal", PAVILION, "Family peer-to-peer share links", ["portal"], ["site.p2p", "portal.family"]],
  ["portal.store_card", "Store card / prepaid", "portal", PAVILION, "Digital store card load and spend", ["portal"], ["connect.square", "portal.family"]],
  ["portal.programs", "Portal program enroll", "portal", PAVILION, "Enroll and schedule from family login", ["portal"], ["site.programs", "portal.family"], PROGRAM_MODULE_CONTRACTS["portal.programs"]],
  ["staff.membership", "Staff plans & add-ons", "staff", PAVILION_BR, "Manage plans, add-ons, and invites"],
  ["staff.members", "Staff members lookup", "staff", PAVILION_BR, "Account search and act-as"],
  ["staff.messages", "Staff messages", "staff", PAVILION_BR, "Send portal inbox notes"],
  ["staff.community", "Staff community moderate", "staff", PAVILION_BR, "Pin and hide community posts", ["staff"], ["portal.community"]],
  ["staff.events", "Staff events", "staff", PAVILION_BR, "Create and manage events"],
  ["staff.signups", "Staff sign-up sheets", "staff", PAVILION_BR, "Shift and slot sheets"],
  ["staff.programs", "Staff programs", "staff", PAVILION, "Class roster, attendance, and curriculum", ["staff"], void 0, PROGRAM_MODULE_CONTRACTS["staff.programs"]],
  ["staff.cms", "Staff CMS / site settings", "staff", PAVILION_BR, "Page copy, navigation, and site settings", ["staff", "website"]],
  ["staff.pages", "Staff page sections", "staff", PAVILION_BR, "Live section canvas and page list"],
  ["staff.brand", "Staff brand", "staff", ALL, "Logo, colors, and fonts"],
  ["staff.blog", "Staff blog editor", "staff", PAVILION_BR, "Create and publish public posts", ["staff", "website"], ["site.blog"]],
  ["staff.comms", "Staff comms calendar", "comms", PAVILION_BR, "Communications calendar and campaigns"],
  ["staff.newsletter", "Nurture sequences", "comms", PAVILION_BR, "Opt-in welcome and follow-up emails", ["staff"], ["connect.gmail"]],
  ["staff.retail", "Staff retail", "commerce", PAVILION, "Stock, pickups, and retail operations", ["staff"], ["site.retail"]],
  ["staff.discounts", "Discount codes", "commerce", PAVILION_BR, "Named percentage discount codes"],
  ["staff.pos", "In-person POS", "commerce", PAVILION_BR, "Terminal and in-person sales", ["staff"], ["connect.square"]],
  ["staff.finance", "Staff payments", "finance", PAVILION_BR, "Payment list and refunds"],
  ["staff.budget", "Budget", "finance", PAVILION_BR, "Budget lines and bank sync", ["staff"], ["connect.plaid"]],
  ["staff.expenses", "Expenses", "finance", PAVILION_BR, "Reimbursements and expense queue"],
  ["staff.timesheets", "Timesheets", "staff", PAVILION_BR, "Contractor and team hours"],
  ["staff.tax", "Tax form helpers", "finance", PAVILION_BR, "Contractor W-9 and filing worksheets"],
  ["staff.check_in", "Tablet check-in", "staff", PAVILION_BR, "Door or appointment check-in kiosk"],
  ["staff.directory_print", "Printable directory", "staff", PAVILION_BR, "Printable contact directory"],
  ["staff.sms", "Mass SMS", "comms", PAVILION_BR, "Mass text messaging", ["staff"], ["connect.twilio"]],
  ["staff.help", "Staff help", "staff", ALL, "In-app help and knowledge base"],
  ["connect.legacyCms", "legacy CMS connector", "connect", PAVILION, "legacy CMS and members connector"],
  ["connect.square", "Square payments", "connect", PAVILION_BR, "Card checkout and point of sale"],
  ["connect.square_ach", "Square ACH", "connect", PAVILION_BR, "Bank account payment option", ["connect"], ["connect.square"]],
  ["connect.plaid", "Plaid bank sync", "connect", PAVILION_BR, "Bank feed for books"],
  ["connect.gmail", "Gmail send", "connect", ALL, "Workspace Gmail outreach"],
  ["connect.twilio", "Twilio SMS", "connect", PAVILION_BR, "SMS carrier"],
  ["platform.trial", "Shared-stack trial tenancy", "platform", PAVILION, "Host-to-organization trial tenancy"],
  ["platform.fleet", "Platform fleet console", "platform", PAVILION, "Owner console for tenants and health"],
  ["br.scheduling", "Scheduling", "staff", BR, "Appointments and availability", ["website", "portal", "staff"]],
  ["br.invoices", "Invoices", "finance", BR, "Client invoices and pay links", ["portal", "staff"], ["connect.square"]],
  ["br.crm_pipeline", "CRM pipeline", "staff", BR, "Leads and deal stages"],
  ["br.client_portal", "Client portal (legacy light)", "portal", BR, "Legacy light portal for older clients"],
  ["af.overview", "Overview", "staff", AF, "Superadmin overview on app.auraflux.co"],
  ["af.customers", "Customers", "staff", AF, "Accounts in the superadmin. Not a paying-customer list"],
  ["af.users", "All users", "staff", AF, "Users in the superadmin. None are paying customers yet"],
  ["af.support", "Support inbox", "staff", AF, "Superadmin support inbox"],
  ["af.sms", "SMS inbox", "comms", AF, "Superadmin SMS inbox"],
  ["af.phone", "Phone", "comms", AF, "Superadmin phone"],
  ["af.chat", "Chat inbox", "comms", AF, "Superadmin chat inbox"],
  ["af.crm", "CRM", "staff", AF, "Superadmin CRM"],
  ["af.permissions", "Permissions", "staff", AF, "Superadmin permissions"],
  ["af.site", "Site editor", "staff", AF, "Company site editor. Not a customer website builder"],
  ["af.content", "App content", "staff", AF, "App content in the superadmin"],
  ["af.jobs", "All jobs", "staff", AF, "Operator job list"],
  ["af.review", "Review queue", "staff", AF, "Review queue"],
  ["af.generate", "Generate video", "staff", AF, "Video generation"],
  ["af.canva", "Canva images", "staff", AF, "Canva image generation"],
  // PLAT-577: RCG brand Staff desks (owners only). Modules live in @hskrg/rcg.
  ["rcg.pool", "Expert pool", "staff", RCG, "Referral expert pool, imports and verification", ["staff"]],
  ["rcg.email_outbound", "Referral email outbound", "comms", RCG, "Referral email drafts, warmup cap and sends", ["staff"], ["rcg.pool"]],
  ["rcg.roles", "Roles", "staff", RCG, "Open roles and who to refer for them", ["staff"]],
  ["rcg.community", "Community queue", "comms", RCG, "By-hand community posting queue (forums, groups)", ["staff"]],
  ["rcg.social_extras", "Social caps and kits", "staff", RCG, "Referral social caps and Fill kits", ["staff"]]
];
function defaultSurfaces(group) {
  if (group === "website") return ["website"];
  if (group === "portal") return ["portal"];
  if (group === "connect") return ["connect"];
  if (group === "platform") return ["platform"];
  return ["staff"];
}
var MODULE_CATALOG = MODULE_DEFINITIONS.map(
  ([id, label, group, products, summary, surfaces, requires, contract]) => __spreadValues(__spreadValues({
    id,
    label,
    group,
    products: [...products],
    summary,
    surfaces: surfaces ? [...surfaces] : defaultSurfaces(group)
  }, requires ? { requires: [...requires] } : {}), contract ? { contract } : {})
);
var MODULE_PRESET_PAVILION_DEMO = {
  id: "pavilion-demo",
  label: "Pavilion demo",
  product: "pavilion",
  modules: MODULE_CATALOG.filter(
    (module) => module.products.includes("pavilion") && module.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "The Pavilion demo. Not a trial, and not a separate customer set."
};
var CUSTOMER_EXCLUDED_MODULES = ["connect.legacyCms", "platform.fleet"];
var MODULE_PRESET_PAVILION_CUSTOMER = {
  id: "pavilion-customer",
  label: "Pavilion customer",
  product: "pavilion",
  modules: MODULE_PRESET_PAVILION_DEMO.modules.filter(
    (id) => !CUSTOMER_EXCLUDED_MODULES.includes(id)
  ),
  notes: "New Pavilion customer. Everything in the demo except legacy CMS and the owner fleet console."
};
var MODULE_PRESET_DEDICATED_SCHOOL = {
  id: "dedicated-school",
  label: "Dedicated school",
  product: "pavilion",
  modules: MODULE_CATALOG.filter(
    (module) => module.products.includes("pavilion") && module.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Dedicated hosting for one school customer."
};
var MODULE_PRESET_BR_STARTER = {
  id: "br-starter",
  label: "Business Rocket starter",
  product: "businessrocket",
  modules: MODULE_CATALOG.filter(
    (module) => module.products.includes("businessrocket") && module.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Starter features for a Business Rocket client. Not a trial."
};
var MODULE_PRESET_AF_STARTER = {
  id: "af-starter",
  label: "AuraFlux portal",
  product: "auraflux",
  modules: MODULE_CATALOG.filter(
    (module) => module.products.includes("auraflux") && module.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Video production in the member portal. Not a website builder. Not a trial."
};
var MODULE_PRESET_FLIPPA_LEAD_SITE = {
  id: "flippa-lead-site",
  label: "Flippa: Local Lead Site",
  product: "businessrocket",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.custom_pages",
    "site.blog",
    "site.surveys",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.blog",
    "staff.help",
    "staff.members",
    "connect.gmail"
  ],
  notes: "App A1. Visitor site only. No member portal, trades, or school modules. Live deploy on a fresh domain."
};
var MODULE_PRESET_FLIPPA_TRADES_OS = {
  id: "flippa-trades-os",
  label: "Flippa: Field Service OS",
  product: "businessrocket",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.custom_pages",
    "site.surveys",
    "br.client_portal",
    "br.scheduling",
    "br.invoices",
    "br.crm_pipeline",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.members",
    "staff.finance",
    "staff.sms",
    "staff.check_in",
    "staff.help",
    "connect.square",
    "connect.gmail",
    "connect.twilio"
  ],
  notes: "App A2 (first Flippa listing). Site + client portal + Staff trades. No school family portal, programs, or P2P."
};
var MODULE_PRESET_FLIPPA_MEMBERSHIP = {
  id: "flippa-membership",
  label: "Flippa: Membership Portal",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.membership_public",
    "site.custom_pages",
    "portal.family",
    "portal.membership",
    "portal.messages",
    "staff.membership",
    "staff.members",
    "staff.messages",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.help",
    "connect.square",
    "connect.gmail"
  ],
  notes: "App A3. Membership site + family portal + Staff members. Club / association OS."
};
var MODULE_PRESET_FLIPPA_PROGRAMS = {
  id: "flippa-programs",
  label: "Flippa: Programs & Enrichment",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.programs",
    "site.custom_pages",
    "portal.family",
    "portal.programs",
    "staff.programs",
    "staff.timesheets",
    "staff.members",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.help",
    "connect.square",
    "connect.gmail"
  ],
  notes: "App A4. Programs catalog + portal enroll + Staff programs / timesheets."
};
var MODULE_PRESET_FLIPPA_EVENTS_VOLUNTEER = {
  id: "flippa-events-volunteer",
  label: "Flippa: Events & Volunteer",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.events",
    "site.signups",
    "site.custom_pages",
    "staff.events",
    "staff.signups",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.help",
    "connect.gmail"
  ],
  notes: "App A5. Events, public sign-up sheets, and Staff ops. Booster / nonprofit event desk."
};
var MODULE_PRESET_FLIPPA_RETAIL = {
  id: "flippa-retail",
  label: "Marketplace: Retail / Store",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.retail",
    "site.custom_pages",
    "portal.family",
    "portal.store_card",
    "staff.retail",
    "staff.pos",
    "staff.discounts",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.help",
    "connect.square",
    "connect.gmail"
  ],
  notes: "App A6. Online store, POS, discounts, and portal store card."
};
var MODULE_PRESET_FLIPPA_FUNDRAISING = {
  id: "flippa-fundraising",
  label: "Flippa: Fundraising",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.fundraising",
    "site.donate",
    "site.p2p",
    "site.custom_pages",
    "portal.family",
    "portal.raise",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.finance",
    "staff.help",
    "connect.square",
    "connect.gmail"
  ],
  notes: "App A7. Fundraising page, donate, P2P, and portal raise links."
};
var MODULE_PRESET_FLIPPA_SCHOOL_FULL = {
  id: "flippa-school-full",
  label: "Flippa: School / PTO Full Stack",
  product: "pavilion",
  modules: [...MODULE_PRESET_PAVILION_CUSTOMER.modules],
  notes: "App A8. Full pavilion-customer three surfaces (no legacy CMS, no fleet). Highest Flippa ask."
};
var MODULE_PRESET_CEDAR_GROVE = {
  id: "cedar-grove",
  label: "Cedar Grove (community portal)",
  product: "pavilion",
  modules: [...MODULE_PRESET_FLIPPA_SCHOOL_FULL.modules],
  brandPackSlug: "cedar-grove",
  notes: "Clones the Cedar Grove baseline: pages, copy, role cards, and modules. Your organization name replaces Cedar Grove."
};
var MODULE_PRESET_FIELDLANE = {
  id: "fieldlane",
  label: "Fieldlane (field service)",
  product: "businessrocket",
  modules: [...MODULE_PRESET_FLIPPA_TRADES_OS.modules],
  brandPackSlug: "fieldlane",
  notes: "Clones the Fieldlane baseline: pages, copy, role cards, and modules. Your business name replaces Fieldlane."
};
var LISTING_BASELINE_PRESETS = [
  MODULE_PRESET_CEDAR_GROVE,
  MODULE_PRESET_FIELDLANE
];
var FLIPPA_MARKETPLACE_PRESETS = [
  MODULE_PRESET_FLIPPA_LEAD_SITE,
  MODULE_PRESET_FLIPPA_TRADES_OS,
  MODULE_PRESET_FLIPPA_MEMBERSHIP,
  MODULE_PRESET_FLIPPA_PROGRAMS,
  MODULE_PRESET_FLIPPA_EVENTS_VOLUNTEER,
  MODULE_PRESET_FLIPPA_RETAIL,
  MODULE_PRESET_FLIPPA_FUNDRAISING,
  MODULE_PRESET_FLIPPA_SCHOOL_FULL
];
var MODULE_PRESETS = [
  MODULE_PRESET_PAVILION_DEMO,
  MODULE_PRESET_PAVILION_CUSTOMER,
  MODULE_PRESET_DEDICATED_SCHOOL,
  MODULE_PRESET_BR_STARTER,
  MODULE_PRESET_AF_STARTER,
  ...FLIPPA_MARKETPLACE_PRESETS,
  ...LISTING_BASELINE_PRESETS
];
var CUSTOMER_MARKETING_ENTITLEMENTS = {
  pavilion: {
    deliveryModel: "website-suite",
    brandLite: "included",
    fullMarketing: "paid-add-on"
  },
  businessrocket: {
    deliveryModel: "website-suite",
    brandLite: "included",
    fullMarketing: "paid-add-on"
  },
  auraflux: {
    deliveryModel: "video-workspace",
    brandLite: "none",
    fullMarketing: "paid-add-on"
  },
  // PLAT-577: RCG is a brand with its own Staff and no customer builds.
  rcg: {
    deliveryModel: "none",
    brandLite: "none",
    fullMarketing: "paid-add-on"
  }
};
function customerBrandLiteIncluded(product, _fullMarketingAddOn) {
  return CUSTOMER_MARKETING_ENTITLEMENTS[product].brandLite === "included";
}
var productSet = new Set(MODULE_PRODUCTS);
var moduleSet = new Set(PRODUCT_MODULE_IDS);
var groupSet = new Set(MODULE_GROUPS);
var STORE_KEY = /* @__PURE__ */ Symbol.for("@hskrg/contracts/client-orgs");
function store() {
  const g = globalThis;
  let s = g[STORE_KEY];
  if (!s) {
    s = { config: { orgs: [], reservedDomainRoots: [] }, listeners: /* @__PURE__ */ new Set() };
    g[STORE_KEY] = s;
  }
  return s;
}
function cleanId(value) {
  return String(value || "").replace(/^www\./i, "").trim().toLowerCase();
}
function cleanProfile(p) {
  return __spreadProps(__spreadValues({}, p), {
    id: cleanId(p.id),
    aliases: (p.aliases || []).map(cleanId).filter(Boolean),
    aliasFragments: (p.aliasFragments || []).map(cleanId).filter(Boolean),
    bufferWorkspaces: (p.bufferWorkspaces || []).map(cleanId).filter(Boolean)
  });
}
function configuredClientOrgs() {
  return store().config.orgs;
}
function onClientOrgsChange(listener) {
  store().listeners.add(listener);
}
function resolveClientOrgs(clients) {
  return clients ? clients.map(cleanProfile) : configuredClientOrgs();
}
var GSC_STALE_DAYS = 4;
var GA4_STALE_DAYS = 2;
var ADS_STALE_DAYS = 2;
function def(label, unit, direction, desk, source, staleDays, window) {
  return { label, unit, direction, desk, source, staleDays, window };
}
var KPI_METRICS = {
  "seo.health_open": def("Open SEO health issues", "count", "down", "seo", "internal", null, "snapshot"),
  "seo.money_urls_indexed_pct": def("Money URLs indexed", "pct", "up", "seo", "gsc", GSC_STALE_DAYS, "snapshot"),
  "seo.organic_clicks": def("Organic clicks", "count", "up", "seo", "gsc", GSC_STALE_DAYS, "week7"),
  "seo.organic_impressions": def("Organic impressions", "count", "up", "seo", "gsc", GSC_STALE_DAYS, "week7"),
  "seo.organic_sessions": def("Organic sessions", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "seo.posts_published": def("Blog posts published", "count", "up", "seo", "internal", null, "day"),
  "seo.referring_domains": def("Referring domains", "count", "up", "seo", "internal", null, "snapshot"),
  "seo.top10_keywords": def("Top 10 keywords", "count", "up", "seo", "internal", null, "snapshot"),
  "seo.keyword_briefs": def("Keyword briefs", "count", "up", "seo", "internal", null, "day"),
  "seo.fixes_applied": def("SEO fixes applied", "count", "up", "seo", "internal", null, "day"),
  "seo.backlink_wins": def("Backlink wins", "count", "up", "seo", "internal", null, "day"),
  "social.posts_published": def("Social posts published", "count", "up", "social", "internal", null, "day"),
  "ads.leads": def("Ads leads", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "outbound.replies": def("Outbound replies", "count", "up", "outbound", "outbound", null, "day"),
  "outbound.emails_sent": def("Outbound emails sent", "count", "up", "outbound", "outbound", null, "day"),
  "outbound.calls_made": def("Outbound calls made", "count", "up", "outbound", "outbound", null, "day")
};
var EXTRA_METRICS = {
  "funnel.opt_ins": def("Opt-ins", "count", "up", "funnel", "crm", null, "day"),
  "funnel.opt_ins_week7": def("Opt-ins (7d)", "count", "up", "funnel", "crm", null, "week7"),
  "sales.orders": def("Paid orders", "count", "up", "sales", "crm", null, "day"),
  // PLAT-624: GA4 sessions by channel (AI assistants is its own channel) and AI assistant referrals.
  "seo.sessions": def("Site sessions (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "seo.key_events": def("Key events (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "seo.ai_sessions": def("AI assistant sessions (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "seo.ai_key_events": def("AI assistant key events (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "blog.pageviews_day": def("Blog pageviews", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.pageviews_week7": def("Blog pageviews (7d)", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "week7"),
  "blog.users_day": def("Blog users", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.users_week7": def("Blog users (7d)", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "week7"),
  "blog.avg_engagement_sec": def("Blog avg engagement", "seconds", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.engagement_rate": def("Blog engagement rate", "ratio", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.scroll90_pct": def("Blog 90% scroll", "pct", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.cta_clicks": def("Blog CTA clicks", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.conversions": def("Blog conversions", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.gsc_clicks": def("Blog search clicks", "count", "up", "blog", "gsc", GSC_STALE_DAYS, "week7"),
  "blog.gsc_impressions": def("Blog search impressions", "count", "up", "blog", "gsc", GSC_STALE_DAYS, "week7"),
  "blog.gsc_avg_position": def("Blog avg search position", "position", "down", "blog", "gsc", GSC_STALE_DAYS, "week7"),
  "blog.posts_published_day": def("Blog posts published (day)", "count", "up", "blog", "internal", null, "day"),
  "outbound.target_per_weekday": def("Outbound weekday target", "count", "neutral", "outbound", "outbound", null, "day"),
  "outbound.sent_day": def("Outbound sequence sends", "count", "up", "outbound", "outbound", null, "day"),
  "outbound.sent_week7": def("Outbound sequence sends (7d)", "count", "up", "outbound", "outbound", null, "week7"),
  "ads.spend": def("Ads spend", "usd", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.clicks": def("Ads clicks", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.conversions": def("Ads conversions", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.impressions": def("Ads impressions", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.daily_budget": def("Ads daily budget", "usd", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.pacing_pct": def("Ads budget pacing", "pct", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.ctr": def("Ads CTR", "ratio", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.cpc": def("Ads CPC", "usd", "down", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.cpm": def("Ads CPM", "usd", "down", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.conversion_rate": def("Ads conversion rate", "ratio", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.cpa": def("Ads CPA", "usd", "down", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.conversion_value": def("Ads conversion value", "usd", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.roas": def("Ads ROAS", "ratio", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.frequency": def("Ads frequency", "ratio", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.reach": def("Ads reach", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.spend_week7": def("Ads spend (7d)", "usd", "neutral", "ads", "ads", ADS_STALE_DAYS, "week7"),
  "ads.clicks_week7": def("Ads clicks (7d)", "count", "up", "ads", "ads", ADS_STALE_DAYS, "week7"),
  "ads.conversions_week7": def("Ads conversions (7d)", "count", "up", "ads", "ads", ADS_STALE_DAYS, "week7"),
  "ads.meta_spend_week7": def("Meta Ads spend (7d)", "usd", "neutral", "ads", "meta", ADS_STALE_DAYS, "week7"),
  "ads.meta_clicks_week7": def("Meta Ads clicks (7d)", "count", "up", "ads", "meta", ADS_STALE_DAYS, "week7"),
  "ads.meta_leads_week7": def("Meta Ads leads (7d)", "count", "up", "ads", "meta", ADS_STALE_DAYS, "week7"),
  "nurture.sends_day": def("Nurture sends", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.delivery_rate": def("Nurture delivery rate", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.hard_bounces": def("Nurture hard bounces", "count", "down", "nurture", "nurture", null, "day"),
  "nurture.soft_bounces": def("Nurture soft bounces", "count", "down", "nurture", "nurture", null, "day"),
  "nurture.unique_opens": def("Nurture unique opens", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.open_rate": def("Nurture open rate", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.unique_clicks": def("Nurture unique clicks", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.ctr": def("Nurture CTR", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.ctor": def("Nurture CTOR", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.conversions": def("Nurture conversions", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.conversion_rate": def("Nurture conversion rate", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.attributed_revenue": def("Nurture attributed revenue", "usd", "up", "nurture", "nurture", null, "day"),
  "nurture.revenue_per_recipient": def("Nurture revenue per recipient", "usd", "up", "nurture", "nurture", null, "day"),
  "nurture.median_optin_to_conversion_hours": def("Median opt-in to conversion", "hours", "down", "nurture", "nurture", null, "day"),
  "nurture.unsubscribe_rate": def("Nurture unsubscribe rate", "ratio", "down", "nurture", "nurture", null, "day"),
  "nurture.spam_complaint_rate": def("Nurture spam complaint rate", "ratio", "down", "nurture", "nurture", null, "day"),
  "nurture.sends_week7": def("Nurture sends (7d)", "count", "up", "nurture", "nurture", null, "week7"),
  "nurture.opens_week7": def("Nurture opens (7d)", "count", "up", "nurture", "nurture", null, "week7"),
  "nurture.clicks_week7": def("Nurture clicks (7d)", "count", "up", "nurture", "nurture", null, "week7"),
  "meta.page_views_week7": def("Facebook page views (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.page_unique_week7": def("Facebook unique viewers (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.page_engagements_week7": def("Facebook engagements (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.page_views_prior": def("Facebook page views (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
  "meta.page_unique_prior": def("Facebook unique viewers (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
  "meta.page_engagements_prior": def("Facebook engagements (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
  "meta.ig_reach_week7": def("Instagram reach (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.ig_reach_prior": def("Instagram reach (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
  "meta.ig_media": def("Instagram media posted", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.ig_engagement": def("Instagram engagement", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "social_desk.scheduled": def("Social scheduled", "count", "neutral", "social", "internal", null, "snapshot"),
  "social_desk.drafts": def("Social drafts", "count", "neutral", "social", "internal", null, "snapshot"),
  "social_desk.published_day": def("Social published (day)", "count", "up", "social", "internal", null, "day"),
  "social_desk.next7": def("Social queued next 7d", "count", "up", "social", "internal", null, "snapshot"),
  "social_desk.open_slots": def("Social open slots", "count", "down", "social", "internal", null, "snapshot"),
  "social_desk.awaiting_ok": def("Social awaiting approval", "count", "down", "social", "internal", null, "snapshot"),
  "social_desk.failed": def("Social failed posts", "count", "down", "social", "internal", null, "snapshot"),
  // PLAT-570 (PLAT-468 S13): YouTube and CRM leads, brand-level first.
  // Views and watch time are what the brand's slice already reads for its YouTube row (the digest's
  // social block); subscribers is the channel's lifetime count (YouTube Data API channels.list,
  // youtube.readonly) when a slice reports it. Watch time is not in the Data API: it is reported
  // only where the brand's existing YouTube pull already has it.
  "youtube.views_day": def("YouTube views", "count", "up", "social", "youtube", null, "day"),
  "youtube.watch_minutes_day": def("YouTube watch minutes", "count", "up", "social", "youtube", null, "day"),
  "youtube.views_week7": def("YouTube views (7d)", "count", "up", "social", "youtube", null, "week7"),
  "youtube.subscribers": def("YouTube subscribers", "count", "up", "social", "youtube", null, "snapshot"),
  // PLAT-570 (S13 part 2): the rest of the same YouTube row (BR's existing YouTube Analytics pull
  // already reads likes, comments and shares for the day and the 7 days). No new API call.
  "youtube.likes_day": def("YouTube likes", "count", "up", "social", "youtube", null, "day"),
  "youtube.comments_day": def("YouTube comments", "count", "up", "social", "youtube", null, "day"),
  "youtube.shares_day": def("YouTube shares", "count", "up", "social", "youtube", null, "day"),
  "youtube.watch_minutes_week7": def("YouTube watch minutes (7d)", "count", "up", "social", "youtube", null, "week7"),
  // New lead records in the brand's own CRM store that day (not opt-ins, not ad leads).
  "crm.leads_day": def("CRM leads", "count", "up", "funnel", "crm", null, "day")
};
var METRICS = __spreadValues(__spreadValues({}, KPI_METRICS), EXTRA_METRICS);
var METRIC_IDS = Object.keys(METRICS);
var BANNED_MARKETING_PHRASES = [
  "Delve",
  "Game-changer",
  "Unleash",
  "In today's fast-paced world",
  "Unlock your potential"
];
var HOUSE_STYLE_SYSTEM_LINES = [
  "Write like a sharp founder emailing a peer. Direct, conversational, specific. Not a corporate marketing department.",
  "Never use em dashes or en dashes.",
  "Never invent statistics, prices, case studies, awards, client names, guarantees, dates, quotes, or offers that are not in the brand facts or kit you were given.",
  `Banned words and phrases: ${BANNED_MARKETING_PHRASES.join(", ")}, and passive academic filler.`,
  "No keyword stuffing. Prefer semantic variety after the required search-phrase placements (when a search phrase applies)."
];
var BANNED_RE = new RegExp(
  `\\b(${BANNED_MARKETING_PHRASES.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`,
  "gi"
);
function cleanMarketingCopy(text3, max = 8e3) {
  return String(text3 || "").replace(/[\u2013\u2014]/g, "-").replace(/\s*[\u2013\u2014]\s*/g, ", ").replace(BANNED_RE, "").replace(/\bIn today's fast-paced world[,.]?\s*/gi, "").replace(/[ \t]{2,}/g, " ").trim().slice(0, max);
}
var MARKETING_BRAND_ORG_IDS = ["pavilion", "businessrocket", "auraflux", "rcg"];
var MARKETING_BRAND_LABELS = {
  pavilion: "Pavilion",
  businessrocket: "Business Rocket",
  auraflux: "AuraFlux",
  rcg: "RCG"
};
function scorecardClients(clients) {
  return resolveClientOrgs(clients).filter((p) => p.scorecard !== false);
}
function marketingOrgIds(clients) {
  const ids = [...MARKETING_BRAND_ORG_IDS];
  for (const p of scorecardClients(clients)) if (!ids.includes(p.id)) ids.push(p.id);
  return ids;
}
function marketingOrgLabel(orgId, clients) {
  var _a;
  const brand = MARKETING_BRAND_LABELS[orgId];
  if (brand) return brand;
  return ((_a = resolveClientOrgs(clients).find((p) => p.id === orgId)) == null ? void 0 : _a.label) || orgId;
}
var MARKETING_ORG_IDS = marketingOrgIds();
var MARKETING_ORG_LABELS = __spreadValues({}, MARKETING_BRAND_LABELS);
function syncMarketingOrgs() {
  const ids = MARKETING_ORG_IDS;
  ids.splice(0, ids.length, ...marketingOrgIds());
  for (const key of Object.keys(MARKETING_ORG_LABELS)) delete MARKETING_ORG_LABELS[key];
  for (const id of ids) MARKETING_ORG_LABELS[id] = marketingOrgLabel(id);
}
syncMarketingOrgs();
onClientOrgsChange(syncMarketingOrgs);
var FULL_MARKETING_SURFACES = /* @__PURE__ */ new Set([
  "social",
  "outbound",
  "ads",
  "seo-blog"
]);
function assertMarketingWriteAllowed(input) {
  if (!input.isCustomerOrg) return { ok: true };
  const product = input.product;
  const entitlement = CUSTOMER_MARKETING_ENTITLEMENTS[product];
  if (entitlement.brandLite === "none") {
    return {
      ok: false,
      error: "AuraFlux customers do not get Brand Lite or site marketing writers. Use the video product modules only."
    };
  }
  if (!customerBrandLiteIncluded(product, Boolean(input.fullMarketingAddOn))) {
    return { ok: false, error: "Brand Lite is not entitled for this customer." };
  }
  if (input.surface === "brand-kit" || input.surface === "blog" || input.surface === "drip") {
    if (input.brandLiteApprovedKit === false) {
      return {
        ok: false,
        error: "Approve a Brand Lite kit for this customer before generating marketing copy."
      };
    }
    return { ok: true };
  }
  if (FULL_MARKETING_SURFACES.has(input.surface) && !input.fullMarketingAddOn) {
    return {
      ok: false,
      error: "Full marketing add-on is required for this customer desk."
    };
  }
  if (input.brandLiteApprovedKit === false) {
    return {
      ok: false,
      error: "Approve a Brand Lite kit for this customer before generating marketing copy."
    };
  }
  return { ok: true };
}
var ORDER_PRODUCTS = ["pavilion", "businessrocket"];
var labelPattern = new RegExp("^(?!-)[a-z0-9-]{1,63}(?<!-)$");
var ORDER_BILLING_EVENTS = [
  "payment_failed",
  "payment_recovered",
  "cancelled",
  "reactivated"
];
var productSet2 = new Set(ORDER_PRODUCTS);
var eventSet = new Set(ORDER_BILLING_EVENTS);
var OUTBOUND_RAMP = { startPerDay: 5, stepPerDay: 3, maxPerMailbox: 50 };
var OUTBOUND_BRAND_DOMAINS = ["onpavilion.com", "businessrocket.ai", "auraflux.co", "hskrg.com"];
var OUTBOUND_BRAND_DAILY_CAP = 50;
function emailDomain(email) {
  var _a;
  return ((_a = email.split("@")[1]) != null ? _a : "").trim().toLowerCase();
}
function isBrandDomainEmail(email) {
  return OUTBOUND_BRAND_DOMAINS.includes(emailDomain(email));
}
function mailboxCapLimit(email) {
  return isBrandDomainEmail(email) ? OUTBOUND_BRAND_DAILY_CAP : OUTBOUND_RAMP.maxPerMailbox;
}
var DEFAULT_SEND_WINDOW = {
  timezone: "America/New_York",
  startHour: 9,
  endHour: 17,
  days: [1, 2, 3, 4, 5]
};
function buildReachRegion(input) {
  const crawlOk = Math.max(0, input.crawlOk | 0);
  const deducedActive = Math.max(0, input.deducedActive | 0);
  const pendingEmailResolve = Math.max(0, input.pendingEmailResolve | 0);
  return {
    region: input.region,
    crawlOk,
    deducedActive,
    pendingEmailResolve,
    metroTotal: crawlOk + deducedActive + pendingEmailResolve
  };
}
function stripQuoted(text3) {
  const lines = text3.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  for (const line of lines) {
    if (/^On .+wrote:\s*$/i.test(line.trim()) || /^-{2,}\s*Original Message/i.test(line.trim())) break;
    if (/^From:\s/i.test(line.trim()) && out.length > 0) break;
    if (line.trim().startsWith(">")) continue;
    out.push(line);
  }
  return out.join("\n").trim();
}
var RULES = [
  ["unsubscribe", /\b(unsubscribe|remove me|take me off|stop emailing|stop contacting|opt[ -]?out|do not (email|contact))\b/i],
  ["not_interested", /\b(not interested|no thanks|no thank you|not a fit|we('re| are) all set|not for us|please don'?t)\b/i],
  ["not_now", /\b(not right now|maybe later|next (quarter|year|month)|reach (back )?out in|circle back|check back|bad time)\b/i],
  ["interested", /\b(interested|let'?s (talk|chat|connect)|book|schedule|call me|a call|demo|send (me )?(more|info|details)|sounds good|pricing|how much|tell me more|yes)\b/i]
];
var BOUNCE_FROM = /mailer-daemon|postmaster|mail-daemon|mail delivery subsystem|noreply-dmarc|bounce[@.]/i;
var BOUNCE_SUBJECT = /undeliverable|delivery status notification|delivery has failed|mail delivery (failed|subsystem)|returned mail|address not found|user unknown|mailbox (not found|unavailable)|no such user|dns error|domain.*couldn'?t be found|failure notice|non[- ]delivery/i;
var BOUNCE_BODY = /\b(address not found|user unknown|mailbox (does )?not exist|no such user|recipient rejected|550\s*5\.\d\.\d|5\.1\.1|5\.1\.2|5\.4\.4|dns type ['"]?mx['"]?|had no relevant answers|domain .* couldn'?t be found|unable to receive mail)\b/i;
function isBounceNotice(input) {
  const from = String(input.from || "").toLowerCase();
  const subject = String(input.subject || "").toLowerCase();
  const text3 = String(input.text || "");
  if (BOUNCE_FROM.test(from) || BOUNCE_SUBJECT.test(subject)) return true;
  if (BOUNCE_BODY.test(text3) && (BOUNCE_SUBJECT.test(subject) || BOUNCE_FROM.test(from) || /delivery status|undeliver/i.test(subject))) {
    return true;
  }
  if (/550\s*5\.[0-9]\.[0-9]/.test(text3) && /address|recipient|mailbox|user|domain/i.test(text3)) return true;
  return false;
}
function headerValue(headers, name) {
  if (!headers) return "";
  const want = name.toLowerCase();
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() === want && value) return String(value).trim();
  }
  return "";
}
function dsnField(blob, name) {
  var _a;
  const match = blob.match(new RegExp(`(?:^|\\n)\\s*${name}\\s*:\\s*(.+)`, "i"));
  return ((_a = match == null ? void 0 : match[1]) != null ? _a : "").replace(/\s+/g, " ").trim();
}
function brandDomain(email) {
  var _a;
  const host = ((_a = email.split("@")[1]) != null ? _a : "").toLowerCase();
  return /^(auraflux\.co|onpavilion\.com|businessrocket\.ai|hskrg\.com)$/i.test(host);
}
function inboundBodyText(input) {
  var _a, _b;
  const plain = String((_a = input.text) != null ? _a : "").trim();
  const html = String((_b = input.html) != null ? _b : "");
  if (!html.trim()) return plain;
  const stripped = html.replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<br\s*\/?>/gi, "\n").replace(/<\/p>/gi, "\n").replace(/<[^>]+>/g, " ").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n))).replace(/\s+/g, " ").trim();
  if (!stripped) return plain;
  if (!plain) return stripped;
  if (extractSuggestedEmail(stripped) && !extractSuggestedEmail(plain)) return stripped;
  return stripped.length > plain.length ? stripped : plain;
}
function isAddressChangePhrase(text3) {
  return /\b(migrating our emails?|new email is|now reachable at|has moved to|please use|update your contacts|no longer (using|monitor)|please contact)\b/i.test(
    text3
  );
}
var EMAIL_TOKEN = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi;
var BOARDISH_LOCAL = /^(board|info|office|pta|pto|contact|hello|admin)$/i;
var ROLE_LOCAL = /^(president|chair|treasurer|secretary|vp|vicepresident|vice-president)$/i;
var GOES_TO_ALL = /\bgoes to all\b/i;
function normalizeSuggestedEmail(raw) {
  let s = String(raw || "").trim();
  if (!s) return "";
  try {
    s = decodeURIComponent(s.replace(/\+/g, "%20"));
  } catch (e) {
  }
  s = s.trim().replace(/^mailto:/i, "").split("?")[0].trim();
  s = s.replace(/^[^a-zA-Z0-9]+/, "").replace(/[^a-zA-Z0-9._+-]+$/g, "");
  return s.trim().toLowerCase();
}
function isUsableSuggestedEmail(email, skip) {
  const addr = normalizeSuggestedEmail(email);
  if (!addr.includes("@") || skip.has(addr)) return false;
  if (brandDomain(addr) || BOUNCE_FROM.test(addr)) return false;
  if (/@(?:www\.)/i.test(addr)) return false;
  if (/%[0-9a-f]{2}/i.test(addr) || /\s/.test(addr)) return false;
  return true;
}
function extractSuggestedEmails(text3, avoid = []) {
  var _a;
  const skip = new Set(
    avoid.map((item) => normalizeSuggestedEmail(item)).filter(Boolean)
  );
  const found = [];
  const seen = /* @__PURE__ */ new Set();
  for (const match of text3.matchAll(EMAIL_TOKEN)) {
    const addr = normalizeSuggestedEmail((_a = match[0]) != null ? _a : "");
    if (!isUsableSuggestedEmail(addr, skip) || seen.has(addr)) continue;
    seen.add(addr);
    found.push(addr);
  }
  return found;
}
function rankSuggestedEmails(text3, avoid = []) {
  var _a, _b, _c;
  const skip = new Set(
    avoid.map((item) => normalizeSuggestedEmail(item)).filter(Boolean)
  );
  const directed = [
    /update your contacts to\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i,
    /please contact\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i,
    /contact\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})\s+instead/i,
    /(?:please use|reach (?:us|me) at|write to)\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i,
    /migrating our emails? to\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i,
    /new email is\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i,
    /now reachable at\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i,
    /has moved to\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i,
    /please use\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i
  ];
  const directedHits = [];
  for (const pattern of directed) {
    const found = normalizeSuggestedEmail(((_a = text3.match(pattern)) == null ? void 0 : _a[1]) || "");
    if (found && isUsableSuggestedEmail(found, skip) && !directedHits.includes(found)) {
      directedHits.push(found);
    }
  }
  const all = extractSuggestedEmails(text3, avoid);
  const candidates = [.../* @__PURE__ */ new Set([...directedHits, ...all])];
  if (!candidates.length) return { suggestedEmail: "", alternatives: [] };
  const scored = candidates.map((addr, index) => {
    var _a2, _b2;
    const local = (_a2 = addr.split("@")[0]) != null ? _a2 : "";
    const domain = (_b2 = addr.split("@")[1]) != null ? _b2 : "";
    const nearGoesToAll = (() => {
      const idx = text3.toLowerCase().indexOf(addr);
      if (idx < 0) return false;
      const window = text3.slice(Math.max(0, idx - 80), idx + addr.length + 80);
      return GOES_TO_ALL.test(window);
    })();
    const boardish = BOARDISH_LOCAL.test(local) ? 1 : 0;
    const role = ROLE_LOCAL.test(local) ? 1 : 0;
    const oldDomains = [...skip].map((e) => {
      var _a3;
      return (_a3 = e.split("@")[1]) != null ? _a3 : "";
    }).filter(Boolean);
    const newDomain = domain && !oldDomains.includes(domain) ? 1 : 0;
    let score = 0;
    if (boardish && newDomain) score += 300;
    else if (boardish) score += 200;
    if (nearGoesToAll && boardish) score += 50;
    if (role) score += 100;
    if (directedHits.includes(addr)) score += 25;
    score += Math.max(0, 20 - index);
    return { addr, score };
  });
  scored.sort((a, b) => b.score - a.score);
  const suggestedEmail = (_c = (_b = scored[0]) == null ? void 0 : _b.addr) != null ? _c : "";
  const alternatives = scored.map((s) => s.addr).filter((addr) => addr !== suggestedEmail);
  return { suggestedEmail, alternatives };
}
function extractSuggestedEmail(text3, avoid = []) {
  return rankSuggestedEmails(text3, avoid).suggestedEmail;
}
function extractOooUntil(text3) {
  var _a;
  const match = text3.match(
    /\b(?:until|back on|return(?:ing)? on|returning)\s+([A-Za-z]{3,9}\.?\s+\d{1,2}(?:,\s*\d{4})?|\d{4}-\d{2}-\d{2})/i
  );
  return ((_a = match == null ? void 0 : match[1]) != null ? _a : "").replace(/\s+/g, " ").trim();
}
function mailboxGone(diagnostic) {
  return /no mail-enabled subscriptions|mailbox (is )?unavailable|user unknown|does not exist|no such user|address not found|tenant (has no|does not have)/i.test(
    diagnostic
  );
}
function inspectInboundMail(input) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
  const from = String((_a = input.from) != null ? _a : "").trim();
  const subject = String((_b = input.subject) != null ? _b : "").trim();
  const text3 = String((_c = input.text) != null ? _c : "").trim();
  const blob = `${subject}
${text3}`;
  const headers = (_d = input.headers) != null ? _d : {};
  const contentType = `${(_e = input.contentType) != null ? _e : ""} ${headerValue(headers, "content-type")}`.toLowerCase();
  const autoSubmitted = headerValue(headers, "auto-submitted").toLowerCase();
  const precedence = headerValue(headers, "precedence").toLowerCase();
  const hasAutoHeader = autoSubmitted !== "" && autoSubmitted !== "no" || headerValue(headers, "x-autoreply") !== "" || headerValue(headers, "x-autorespond") !== "" || headerValue(headers, "x-auto-response-suppress") !== "" || /^(auto_reply|bulk|junk)$/.test(precedence);
  const autoSubject = /^(automatic reply|auto:|out of office|autoreply|please update your contacts)\b/i.test(subject);
  const autoBody = /\b(no longer (using|monitor\w*) this email|no-longer-monitored|has left|out of (the )?office|automatic reply|auto-?reply|migrating our emails?|new email is|now reachable at|has moved to|please use)\b/i.test(
    text3
  );
  const fromDaemon = BOUNCE_FROM.test(from);
  const action = dsnField(blob, "Action").toLowerCase();
  const statusLine = dsnField(blob, "Status");
  const statusCode = (_i = (_h = (_f = statusLine.match(/\b([45]\.\d{1,3}\.\d{1,3})\b/)) == null ? void 0 : _f[1]) != null ? _h : (_g = blob.match(/\b([45]\.\d{1,3}\.\d{1,3})\b/)) == null ? void 0 : _g[1]) != null ? _i : "";
  const diagnostic = dsnField(blob, "Diagnostic-Code") || dsnField(blob, "Diagnostic");
  const finalRaw = dsnField(blob, "Final-Recipient") || dsnField(blob, "Original-Recipient");
  const finalRecipient = ((_j = finalRaw.split(";").pop()) != null ? _j : finalRaw).replace(/[<>]/g, "").trim().toLowerCase();
  const isDsn = fromDaemon || contentType.includes("multipart/report") || contentType.includes("delivery-status") || Boolean(action || statusCode || diagnostic) && (fromDaemon || BOUNCE_SUBJECT.test(subject));
  const gone = mailboxGone(`${diagnostic}
${text3}
${subject}`);
  const hard = action.startsWith("fail") || statusCode.startsWith("5.") || gone || /\bfailure\b/i.test(subject) && isDsn;
  const soft = !hard && (action.startsWith("delay") || statusCode.startsWith("4."));
  const pauseImmediately = hard || soft && gone;
  const pick2 = rankSuggestedEmails(blob, [finalRecipient, from]);
  const suggestedEmail = pick2.suggestedEmail;
  const suggestedAlternatives = pick2.alternatives;
  const oooUntil = extractOooUntil(blob);
  const reasonLine = isDsn ? (diagnostic || text3.split("\n").map((line) => line.trim()).find(Boolean) || subject).slice(0, 4e3) : (text3.replace(/\s+/g, " ").trim() || subject).slice(0, 4e3);
  const base = {
    finalRecipient,
    action,
    status: statusCode || statusLine,
    diagnostic,
    reasonLine,
    suggestedEmail,
    suggestedAlternatives,
    oooUntil,
    pauseImmediately
  };
  if (isDsn && (hard || isBounceNotice({ from, subject, text: text3 }))) {
    return __spreadProps(__spreadValues({}, base), {
      kind: "bounce",
      replyClass: "bounce",
      countsAsReply: false,
      suppress: true,
      pauseImmediately: true,
      reviewType: "Bounced"
    });
  }
  if (isDsn && soft) {
    return __spreadProps(__spreadValues({}, base), {
      kind: "deferred",
      replyClass: "out_of_office",
      countsAsReply: false,
      suppress: false,
      reviewType: "Deferred"
    });
  }
  if (hasAutoHeader || autoSubject || autoBody) {
    const addressChange = Boolean(suggestedEmail) || isAddressChangePhrase(blob);
    return __spreadProps(__spreadValues({}, base), {
      kind: addressChange ? "address_change" : oooUntil ? "ooo" : "auto",
      replyClass: "out_of_office",
      countsAsReply: false,
      suppress: false,
      pauseImmediately: false,
      reviewType: addressChange ? "Address change" : oooUntil ? `Out of office until ${oooUntil}` : "Auto-reply"
    });
  }
  const body = stripQuoted(text3);
  let replyClass = "reply";
  for (const [cls, re] of RULES) {
    if (re.test(body)) {
      replyClass = cls;
      break;
    }
  }
  return __spreadProps(__spreadValues({}, base), {
    kind: "human",
    replyClass,
    countsAsReply: true,
    suppress: suppressesAddress(replyClass),
    pauseImmediately: false,
    reviewType: ""
  });
}
function suppressesAddress(cls) {
  return cls !== "out_of_office";
}
var OUTBOUND_BRAND_LABELS = {
  auraflux: "AuraFlux",
  pavilion: "Pavilion",
  businessrocket: "Business Rocket"
};
var BR_DEMO_URL = "https://homeservicesportal.com";
var PAV_DEMO_URL = "https://communityboardhq.com";
var BR_DEMO_LINE = `Here's an example of what your new website could look like: ${BR_DEMO_URL}`;
var PAV_DEMO_LINE = `Here's an example of what your new website could look like: ${PAV_DEMO_URL}`;
var BR_COLD_BODY = `Hi {{first_name|there}},

I noticed {{company|your shop}} has been growing. Congrats.

Scaling this fast usually means the team is stuck in group texts, repetitive ops, or manual follow-up.

Business Rocket gives NoVA trade shops Public, Client, and Staff surfaces so dispatch and customer updates stop living in messy threads. Your crew stays on high-value jobs instead of chasing texts.

${BR_DEMO_LINE}

Are dispatch and customer updates still living in group texts?`;
var AF_COLD_BODY = `Hi {{first_name|there}},

AuraFlux Peaks turns viewer moments into publish-ready clips and multi-platform posts for {{company|your channel}}.

You can try it free for 7 days. No card. If it does not save your team time that week, you walk away.

Reply yes to this email and I will send you the sign-up. No links to click.`;
var AF_COLD_BODY_B = `Hi {{first_name|there}},

Clipping VODs and posting across platforms still eats the week for most operators I talk with.

AuraFlux Peaks handles the clip and publish path. Try it on {{company|your channel}} free for 7 days. No card, no charge.

Reply yes if you want in. No checkout link in this note.`;
var AF_DP_COLD_BODY = `Hi {{first_name|there}},

We are opening a small set of free 7-day AuraFlux Peaks trials while we finish production testing. No card. No charge for those 7 days.

You get Peaks: turn viewer moments into publish-ready clips and multi-platform posts for {{company|your channel}}. If it clearly saves your team time that week, you keep going. If not, you walk away.

Reply yes to this email and I will send you the sign-up this week. No links to click.`;
var AF_DP_COLD_BODY_B = `Hi {{first_name|there}},

Clipping VODs and posting across platforms still eats the week for most operators I talk with.

We are not selling hard yet. We want a few real channels on AuraFlux Peaks free for 7 days so we can finish testing with live workflows. No card, no charge.

Reply yes if you want a free 7-day trial for {{company|your channel}}. No checkout link in this note.`;
var OP_COLD_BODY = `Hi {{first_name|there}},

When a PTO or PTA board turns over, files, forms, and parent pages often scatter across personal drives and last year's tools.

Pavilion gives {{company|your school community}} a white-labeled site, member portal, and Staff workspace that stay with the school brand. History and sign-ups survive the June transition.

Whether you are launching a new board year or replacing a patchwork of tools, we keep parents and officers on one surface.

${PAV_DEMO_LINE}

Mind if I send a short PDF on how boards keep continuity without looking like an outside vendor?`;
var BR_BACKLINK_BODY = `Hi {{first_name|there}},

I am with Business Rocket, helping {{client_brand|our brand}} with a small editorial exchange. {{company|Your site}} covers NoVA home services and local ops in a way that fits.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our local trade ops page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|NoVA trade ops case study}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.`;
var OP_BACKLINK_BODY = `Hi {{first_name|there}},

{{company|Your site}} reaches parents and school communities that care about board continuity and fundraiser ops.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our Officer Continuity Playbook page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|Officer Continuity Playbook}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.`;
var AF_BACKLINK_BODY = `Hi {{first_name|there}},

{{company|Your site}} covers clipping, streaming growth, or creator ops. That is a fit for a small editorial exchange around Peaks.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our Peaks resource page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|Peaks vs timeline editors}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.`;
var AF_DESIGN_PARTNER_STARTER_ID = "af-peaks-trial";
var OUTBOUND_COLD_STARTERS = {
  businessrocket: [
    {
      id: "br-ops-pdf",
      label: "Ops question (customer)",
      intent: "customer",
      variants: [
        {
          subject: "Ideas for {{company|your shop}}'s operations",
          body: BR_COLD_BODY
        },
        {
          subject: "Quick ops question for {{first_name|you}}",
          body: BR_COLD_BODY
        }
      ]
    },
    {
      id: "br-backlink-exchange",
      label: "Backlink exchange (want / offer)",
      intent: "backlink",
      variants: [
        {
          subject: "Editorial exchange for {{company|your site}}",
          body: BR_BACKLINK_BODY
        },
        {
          subject: "Link swap idea for {{company|your page}}",
          body: BR_BACKLINK_BODY
        }
      ]
    }
  ],
  auraflux: [
    {
      id: "af-creator-trial",
      label: "Free 7-day Peaks trial (no card)",
      intent: "customer",
      variants: [
        {
          subject: "Free 7 days on {{company|your}} Peaks workflow",
          body: AF_COLD_BODY
        },
        {
          subject: "Invite: free 7-day Peaks trial for {{company|your channel}}",
          body: AF_COLD_BODY_B
        }
      ]
    },
    {
      // PLAT-714: campaign "Creators Peaks free trial Nov 2026" (cmp_j3MSKA2GKO0n). Id kept so that
      // campaign keeps working; same 7-day, free, no-card offer as af-creator-trial.
      id: AF_DESIGN_PARTNER_STARTER_ID,
      label: "Free 7-day Peaks trial, testing pitch (no card)",
      intent: "customer",
      variants: [
        {
          subject: "Free 7-day Peaks trial for {{company|your}} workflow",
          body: AF_DP_COLD_BODY
        },
        {
          subject: "Invite: free 7-day Peaks trial, no card, for {{company|your channel}}",
          body: AF_DP_COLD_BODY_B
        }
      ]
    },
    {
      id: "af-backlink-exchange",
      label: "Backlink exchange (want / offer)",
      intent: "backlink",
      variants: [
        {
          subject: "Editorial exchange for {{company|your site}}",
          body: AF_BACKLINK_BODY
        },
        {
          subject: "Peaks resource cite for {{company|your page}}",
          body: AF_BACKLINK_BODY
        }
      ]
    }
  ],
  pavilion: [
    {
      id: "op-board-pdf",
      label: "Board continuity PDF ask (customer)",
      intent: "customer",
      variants: [
        {
          subject: "Continuity for {{company|your}}'s board year",
          body: OP_COLD_BODY
        },
        {
          subject: "Keeping {{company|your school}}'s parent site with the board",
          body: OP_COLD_BODY
        }
      ]
    },
    {
      id: "op-backlink-exchange",
      label: "Backlink exchange (want / offer)",
      intent: "backlink",
      variants: [
        {
          subject: "Editorial exchange for {{company|your site}}",
          body: OP_BACKLINK_BODY
        },
        {
          subject: "Continuity resource cite for {{company|your page}}",
          body: OP_BACKLINK_BODY
        }
      ]
    }
  ]
};
var PAV_FU_DEFAULT = `Hi {{first_name|there}},

I know running the parent board keeps you buried, so I will keep this brief.

Did you get a chance to look over the continuity note for {{company|your school}}? It covers how files, forms, and the parent site stay with the board when officers change.

If you have 60 seconds, is that something your board would want this term? A simple yes or no is fine.

${PAV_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var PAV_FU_ENGAGED = `Hi {{first_name|there}},

I will keep this even shorter.

Is board continuity still on the list for {{company|your school}} this year? I can send the short playbook if that would help the officers.

A one-word reply works.

${PAV_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var PAV_BYE = `Hi {{first_name|there}},

I have not heard back, so I am assuming your calendar is packed or the timing is not right for {{company|your school}} right now.

I am closing this thread so I do not clutter your inbox.

If things open up later and you want to revisit how we help parent groups keep board continuity, you can reach me here.

Thanks for everything you do for the local school community.

Best,
{{sender_name|Rob}}`;
var BR_FU_DEFAULT = `Hi {{first_name|there}},

Just following up on my last note. I know you are likely on a job site or managing the crew right now.

We help local {{trade_type|trade}} shops fill schedule gaps with higher-margin commercial work without living in group texts.

If you are looking to take on more work this winter, what is the best number to text?

${BR_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var BR_FU_ENGAGED = `Hi {{first_name|there}},

Saw you checked my last note.

Text me a thumbs up at {{sender_phone|our shop line}} if you want more commercial contracts this winter. No calendar link.

${BR_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var BR_BYE = `{{first_name|there}},

I am assuming you are booked solid right now, so I will stop checking in.

If your pipeline slows later this winter and you want a steadier stream of local commercial leads, drop me a line here.

Take care out there.

Cheers,
{{sender_name|Rob}}`;
var AF_FU_DEFAULT = `Hey {{first_name|there}},

Quick bump. The free 7-day Peaks trial is still open for {{company|your channel}} this week.

No card up front. You try the clip and publish path. Keep going only if it earns its keep.

Reply yes and I will send it over. No site link in this note.

Peace,
{{sender_name|Rob}}`;
var AF_FU_ENGAGED = `Hey {{first_name|there}},

Saw my last note may have landed mid-edit week.

Still happy to set {{company|your channel}} up with a free 7-day AuraFlux Peaks trial. No card. Reply yes and I set you up. No checkout or pricing page in this thread.

Peace,
{{sender_name|Rob}}`;
var AF_BYE = `Hey {{first_name|there}},

I am closing the free 7-day Peaks invite for {{company|your channel}} so I do not jam your notifications.

If timing opens up later and you want to try AuraFlux free for 7 days with no card, reply here and I will send it over.

Keep crushing the edits.

Best,
{{sender_name|Rob}}`;
var OUTBOUND_BRAND_SEQUENCES = {
  pavilion: {
    brand: "pavilion",
    label: "PTO board cadence (cold + FU + goodbye)",
    window: { timezone: "America/New_York", startHour: 8, endHour: 21, days: [1, 2, 3, 4, 5] },
    followUpDelayDays: 3,
    goodbyeDelayDays: 8,
    steps: [
      {
        id: "pav-cold",
        delayDays: 0,
        variants: OUTBOUND_COLD_STARTERS.pavilion[0].variants
      },
      {
        id: "pav-fu",
        delayDays: 3,
        variants: [
          { subject: "Quick question on continuity for {{company|your school}}", body: PAV_FU_DEFAULT },
          { subject: "One question on the continuity playbook", body: PAV_FU_ENGAGED }
        ]
      },
      {
        id: "pav-bye",
        delayDays: 8,
        variants: [{ subject: "Closing this loop on {{company|your school}}", body: PAV_BYE }]
      }
    ]
  },
  businessrocket: {
    brand: "businessrocket",
    label: "Trade shop cadence (cold + FU + goodbye)",
    window: { timezone: "America/New_York", startHour: 6, endHour: 18, days: [1, 2, 3, 4, 5, 6] },
    followUpDelayDays: 4,
    goodbyeDelayDays: 7,
    steps: [
      {
        id: "br-cold",
        delayDays: 0,
        variants: OUTBOUND_COLD_STARTERS.businessrocket[0].variants
      },
      {
        id: "br-fu",
        delayDays: 4,
        variants: [
          { subject: "Quick question re: your field crew", body: BR_FU_DEFAULT },
          { subject: "Text me if you want more winter work", body: BR_FU_ENGAGED }
        ]
      },
      {
        id: "br-bye",
        delayDays: 7,
        variants: [{ subject: "Permissions, moving on", body: BR_BYE }]
      }
    ]
  },
  auraflux: {
    brand: "auraflux",
    label: "Creator free-trial cadence (cold + FU + goodbye)",
    window: { timezone: "America/New_York", startHour: 13, endHour: 16, days: [1, 2, 3, 4] },
    followUpDelayDays: 2,
    goodbyeDelayDays: 5,
    steps: [
      {
        id: "af-cold",
        delayDays: 0,
        variants: OUTBOUND_COLD_STARTERS.auraflux[0].variants
      },
      {
        id: "af-fu",
        delayDays: 2,
        variants: [
          { subject: "Free 7-day trial still open for {{company|your channel}}", body: AF_FU_DEFAULT },
          { subject: "Your free Peaks trial is still open", body: AF_FU_ENGAGED }
        ]
      },
      {
        id: "af-bye",
        delayDays: 5,
        variants: [{ subject: "Closing the free trial invite for {{company|your channel}}", body: AF_BYE }]
      }
    ]
  }
};
var AF_LONG_FORM_MIN_SECONDS = 20 * 60;
var AF_TWITCH_AVG_STREAM_MIN_SECONDS = 60 * 60;
var NOVA_PROSPECT_COUNTIES = ["Loudoun", "Fairfax", "Prince William"];
var MIDATLANTIC_PROSPECT_COUNTIES = [
  ...NOVA_PROSPECT_COUNTIES,
  "Arlington",
  "Alexandria",
  "Fauquier",
  "Stafford",
  "Spotsylvania",
  "Fredericksburg",
  "Hanover",
  "Henrico",
  "Chesterfield",
  "Richmond",
  "James City",
  "York",
  "Hampton",
  "Newport News",
  "Norfolk",
  "Virginia Beach",
  "Chesapeake",
  "Portsmouth",
  "Suffolk",
  "Montgomery",
  "Prince George",
  "Prince George's",
  "Howard",
  "Anne Arundel",
  "Baltimore",
  "Frederick",
  "Carroll",
  "Harford",
  "Charles",
  "Calvert",
  "St. Mary",
  "St. Mary's"
];
var SITE_BUILDER_LABEL = String.fromCharCode(119, 105, 120);
var PAVILION_JUNK_EMAIL = new RegExp(
  `@(mystore\\.com|example\\.(com|org)|email\\.com|sentry\\.io|${SITE_BUILDER_LABEL}press\\.com|godaddysites\\.com|squareup\\.com|parentsquare\\.com|google\\.com|googlemail\\.com|gstatic\\.com|${SITE_BUILDER_LABEL}\\.com|squarespace\\.com|canonical\\.com|wordpress\\.com)$`,
  "i"
);
var NOISE_DOMAINS = [
  "example.com",
  "example.org",
  "domain.com",
  "email.com",
  "yourdomain.com",
  "sentry.io",
  `sentry-next.${SITE_BUILDER_LABEL}press.com`,
  `${SITE_BUILDER_LABEL}press.com`,
  `${SITE_BUILDER_LABEL}.com`,
  "squarespace.com",
  "godaddy.com",
  "schoolmessenger.com",
  "finalsite.com",
  "edlio.com",
  "blackboard.com"
];
var SEO_FIX_CODE_CHANGE_ISSUE_IDS = [
  "css_broken",
  "js_broken",
  "page_has_broken_resource",
  "image_broken",
  "slow_page",
  "page_5xx",
  "crawl_blocked"
];
var CODE_CHANGE_SET = new Set(SEO_FIX_CODE_CHANGE_ISSUE_IDS);
var ENTERPRISE_ROLES = Object.freeze({
  CUSTOMER: "customer",
  STAFF: "staff",
  SUPERADMIN: "superadmin"
});
var ENTERPRISE_ROLE_LEVEL = Object.freeze({
  customer: 1,
  staff: 2,
  superadmin: 3
});
var BRAND_STAFF_ALLOWLIST_SOURCE = Object.freeze({
  pavilion: {
    summary: "Better Auth Staff session + StaffRoles / platform_owners; company domain @onpavilion.com (and holdco @hskrg.com for break-glass).",
    domains: ["onpavilion.com", "hskrg.com"],
    envHints: [],
    stores: ["staff_roles / StaffRoles", "platform_owners"]
  },
  businessrocket: {
    summary: "Portal Staff session + isStaffEmail: STAFF_EMAIL_DOMAINS (default businessrocket.ai) or @hskrg.com, then staff_roles.active (missing row still allowed for domain match).",
    domains: ["businessrocket.ai", "hskrg.com"],
    envHints: ["STAFF_EMAIL_DOMAINS"],
    stores: ["staff_roles"]
  },
  auraflux: {
    summary: "user_profiles.role staff|superadmin, or @auraflux.co / @hskrg.com, or AURAFLUX_STAFF_EMAILS; Superadmin emails forced to superadmin only.",
    domains: ["auraflux.co", "hskrg.com"],
    envHints: ["AURAFLUX_STAFF_EMAILS", "AURAFLUX_SUPERADMIN_EMAILS (overrides Superadmin list only)"],
    stores: ["user_profiles.role"]
  },
  rcg: {
    summary: "Owners only (PLAT-577): RCG_STAFF_OWNERS in robertcgregory lib/staff/rcg-brand.ts, Google sign-in; holdco operators land only when listed there.",
    domains: ["robertcgregory.com", "hskrg.com"],
    envHints: [],
    stores: ["RCG_STAFF_OWNERS (code list)"]
  }
});

export {
  BANNED_MARKETING_PHRASES,
  HOUSE_STYLE_SYSTEM_LINES,
  cleanMarketingCopy,
  assertMarketingWriteAllowed,
  isBrandDomainEmail,
  mailboxCapLimit,
  DEFAULT_SEND_WINDOW,
  buildReachRegion,
  inboundBodyText,
  isAddressChangePhrase,
  normalizeSuggestedEmail,
  rankSuggestedEmails,
  inspectInboundMail,
  OUTBOUND_BRAND_LABELS,
  BR_DEMO_URL,
  PAV_DEMO_URL,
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
