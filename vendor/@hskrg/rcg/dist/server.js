import {
  COMPANY_POSTS_MARKDOWN,
  EXPERT_PROGRAM,
  ROB_KIT_FILE,
  ROB_REFERRALS_KIT_MARKDOWN,
  ROB_REFERRALS_MAILBOX,
  ROB_REFERRALS_OWNER,
  ROB_REFERRALS_WARMUP_DAILY_CAP,
  ROB_REFERRALS_WARMUP_DAYS,
  ROB_REFERRALS_WORKSPACE,
  ROB_UGC_KIT_MARKDOWN,
  assignableProgramValues,
  coldEmailDecision,
  isPublicSourceUrl,
  normalizeEmail,
  parseRobKit,
  referralCopyProblems,
  robReferralsWarmupDay,
  subjectIsAllowed,
  validateJobLink,
  withReferralDisclosure
} from "./chunk-MSQ5PGIR.js";

// src/pool-upsert.ts
import { randomUUID } from "crypto";
var POOL_UPSERT_SQL = `insert into staff_referral_prospects
       (id, workspace_id, pool_type, program, skill_cluster, payout_tier, company_name, company_status,
        estimated_headcount, location, country, sole_trader, contact_name, contact_title, email,
        email_verification_status, email_source_url, source, source_url, source_tag, source_tags, outreach_angle,
        conspicuous_publication_source, status)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$20,$21,$22,$23)
     on conflict (workspace_id, pool_type, lower(company_name), lower(source_url)) do update set
       contact_name = case when staff_referral_prospects.contact_name = '' then excluded.contact_name else staff_referral_prospects.contact_name end,
       contact_title = case when staff_referral_prospects.contact_title = '' then excluded.contact_title else staff_referral_prospects.contact_title end,
       country = case when staff_referral_prospects.country = '' then excluded.country else staff_referral_prospects.country end,
       email_source_url = case when staff_referral_prospects.email is null and excluded.email is not null then excluded.email_source_url else staff_referral_prospects.email_source_url end,
       email_verification_status = case when staff_referral_prospects.email is null and excluded.email is not null then excluded.email_verification_status else staff_referral_prospects.email_verification_status end,
       status = case when staff_referral_prospects.email is null and excluded.email is not null and staff_referral_prospects.status in ('sourced', 'contact_mapped') then excluded.status
                     when staff_referral_prospects.status = 'sourced' and excluded.status = 'contact_mapped' then excluded.status
                     else staff_referral_prospects.status end,
       email = coalesce(staff_referral_prospects.email, excluded.email),
       source_tag = case when staff_referral_prospects.source_tag = '' then excluded.source_tag else staff_referral_prospects.source_tag end,
       source_tags = case
         when position(',' || excluded.source_tag || ',' in ',' || staff_referral_prospects.source_tags || ',') > 0
           or excluded.source_tag = '' then staff_referral_prospects.source_tags
         when staff_referral_prospects.source_tags = '' then excluded.source_tag
         else staff_referral_prospects.source_tags || ',' || excluded.source_tag end,
       updated_at = now()
     returning (xmax = 0) as inserted`;
var POOL_DUPLICATE_EMAIL_CODE = "23505";
function poolUpsertParams(input, id = `rp_${randomUUID()}`) {
  const tag = (input.sourceTag || "").trim().toLowerCase();
  return [
    id,
    ROB_REFERRALS_WORKSPACE,
    input.poolType,
    input.program || "",
    input.skillCluster || "",
    input.payoutTier || "25_100",
    input.companyName,
    input.companyStatus || "unknown",
    input.estimatedHeadcount || "",
    input.location || "",
    input.country || "",
    Boolean(input.soleTrader),
    input.contactName || "",
    input.contactTitle || "",
    normalizeEmail(input.email),
    input.emailVerificationStatus || "none",
    input.emailSourceUrl || "",
    input.source || "",
    input.sourceUrl || "",
    tag,
    input.outreachAngle || "",
    input.conspicuousPublicationSource || "",
    input.status || "sourced"
  ];
}
var text = (v) => typeof v === "string" ? v.trim() : "";
function expertToPoolInput(r) {
  const contactName = text(r.contactName);
  const emailSourceUrl = text(r.emailSourceUrl);
  const email = isPublicSourceUrl(emailSourceUrl) ? normalizeEmail(text(r.email)) : null;
  return {
    poolType: "expert",
    program: EXPERT_PROGRAM,
    skillCluster: r.skillCluster,
    payoutTier: r.payoutTier,
    companyName: text(r.companyName),
    contactName,
    contactTitle: text(r.role),
    country: text(r.country).toUpperCase().slice(0, 2),
    ...email ? { email, emailSourceUrl, emailVerificationStatus: "public_source" } : {},
    status: email ? "email_found" : contactName ? "contact_mapped" : "sourced",
    source: r.sourceTag,
    sourceUrl: r.sourceUrl,
    sourceTag: r.sourceTag,
    outreachAngle: r.outreachAngle || ""
  };
}

// src/email-mx.ts
import { resolveMx } from "dns/promises";
function mxChecker(resolve = resolveMx, timeoutMs = 5e3) {
  const cache = /* @__PURE__ */ new Map();
  return (email) => {
    const domain = String(email || "").trim().toLowerCase().split("@")[1] || "";
    if (!domain) return Promise.resolve(false);
    if (!cache.has(domain)) {
      const timeout = new Promise((r) => setTimeout(() => r(false), timeoutMs).unref?.());
      const lookup = resolve(domain).then((rows) => rows.some((r) => r.exchange && r.exchange !== ".")).catch(() => false);
      cache.set(domain, Promise.race([lookup, timeout]));
    }
    return cache.get(domain);
  };
}

// src/rob-outbound.ts
import { randomBytes } from "crypto";
import {
  DEFAULT_SEND_WINDOW,
  OUTBOUND_RAMP,
  clampMailboxDailyCap,
  complianceFooter,
  inSendWindow
} from "@hskrg/contracts";
import {
  outboundListUnsubscribeHeaders,
  requireOutboundUnsubscribeSecret,
  signOutboundUnsubscribeToken,
  verifyOutboundUnsubscribeToken
} from "@hskrg/outbound";
var ROB_OUTBOUND_WINDOW = DEFAULT_SEND_WINDOW;
var ROB_OUTBOUND_DEFAULT_DAILY_CAP = 20;
var ROB_OUTBOUND_MIN_GAP_MS = 4 * 6e4;
var ROB_OUTBOUND_MAX_SENDS_PER_TICK = 1;
var ROB_OUTBOUND_MAX_ATTEMPTS = 3;
var ROB_OUTBOUND_UNSUBSCRIBE_PATH = "/api/rob-referrals/unsubscribe";
var ROB_OUTBOUND_DEFAULT_ORIGIN = "https://platform.hskrg.com";
var ROB_OUTBOUND_SMTP = { host: "smtp.gmail.com", port: 465 };
var ROB_OUTBOUND_IMAP = { host: "imap.gmail.com", port: 993 };
function unsubscribeSecret(env) {
  const own = env.ROB_REFERRALS_UNSUBSCRIBE_SECRET?.trim();
  if (own) return own;
  try {
    return requireOutboundUnsubscribeSecret(env);
  } catch {
    return "";
  }
}
function robUnsubscribeSecrets(env = process.env) {
  const secret = unsubscribeSecret(env);
  return secret ? [secret] : [];
}
function readRobUnsubscribeToken(token, env = process.env) {
  const parsed = verifyOutboundUnsubscribeToken(token, robUnsubscribeSecrets(env));
  if (!parsed || parsed.workspaceId !== ROB_REFERRALS_WORKSPACE) return null;
  return { email: parsed.email };
}
function robOutboundReadiness(now, env = process.env) {
  const missing = [];
  const authorized = env.ROB_REFERRALS_SENDS_AUTHORIZED === "yes";
  if (!authorized) missing.push("ROB_REFERRALS_SENDS_AUTHORIZED=yes is not set, so sends are off.");
  const rawStart = String(env.ROB_REFERRALS_WARMUP_START || "").trim();
  const warmupDay = robReferralsWarmupDay(now, env);
  if (!rawStart) missing.push("ROB_REFERRALS_WARMUP_START (YYYY-MM-DD) is not set, so warmup has not started.");
  else if (warmupDay == null) missing.push("ROB_REFERRALS_WARMUP_START must be a date like 2026-12-01.");
  else if (warmupDay < 0) missing.push(`Warmup starts ${rawStart}. No sends before then.`);
  const smtpUser = String(env.ROB_REFERRALS_SMTP_USER || "").trim().toLowerCase();
  const smtpPassword = String(env.ROB_REFERRALS_SMTP_APP_PASSWORD || "").trim();
  if (!smtpUser || !smtpPassword) {
    missing.push("ROB_REFERRALS_SMTP_USER and ROB_REFERRALS_SMTP_APP_PASSWORD (Google app password) are not both set.");
  } else if (smtpUser !== ROB_REFERRALS_MAILBOX) {
    missing.push(`ROB_REFERRALS_SMTP_USER must be ${ROB_REFERRALS_MAILBOX}.`);
  }
  const postalAddress = String(env.ROB_REFERRALS_POSTAL_ADDRESS || "").trim();
  if (!postalAddress) missing.push("ROB_REFERRALS_POSTAL_ADDRESS is not set. Every email needs a postal address.");
  const secret = unsubscribeSecret(env);
  if (!secret) missing.push("ROB_REFERRALS_UNSUBSCRIBE_SECRET (or OUTBOUND_UNSUBSCRIBE_SECRET) is not set.");
  if (missing.length || warmupDay == null || warmupDay < 0) {
    return { ready: false, reason: missing[0] || "Outbound is not ready.", missing, warmupDay };
  }
  const capRaw = Number(env.ROB_REFERRALS_DAILY_CAP);
  const maxDailyCap = clampMailboxDailyCap(
    ROB_REFERRALS_MAILBOX,
    Number.isFinite(capRaw) && capRaw > 0 ? capRaw : ROB_OUTBOUND_DEFAULT_DAILY_CAP
  );
  return {
    ready: true,
    warmupDay,
    config: {
      smtpUser,
      smtpPassword,
      fromEmail: ROB_REFERRALS_MAILBOX,
      fromName: String(env.ROB_REFERRALS_FROM_NAME || "").trim() || ROB_REFERRALS_OWNER.name,
      senderName: String(env.ROB_REFERRALS_SENDER_NAME || "").trim() || ROB_REFERRALS_OWNER.name,
      postalAddress,
      publicOrigin: (String(env.ROB_REFERRALS_PUBLIC_ORIGIN || "").trim() || ROB_OUTBOUND_DEFAULT_ORIGIN).replace(/\/$/, ""),
      unsubscribeSecret: secret,
      maxDailyCap
    }
  };
}
function robOutboundDailyCap(warmupDay, maxDailyCap) {
  if (warmupDay == null || warmupDay < 0) return 0;
  const cap = clampMailboxDailyCap(ROB_REFERRALS_MAILBOX, maxDailyCap);
  if (warmupDay < ROB_REFERRALS_WARMUP_DAYS) return Math.min(ROB_REFERRALS_WARMUP_DAILY_CAP, cap);
  const days = warmupDay - ROB_REFERRALS_WARMUP_DAYS;
  return Math.min(cap, OUTBOUND_RAMP.startPerDay + OUTBOUND_RAMP.stepPerDay * days);
}
function robUnsubscribeUrl(config, email) {
  const token = signOutboundUnsubscribeToken(ROB_REFERRALS_WORKSPACE, email, config.unsubscribeSecret);
  return `${config.publicOrigin}${ROB_OUTBOUND_UNSUBSCRIBE_PATH}?t=${encodeURIComponent(token)}`;
}
function robMessageId(fromEmail = ROB_REFERRALS_MAILBOX) {
  const domain = fromEmail.split("@")[1] || "robertcgregory.com";
  return `<${Date.now().toString(36)}.${randomBytes(8).toString("hex")}@${domain}>`;
}
function buildRobOutboundEmail(input) {
  const own = input.subject.trim();
  const thread = String(input.threadSubject || "").trim();
  const subject = own || (input.stepIndex > 0 && thread ? `Re: ${thread.replace(/^re:\s*/i, "")}` : "");
  const text2 = withReferralDisclosure(input.body) + "\n" + complianceFooter({ senderCompany: input.senderName, postalAddress: input.postalAddress, unsubscribeUrl: input.unsubscribeUrl });
  return { subject, text: text2, headers: outboundListUnsubscribeHeaders(input.unsubscribeUrl) };
}
function robDraftProblems(draft) {
  const problems = [];
  if (!draft.body.trim()) problems.push("Write the email body.");
  if (draft.stepIndex === 0 || draft.subject.trim()) {
    if (!subjectIsAllowed(draft.subject)) problems.push("Subject is required and cannot be all lowercase.");
  }
  problems.push(...referralCopyProblems(`${draft.subject}
${withReferralDisclosure(draft.body)}`));
  return problems;
}
function emptyResult(reason, extra = {}) {
  return {
    ran: false,
    reason,
    missing: [],
    warmupDay: null,
    dailyCap: 0,
    sendsToday: null,
    sent: 0,
    skipped: 0,
    deferred: 0,
    failed: 0,
    replies: null,
    errors: [],
    ...extra
  };
}
function isWaitReason(reason) {
  return /warmup cap|warmup has not started/i.test(reason);
}
async function runRobOutboundTick(deps) {
  const now = deps.now ?? /* @__PURE__ */ new Date();
  const readiness = robOutboundReadiness(now, deps.env ?? process.env);
  if (!readiness.ready) {
    return emptyResult(readiness.reason, { missing: readiness.missing, warmupDay: readiness.warmupDay });
  }
  const { config, warmupDay } = readiness;
  const dailyCap = robOutboundDailyCap(warmupDay, config.maxDailyCap);
  const base = { warmupDay, dailyCap };
  if (!inSendWindow(now, ROB_OUTBOUND_WINDOW)) {
    return emptyResult("Outside the send window (Monday to Friday, 9 AM to 5 PM Eastern).", base);
  }
  const result = emptyResult("", { ...base, ran: true });
  let repliesKnown = true;
  if (deps.syncReplies) {
    try {
      result.replies = await deps.syncReplies(config);
    } catch (err) {
      repliesKnown = false;
      result.errors.push(`Reply check failed: ${err instanceof Error ? err.message : String(err)}`);
    }
  }
  const sentToday = await deps.sendsToday();
  result.sendsToday = sentToday;
  if (sentToday >= dailyCap) {
    result.reason = `Daily cap reached (${sentToday} of ${dailyCap} today).`;
    return result;
  }
  const last = await deps.lastSentAt();
  if (last != null && now.getTime() - last < ROB_OUTBOUND_MIN_GAP_MS) {
    result.reason = "Waiting for the gap between sends.";
    return result;
  }
  const due = await deps.nextDue(5);
  if (!due.length) {
    result.reason = "No approved email is due.";
    return result;
  }
  for (const row of due) {
    if (result.sent >= ROB_OUTBOUND_MAX_SENDS_PER_TICK) break;
    if (row.status !== "approved" || !row.approvedBy) {
      result.deferred++;
      continue;
    }
    if (row.stepIndex > 0 && !repliesKnown) {
      result.deferred++;
      continue;
    }
    if (await deps.isSuppressed(row.toEmail)) {
      await deps.markSkipped(row.id, "Address is suppressed (opt-out, reply, or bounce).");
      result.skipped++;
      continue;
    }
    const prospect = await deps.prospectFor(row.toEmail);
    if (!prospect) {
      await deps.markSkipped(row.id, "Address is not in the RCG pool.");
      result.skipped++;
      continue;
    }
    const thread = row.stepIndex > 0 ? await deps.threadFor(row) : null;
    if (row.stepIndex > 0 && !thread) {
      await deps.markSkipped(row.id, "The previous email to this address was never sent.");
      result.skipped++;
      continue;
    }
    const unsub = robUnsubscribeUrl(config, row.toEmail);
    const email = buildRobOutboundEmail({
      subject: row.subject,
      body: row.body,
      stepIndex: row.stepIndex,
      threadSubject: thread?.subject,
      unsubscribeUrl: unsub,
      postalAddress: config.postalAddress,
      senderName: config.senderName
    });
    const decision = coldEmailDecision({
      country: prospect.country,
      soleTrader: prospect.soleTrader,
      // Rob Referrals mail is about work (paid expert and data programs) and goes to businesses.
      b2bWorkRelated: true,
      bulk: false,
      subject: email.subject,
      body: email.text,
      conspicuousPublicationSource: prospect.conspicuousPublicationSource,
      emailVerificationStatus: prospect.emailVerificationStatus,
      suppressed: prospect.status === "suppressed",
      warmupDay,
      sendsToday: sentToday + result.sent,
      authorized: true,
      postalAddress: config.postalAddress
    });
    if (!decision.ok) {
      if (isWaitReason(decision.reason)) {
        result.deferred++;
        result.reason = decision.reason;
        break;
      }
      await deps.markSkipped(row.id, decision.reason);
      result.skipped++;
      continue;
    }
    if (!await deps.claim(row.id)) {
      result.deferred++;
      continue;
    }
    const messageId = robMessageId(config.fromEmail);
    const sent = await deps.send({
      config,
      to: row.toEmail,
      subject: email.subject,
      text: email.text,
      headers: email.headers,
      messageId,
      inReplyTo: thread?.messageId || null
    });
    if (!sent.ok) {
      result.failed++;
      result.errors.push(`${row.toEmail}: ${sent.error}`);
      if (sent.permanent) {
        await deps.release(row.id, sent.error, true);
        await deps.suppress(row.toEmail, "bounce");
        continue;
      }
      await deps.release(row.id, sent.error, row.attempts + 1 >= ROB_OUTBOUND_MAX_ATTEMPTS);
      break;
    }
    await deps.markSent({ row, messageId: sent.messageId, subject: email.subject, text: email.text });
    result.sent++;
  }
  if (!result.reason) result.reason = result.sent ? "Sent." : "Nothing sendable this tick.";
  return result;
}

// src/rob-kits-loader.ts
import { readFile } from "fs/promises";
import path from "path";
async function loadRobKit(source, opts = {}) {
  const bundled = source === "referral" ? ROB_REFERRALS_KIT_MARKDOWN : ROB_UGC_KIT_MARKDOWN;
  const dir = (opts.dir ?? process.env.ROB_REFERRALS_KITS_DIR ?? "").trim();
  if (dir) {
    const read = opts.read ?? ((file) => readFile(
      /*turbopackIgnore: true*/
      file,
      "utf8"
    ));
    try {
      return parseRobKit(source, await read(path.join(dir, ROB_KIT_FILE[source])), "disk");
    } catch {
    }
  }
  return parseRobKit(source, bundled, "bundled");
}

// src/company-posts-loader.ts
import { readFile as readFile2 } from "fs/promises";
async function readCompanyPostsMarkdown() {
  const override = process.env.ROB_REFERRALS_COMPANY_POSTS_PATH?.trim() || "";
  if (override) {
    try {
      return await readFile2(
        /*turbopackIgnore: true*/
        override,
        "utf8"
      );
    } catch {
    }
  }
  return COMPANY_POSTS_MARKDOWN;
}

// src/rob-program-store.ts
import { randomUUID as randomUUID2 } from "crypto";
var WS = ROB_REFERRALS_WORKSPACE;
var str = (v) => v == null ? "" : String(v);
var missingTable = (err) => err.code === "42P01";
var JOB_LINKS_MIGRATION_NOTE = "Per-job links are not set up in the database yet (PLAT-538 migration db/rcg_referral_programs.sql).";
function mapJobLink(r) {
  return {
    id: str(r.id),
    program: str(r.program),
    jobTitle: str(r.job_title),
    url: str(r.url),
    note: str(r.note),
    active: Boolean(r.active),
    createdBy: str(r.created_by),
    createdAt: r.created_at ? new Date(str(r.created_at)).toISOString() : ""
  };
}
async function listJobLinks(q) {
  try {
    const r = await q(`select * from staff_referral_job_links where workspace_id = $1 order by program, active desc, created_at desc limit 500`, [WS]);
    return { ready: true, links: r.rows.map(mapJobLink) };
  } catch (err) {
    if (missingTable(err)) return { ready: false, links: [] };
    throw err;
  }
}
async function saveJobLink(q, actor, input, id = `rjl_${randomUUID2()}`) {
  const v = validateJobLink(input);
  if (!v.ok) return v;
  try {
    const r = await q(
      `insert into staff_referral_job_links (id, workspace_id, program, job_title, url, note, active, created_by)
       values ($1, $2, $3, $4, $5, $6, true, $7)
       on conflict (workspace_id, program, url) do update set
         job_title = excluded.job_title, note = excluded.note, active = true, updated_at = now()
       returning *`,
      [id, WS, v.value.program, v.value.jobTitle, v.value.url, v.value.note, actor]
    );
    return { ok: true, link: mapJobLink(r.rows[0]) };
  } catch (err) {
    if (missingTable(err)) return { ok: false, error: JOB_LINKS_MIGRATION_NOTE };
    throw err;
  }
}
async function setJobLinkActive(q, id, active) {
  try {
    const r = await q(
      `update staff_referral_job_links set active = $3, updated_at = now() where workspace_id = $1 and id = $2 returning id`,
      [WS, String(id || ""), active]
    );
    return r.rows[0] ? { ok: true } : { ok: false, error: "That link was not found." };
  } catch (err) {
    if (missingTable(err)) return { ok: false, error: JOB_LINKS_MIGRATION_NOTE };
    throw err;
  }
}
async function listOutboundEvents(q) {
  const r = await q(
    `select lower(email) as email, kind from staff_referral_outbound where workspace_id = $1 and email is not null and email <> ''`,
    [WS]
  );
  return r.rows.map((x) => ({ email: str(x.email), kind: str(x.kind) }));
}
var MAX_ASSIGN_ROWS = 200;
async function assignProspectsProgram(q, ids, poolType, program) {
  const value = String(program || "").trim().toLowerCase();
  if (!assignableProgramValues(poolType).includes(value)) {
    return { ok: false, error: `A ${poolType} row can move to: ${assignableProgramValues(poolType).join(", ")}.` };
  }
  const list = Array.isArray(ids) ? [...new Set(ids.map(String))].slice(0, MAX_ASSIGN_ROWS) : [];
  if (!list.length) return { ok: false, error: "Select at least one row." };
  const r = await q(
    `update staff_referral_prospects set program = $4, updated_at = now()
      where workspace_id = $1 and id = any($2::text[]) and pool_type = $3 and program <> $4
      returning id`,
    [WS, list, poolType, value]
  );
  return { ok: true, moved: r.rows.map((x) => str(x.id)) };
}
export {
  EXPERT_PROGRAM,
  JOB_LINKS_MIGRATION_NOTE,
  MAX_ASSIGN_ROWS,
  POOL_DUPLICATE_EMAIL_CODE,
  POOL_UPSERT_SQL,
  ROB_OUTBOUND_DEFAULT_DAILY_CAP,
  ROB_OUTBOUND_DEFAULT_ORIGIN,
  ROB_OUTBOUND_IMAP,
  ROB_OUTBOUND_MAX_ATTEMPTS,
  ROB_OUTBOUND_MAX_SENDS_PER_TICK,
  ROB_OUTBOUND_MIN_GAP_MS,
  ROB_OUTBOUND_SMTP,
  ROB_OUTBOUND_UNSUBSCRIBE_PATH,
  ROB_OUTBOUND_WINDOW,
  assignProspectsProgram,
  buildRobOutboundEmail,
  expertToPoolInput,
  listJobLinks,
  listOutboundEvents,
  loadRobKit,
  mxChecker,
  poolUpsertParams,
  readCompanyPostsMarkdown,
  readRobUnsubscribeToken,
  robDraftProblems,
  robMessageId,
  robOutboundDailyCap,
  robOutboundReadiness,
  robUnsubscribeSecrets,
  robUnsubscribeUrl,
  runRobOutboundTick,
  saveJobLink,
  setJobLinkActive
};
