import {
  COMPANY_POSTS_MARKDOWN,
  COMPANY_PROGRAMS,
  COMPANY_STATUSES,
  CONTACT_CSV_HEADER,
  CREATOR_COUNTRIES,
  CREATOR_PROGRAMS,
  EMAIL_STATUSES,
  EMAIL_VERIFICATION,
  EXPERT_PROGRAM,
  EXPERT_PROGRAMS,
  MAX_CONTACT_ROWS,
  MAX_JOB_TITLE,
  PAYOUT_TIERS,
  PAYOUT_TIER_LABEL,
  POOL_CSV_COLUMNS,
  POOL_SEND_COUNTRIES,
  POOL_TYPES,
  POOL_WORKSPACE,
  PROSPECT_STATUSES,
  ROB_BUFFER_NETWORKS,
  ROB_BUFFER_NOT_MAPPED,
  ROB_BUFFER_OWNER,
  ROB_GO_ORIGIN,
  ROB_KIT_FILE,
  ROB_META_ACCOUNT,
  ROB_PROGRAMS,
  ROB_PROGRAM_IDS,
  ROB_REFERRALS_APPROVER,
  ROB_REFERRALS_DISCLOSURE,
  ROB_REFERRALS_KIT_MARKDOWN,
  ROB_REFERRALS_LABEL,
  ROB_REFERRALS_MAILBOX,
  ROB_REFERRALS_OWNER,
  ROB_REFERRALS_PROGRAM_DISCLOSURE,
  ROB_REFERRALS_UGC_DISCLOSURE,
  ROB_REFERRALS_UGC_DISCLOSURE_SHORT,
  ROB_REFERRALS_VOICE_ID,
  ROB_REFERRALS_VOICE_NAME,
  ROB_REFERRALS_WARMUP_DAILY_CAP,
  ROB_REFERRALS_WARMUP_DAYS,
  ROB_REFERRALS_WORKSPACE,
  ROB_REFERRALS_WRITER_RULES,
  ROB_REFERRAL_ACCOUNT_ORDER,
  ROB_REFERRAL_ASSETS,
  ROB_REFERRAL_CHANNELS,
  ROB_REFERRAL_CONNECT,
  ROB_REFERRAL_FORMATS,
  ROB_SOURCING_RULES,
  ROB_UGC_KIT_MARKDOWN,
  ROB_VERIFY_POLICY,
  SPECIALIST_CLUSTERS,
  VOLUME_CLUSTERS,
  admitExperts,
  angleIsSafe,
  assignableProgramValues,
  classifyContact,
  classifyEmail,
  clusterBucket,
  clusterTier,
  clustersForBand,
  coldEmailDecision,
  csvCell,
  dedupeKey,
  discoverAndVerify,
  emailFormatOk,
  filterProspects,
  filterProspectsByProgram,
  formatRobReferralsSection,
  greetingFor,
  isPublicSourceUrl,
  isReady,
  isRobBufferNetwork,
  isRobProgramId,
  isRobReferralChannel,
  isRobUgcAsset,
  isSuppressed,
  isTitleCase,
  kitSections,
  mapDecisionMaker,
  mergeSourceTags,
  missingEnvReason,
  normalizeEmail,
  parseContactsCsv,
  parseCsv,
  parseRobKit,
  partnerDisclosed,
  payoutLeaks,
  persistVerifyResults,
  planSources,
  poolCounts,
  poolCsvFiles,
  poolNotReadyCounts,
  poolReadiness,
  programAssetUrl,
  programCopyProblems,
  programForProspect,
  programGoUrl,
  programLink,
  programSequenceProblems,
  prospectCsvRow,
  prospectStatusFor,
  rankExperts,
  readEnvAny,
  referralCopyProblems,
  referralCopyRules,
  referralDisclosed,
  referralDraftCaption,
  referralLink,
  referralVideoQuietHours,
  renderProgramSequence,
  resolveSourceTag,
  robBufferChannelNames,
  robBufferConnectPrompt,
  robBufferHandle,
  robFormatProblem,
  robFormatsFor,
  robProgram,
  robProgramStats,
  robReferralAccountRows,
  robReferralSendsAuthorized,
  robReferralsWarmupDay,
  sourceHasBand,
  statusCounts,
  subjectIsAllowed,
  toCsv,
  ugcDisclosed,
  validateContact,
  validateJobLink,
  weeklyCapBlock,
  withReferralDisclosure,
  writeContact
} from "./chunk-MSQ5PGIR.js";

// src/rob-schedule.ts
var ET = "America/New_York";
function etParts(instant) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: ET,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(instant);
  const get = (type) => parts.find((p) => p.type === type)?.value || "";
  return { date: `${get("year")}-${get("month")}-${get("day")}`, time: `${get("hour")}:${get("minute")}` };
}
function etToIso(date, time) {
  const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(date || ""));
  const t = /^(\d{2}):(\d{2})$/.exec(String(time || ""));
  if (!d || !t) return null;
  const wall = Date.UTC(Number(d[1]), Number(d[2]) - 1, Number(d[3]), Number(t[1]), Number(t[2]));
  for (const offsetHours of [4, 5]) {
    const candidate = new Date(wall + offsetHours * 36e5);
    const back = etParts(candidate);
    if (back.date === date && back.time === time) return candidate.toISOString();
  }
  return null;
}
function etWeekRange(iso) {
  const { date } = etParts(new Date(iso));
  const day = /* @__PURE__ */ new Date(`${date}T00:00:00Z`);
  const monday = new Date(day.getTime() - (day.getUTCDay() + 6) % 7 * 864e5);
  const ymd = (d) => d.toISOString().slice(0, 10);
  return {
    start: etToIso(ymd(monday), "00:00"),
    end: etToIso(ymd(new Date(monday.getTime() + 7 * 864e5)), "00:00")
  };
}
function checkRobSchedule(opts) {
  const scheduledAt = etToIso(opts.date, opts.time);
  if (!scheduledAt) return { ok: false, error: "Pick a date and a time in Eastern time." };
  if (Date.parse(scheduledAt) <= (opts.now ?? /* @__PURE__ */ new Date()).getTime()) {
    return { ok: false, error: "Pick a time in the future (Eastern time)." };
  }
  if (opts.format !== "image" && referralVideoQuietHours(new Date(scheduledAt))) {
    return { ok: false, error: "RCG video does not run from 11 PM to 3 AM Eastern. Pick another time." };
  }
  return { ok: true, scheduledAt };
}

// src/rob-caps.ts
import { republishDuplicateGuard, republishNoDuplicateRefusal } from "@hskrg/social";
function countsAsPublished(p) {
  if (p.status !== "published") return false;
  if (p.verifyState === "no_link" || p.verifyState === "not_found") return false;
  if (p.verifyState === "verified" || p.verifyState === "mismatch") return true;
  if (p.externalUrl) return true;
  const id = p.externalId ?? "";
  if (p.externalId === void 0) return true;
  return Boolean(id) && !id.startsWith("buffer:");
}
var within = (iso, range) => {
  if (!iso) return false;
  const t = Date.parse(iso);
  return t >= Date.parse(range.start) && t < Date.parse(range.end);
};
function robCapState(opts) {
  const rule = ROB_REFERRAL_CHANNELS.find((c) => c.key === opts.network);
  if (!rule) return null;
  const range = etWeekRange(opts.at);
  const same = opts.posts.filter((p) => p.network === opts.network && !(opts.excludeId && p.id === opts.excludeId));
  const published = same.filter((p) => countsAsPublished(p) && within(p.publishedAt, range));
  const scheduled = same.filter(
    (p) => (p.status === "scheduled" || p.status === "publishing") && within(p.scheduledAt, range)
  );
  let cap = rule.weeklyCap;
  let pub = published.length;
  let sch = scheduled.length;
  let label = rule.label;
  if (opts.network === "youtube" && (opts.format === "short" || opts.format === "long")) {
    const sub = opts.format === "short" ? rule.shortsCap ?? rule.weeklyCap : rule.longCap ?? rule.weeklyCap;
    const subPub = published.filter((p) => p.format === opts.format).length;
    const subSch = scheduled.filter((p) => p.format === opts.format).length;
    if (sub - subPub < cap - pub) {
      cap = sub;
      pub = subPub;
      sch = subSch;
      label = opts.format === "short" ? "YouTube Shorts" : "YouTube long video";
    }
  }
  if ((opts.network === "facebook" || opts.network === "instagram") && opts.format === "short" && rule.shortsCap != null) {
    const subPub = published.filter((p) => p.format === "short").length;
    const subSch = scheduled.filter((p) => p.format === "short").length;
    if (rule.shortsCap - subPub < cap - pub) {
      cap = rule.shortsCap;
      pub = subPub;
      sch = subSch;
      label = opts.network === "facebook" ? "Facebook video" : "Instagram Reels";
    }
  }
  return {
    label,
    cap,
    published: pub,
    scheduled: sch,
    atCap: pub >= cap,
    overWithScheduled: pub + sch + 1 > cap,
    summary: `${label}: ${pub} published, ${sch} scheduled this week, cap ${cap}`
  };
}
function robCapWarning(state) {
  if (!state || !state.overWithScheduled) return null;
  return `${state.summary}. This post would go past the cap. It only sends if the cap has room at send time, or with Override cap.`;
}
function robSendCapReason(state, override) {
  if (!state || !state.atCap || override) return null;
  return `Weekly cap reached (${state.published} published). ${state.summary}.`;
}
var ROB_OVERRIDE_NOTE_MIN = 10;
function robRepublishWhy(p, now = /* @__PURE__ */ new Date()) {
  if (p.status === "failed") return "failed";
  if (p.status === "scheduled" && Date.parse(p.scheduledAt) <= now.getTime()) return "overdue";
  if (p.status !== "published") return null;
  if (p.verifyState === "no_link" || p.verifyState === "not_found") return "not_live";
  if (p.verifyState === "verified" || p.verifyState === "mismatch") return null;
  const id = p.externalId ?? "";
  if (p.externalId !== void 0 && (!id || id === "manual") && !p.externalUrl) return "no_link";
  return null;
}
function robPublishNowCheck(opts) {
  const now = opts.now ?? /* @__PURE__ */ new Date();
  const p = opts.post;
  const why = robRepublishWhy(p, now);
  if (!why) {
    return { ok: false, error: "Republish now is for a post that did not publish: failed, overdue, published with no link, or not live on the platform." };
  }
  if ((why === "failed" || why === "overdue") && (p.externalId !== void 0 || p.externalUrl !== void 0)) {
    const dup = republishNoDuplicateRefusal(
      republishDuplicateGuard({ networks: [p.network], externalPostIds: { [p.network]: p.externalId ?? "" }, liveLinks: { [p.network]: p.externalUrl ?? "" } })
    );
    if (dup) return { ok: false, error: dup };
  }
  if (!opts.reason.trim()) return { ok: false, error: "Add a reason for publishing now." };
  if (!p.approvedBy) return { ok: false, error: "Approve this post first (with a review note), then publish it." };
  if (p.format !== "image" && referralVideoQuietHours(now)) {
    return { ok: false, error: "RCG video does not run from 11 PM to 3 AM Eastern. Try again after 3 AM." };
  }
  const note = (opts.overrideNote || "").trim();
  if (opts.overrideNote !== void 0 && note.length < ROB_OVERRIDE_NOTE_MIN) {
    return { ok: false, error: `Override cap needs a note of at least ${ROB_OVERRIDE_NOTE_MIN} characters.` };
  }
  const override = note.length >= ROB_OVERRIDE_NOTE_MIN;
  const capped = robSendCapReason(opts.capState, override);
  if (capped) return { ok: false, error: `${capped} Use Override cap with a note to send it anyway.`, capReached: true };
  return why === "no_link" || why === "not_live" ? { ok: true, override, rollbackFirst: true } : { ok: true, override };
}
function robQueueState(p, now = /* @__PURE__ */ new Date()) {
  if (p.status === "scheduled" && Date.parse(p.scheduledAt) <= now.getTime()) return "overdue";
  return p.status || "held";
}
function robLateBy(scheduledAt, now = /* @__PURE__ */ new Date()) {
  const mins = Math.max(0, Math.round((now.getTime() - Date.parse(scheduledAt)) / 6e4));
  if (mins < 60) return `${mins}m late`;
  const h = Math.floor(mins / 60);
  if (h < 48) return `${h}h ${mins % 60}m late`;
  return `${Math.floor(h / 24)}d late`;
}

// src/rob-content-source.ts
var ROB_CONTENT_SOURCES = ["referral", "ugc"];
var ROB_SOURCE_LABEL = { referral: "Referral", ugc: "UGC" };
function readContentSource(raw) {
  const v = String(raw ?? "").trim().toLowerCase();
  if (v === "referral" || v === "referrals") return "referral";
  if (v === "ugc") return "ugc";
  return null;
}
var UGC_INVITE_URLS = new Set(
  Object.entries(ROB_REFERRAL_ASSETS).filter(([id]) => isRobUgcAsset(id)).map(([, spec]) => spec.url)
);
function isRobUgcInviteUrl(url) {
  return UGC_INVITE_URLS.has(String(url || ""));
}
function ugcAssetForUrl(url) {
  return Object.entries(ROB_REFERRAL_ASSETS).find(([id, spec]) => isRobUgcAsset(id) && spec.url === url)?.[0];
}
function robPostSource(p) {
  const stored = readContentSource(p.contentSource);
  if (stored) return stored;
  if (isRobUgcInviteUrl(p.linkUrl || "")) return "ugc";
  if ((p.sourceRef || "").startsWith("fill-ugc-")) return "ugc";
  return "referral";
}
function filterBySource(posts, filter) {
  if (filter === "all") return [...posts];
  return posts.filter((p) => robPostSource(p) === filter);
}
function captionLinks(text) {
  return text.match(/https?:\/\/[^\s)]+/gi) || [];
}
function robSourceCopyProblems(text, opts) {
  const linkUrl = String(opts.linkUrl || "");
  if (opts.source === "referral") {
    const ugcLink = isRobUgcInviteUrl(linkUrl);
    const problems2 = referralCopyProblems(text, { ugc: ugcLink });
    const partnerLink = /micro1\.ai|mercor\.com/i.test(linkUrl) || /https?:\/\/[^\s]*(micro1\.ai|mercor\.com)/i.test(text);
    if (partnerLink && !partnerDisclosed(text) && ugcDisclosed(text)) {
      problems2.unshift(`A micro1 or Mercor post carries the partner line, not the UGC disclosure: ${ROB_REFERRALS_DISCLOSURE}`);
    }
    return problems2;
  }
  const problems = [];
  const links = captionLinks(text);
  const hasLink = Boolean(linkUrl) || links.length > 0;
  if (linkUrl && !isRobUgcInviteUrl(linkUrl)) {
    problems.push("UGC posts link only to the saved SideShift or Launchpoint invite.");
  }
  const foreign = links.filter((l) => !isRobUgcInviteUrl(l.replace(/[.,;:!?]+$/, "")));
  if (foreign.some((l) => /micro1\.ai|mercor\.com/i.test(l))) {
    problems.push("Do not add a micro1 or Mercor link to a UGC post.");
  } else if (foreign.some((l) => /sideshift\.app|launchpoint\.sh/i.test(l))) {
    problems.push("Use the SideShift or Launchpoint invite exactly as stored, with no changes or tracking.");
  }
  if (partnerDisclosed(text)) problems.push("Never use the micro1/Mercor disclosure on a UGC post.");
  if (hasLink) {
    if (!ugcDisclosed(text)) problems.push(`Add the UGC disclosure, for example: ${ROB_REFERRALS_UGC_DISCLOSURE}`);
  } else if (referralDisclosed(text)) {
    problems.push("No referral disclosure on a UGC post without a link. Remove it, or add the invite link.");
  }
  return [...problems, ...referralCopyRules(text)];
}

// src/rob-media-limits.ts
var ROB_MEDIA_PATH = "/api/rob-media/";
var ROB_MEDIA_PART_BYTES = 35e5;
var ROB_MEDIA_MAX_VIDEO_BYTES = 2e8;
var ROB_MEDIA_MAX_IMAGE_BYTES = 5 * 1024 * 1024;
var ROB_MEDIA_MAX_COVER_BYTES = 2e6;
var ROB_SHORT_MAX_SECONDS = 60;
function robMediaLabel(url) {
  const name = url.split(/[?#]/)[0].split("/").pop() || "";
  const m = /^[a-f0-9]{32}-(\d+)x(\d+)-(\d+)-(\d+)\.(png|jpg|mp4)$/.exec(name);
  if (!m) return { video: /\.(mp4|mov|webm)$/i.test(name), detail: "" };
  const video = m[5] === "mp4";
  const length = video ? `, ${(Number(m[3]) / 1e3).toFixed(1)}s` : "";
  return { video, detail: `${m[1]}x${m[2]}${length}, ${(Number(m[4]) / 1e6).toFixed(1)} MB` };
}

// src/rob-media.ts
import { imageSizeFromBytes } from "@hskrg/social";
function boxes(buf, start, end) {
  const out = [];
  let at = start;
  while (at + 8 <= end) {
    let size = buf.readUInt32BE(at);
    const type = buf.toString("latin1", at + 4, at + 8);
    let header = 8;
    if (size === 1) {
      if (at + 16 > end) break;
      size = Number(buf.readBigUInt64BE(at + 8));
      header = 16;
    } else if (size === 0) {
      size = end - at;
    }
    if (size < header || at + size > end) break;
    out.push({ type, start: at + header, end: at + size });
    at += size;
  }
  return out;
}
function codedSize(buf, trak) {
  let level = trak;
  for (const type of ["mdia", "minf", "stbl", "stsd"]) {
    level = boxes(buf, level.start, level.end).find((b) => b.type === type);
    if (!level) return null;
  }
  const entry = boxes(buf, level.start + 8, level.end)[0];
  if (!entry || entry.end - entry.start < 28) return null;
  const width = buf.readUInt16BE(entry.start + 24);
  const height = buf.readUInt16BE(entry.start + 26);
  const pasp = entry.end - entry.start > 78 ? boxes(buf, entry.start + 78, entry.end).find((b) => b.type === "pasp") : void 0;
  let sar = 1;
  if (pasp && pasp.end - pasp.start >= 8) {
    const h = buf.readUInt32BE(pasp.start);
    const v = buf.readUInt32BE(pasp.start + 4);
    if (h > 0 && v > 0) sar = h / v;
  }
  return width && height ? { width, height, sar } : null;
}
function mp4Info(buf) {
  const top = boxes(buf, 0, buf.length);
  const ftyp = top.find((b) => b.type === "ftyp");
  if (!ftyp || buf.toString("latin1", ftyp.start, ftyp.start + 4) === "qt  ") return null;
  const moov = top.find((b) => b.type === "moov");
  if (!moov) return null;
  const inside = boxes(buf, moov.start, moov.end);
  const mvhd = inside.find((b) => b.type === "mvhd");
  if (!mvhd) return null;
  const v1 = buf[mvhd.start] === 1;
  const timescale = buf.readUInt32BE(mvhd.start + (v1 ? 20 : 12));
  const duration = v1 ? Number(buf.readBigUInt64BE(mvhd.start + 24)) : buf.readUInt32BE(mvhd.start + 16);
  if (!timescale || !duration) return null;
  for (const trak of inside.filter((b) => b.type === "trak")) {
    const tkhd = boxes(buf, trak.start, trak.end).find((b) => b.type === "tkhd");
    if (!tkhd) continue;
    const long = buf[tkhd.start] === 1;
    const matrix = tkhd.start + (long ? 52 : 40);
    let width = buf.readUInt32BE(matrix + 36) / 65536;
    let height = buf.readUInt32BE(matrix + 40) / 65536;
    if (!width || !height) continue;
    const rotated = buf.readInt32BE(matrix) === 0 && buf.readInt32BE(matrix + 4) !== 0;
    if (rotated) [width, height] = [height, width];
    const coded = codedSize(buf, trak);
    if (coded) {
      const [cw, ch] = rotated ? [coded.height, coded.width] : [coded.width, coded.height];
      if (Math.abs(cw - width) <= 1 && Math.abs(ch - height) <= 1) [width, height] = [cw, ch];
    }
    return {
      width: Math.round(width),
      height: Math.round(height),
      durationMs: Math.round(duration / timescale * 1e3),
      sar: coded?.sar ?? 1,
      ...coded ? { codedWidth: coded.width, codedHeight: coded.height } : {}
    };
  }
  return null;
}
function inspectRobMedia(buf) {
  const image = imageSizeFromBytes(buf);
  if (image) {
    if (image.mime !== "image/png" && image.mime !== "image/jpeg") return null;
    return { kind: "image", mime: image.mime, width: image.width, height: image.height, durationMs: 0, bytes: buf.length };
  }
  const video = mp4Info(buf);
  return video ? { kind: "video", mime: "video/mp4", ...video, bytes: buf.length } : null;
}
function megabytes(n) {
  return `${Math.round(n / 1e5) / 10} MB`;
}
function robConformTarget(network, format, role) {
  if (role === "cover") {
    if (format === "short" && (network === "youtube" || network === "tiktok" || network === "instagram" || network === "facebook")) {
      return { kind: "image", width: 1080, height: 1920, label: `${network === "tiktok" ? "TikTok" : "Shorts"} cover 9:16` };
    }
    if (format === "long" && network === "youtube") {
      return { kind: "image", width: 1920, height: 1080, label: "YouTube thumbnail 16:9", accept: [{ width: 1280, height: 720 }] };
    }
    return null;
  }
  if (network === "linkedin" && format === "image") return { kind: "image", width: 1080, height: 1080, label: "LinkedIn image 1:1" };
  if (network === "instagram" && format === "image") return { kind: "image", width: 1080, height: 1350, label: "Instagram image 4:5" };
  if (network === "facebook" && format === "image") return { kind: "image", width: 1080, height: 1080, label: "Facebook image 1:1" };
  if (format === "short" && (network === "instagram" || network === "facebook")) {
    return { kind: "video", width: 1080, height: 1920, label: `${network === "instagram" ? "Instagram" : "Facebook"} Reel 9:16` };
  }
  if (format === "short" && (network === "youtube" || network === "tiktok")) {
    return { kind: "video", width: 1080, height: 1920, label: `${network === "tiktok" ? "TikTok" : "YouTube Short"} 9:16` };
  }
  if (format === "long" && network === "youtube") {
    return { kind: "video", width: 1920, height: 1080, label: "YouTube long video 16:9", accept: [{ width: 1280, height: 720 }] };
  }
  return null;
}
function robMediaProblem(network, format, info) {
  if (network === "linkedin") {
    if (format !== "image" || info.kind !== "image") return "LinkedIn takes one PNG or JPG image. Set the format to Image.";
    if (info.width !== 1080 || info.height !== 1080) return `LinkedIn images must be exactly 1080x1080 (1:1). This one is ${info.width}x${info.height}.`;
    if (info.bytes > ROB_MEDIA_MAX_IMAGE_BYTES) return `The image is ${megabytes(info.bytes)}. LinkedIn's limit is 5 MB.`;
    return null;
  }
  if (network === "youtube" || network === "tiktok") {
    if (format === "image" || info.kind !== "video") {
      return `${network === "tiktok" ? "TikTok" : "YouTube"} takes one MP4 video. Set the format to Short${network === "youtube" ? " or Long video" : ""}.`;
    }
    if (network === "tiktok" && format !== "short") return "TikTok videos use the Short format.";
    if (info.bytes > ROB_MEDIA_MAX_VIDEO_BYTES) return `The video is ${megabytes(info.bytes)}. The limit is 200 MB.`;
    if (format === "short") {
      if (info.width !== 1080 || info.height !== 1920) {
        return `The video must be 1080x1920 (9:16). This one is ${info.width}x${info.height}.`;
      }
      if (info.sar && Math.abs(info.sar - 1) > 1e-6) {
        return `The video must have square pixels (SAR 1:1). This one is SAR ${info.sar.toFixed(4)}.`;
      }
      if (info.durationMs >= ROB_SHORT_MAX_SECONDS * 1e3) {
        return `The video must be under 60 seconds. This one is ${(info.durationMs / 1e3).toFixed(1)}s.`;
      }
    }
    return null;
  }
  if (network === "instagram" || network === "facebook") {
    const label = network === "instagram" ? "Instagram" : "Facebook";
    if (format === "long") return `${label} posts on this desk are an image or a Reel (Short).`;
    if (format === "image") {
      if (info.kind !== "image") return `${label} image posts take one PNG or JPG. Set the format to Short for a Reel.`;
      const [w, h] = network === "instagram" ? [1080, 1350] : [1080, 1080];
      if (info.width !== w || info.height !== h) {
        return `${label} images must be exactly ${w}x${h} (${network === "instagram" ? "4:5" : "1:1"}). This one is ${info.width}x${info.height}.`;
      }
      const cap = network === "instagram" ? 8 * 1024 * 1024 : 10 * 1024 * 1024;
      if (info.bytes > cap) return `The image is ${megabytes(info.bytes)}. ${label}'s limit is ${network === "instagram" ? 8 : 10} MB.`;
      return null;
    }
    if (info.kind !== "video") return `${label} Reels take one MP4 video.`;
    if (info.width !== 1080 || info.height !== 1920) return `Reels must be 1080x1920 (9:16). This one is ${info.width}x${info.height}.`;
    if (info.sar && Math.abs(info.sar - 1) > 1e-6) return `The video must have square pixels (SAR 1:1). This one is SAR ${info.sar.toFixed(4)}.`;
    if (info.durationMs >= ROB_SHORT_MAX_SECONDS * 1e3) {
      return `The video must be under 60 seconds. This one is ${(info.durationMs / 1e3).toFixed(1)}s.`;
    }
    if (network === "instagram" && info.bytes > 300 * 1024 * 1024) return `The video is ${megabytes(info.bytes)}. Instagram Reels are limited to 300 MB.`;
    return null;
  }
  return "Media upload is for LinkedIn, Facebook, Instagram, YouTube, and TikTok.";
}
function robCoverProblem(format, info) {
  if (format === "image") return "A cover image goes with a video, not an image post.";
  if (info.kind !== "image") return "The cover must be a PNG or JPG image.";
  if (info.bytes > ROB_MEDIA_MAX_COVER_BYTES) return `The cover is ${megabytes(info.bytes)}. YouTube's limit is 2 MB.`;
  return null;
}
var EXT = { "image/png": "png", "image/jpeg": "jpg", "video/mp4": "mp4" };
var NAME_RE = /^[a-f0-9]{32}-(\d{1,5})x(\d{1,5})-(\d{1,9})-(\d{1,10})\.(png|jpg|mp4)$/;
function robMediaName(id, info) {
  return `${id}-${info.width}x${info.height}-${info.durationMs}-${info.bytes}.${EXT[info.mime]}`;
}
function parseRobMediaName(name) {
  const m = NAME_RE.exec(name);
  if (!m) return null;
  const mime = m[5] === "mp4" ? "video/mp4" : m[5] === "png" ? "image/png" : "image/jpeg";
  return {
    kind: mime === "video/mp4" ? "video" : "image",
    mime,
    width: Number(m[1]),
    height: Number(m[2]),
    durationMs: Number(m[3]),
    bytes: Number(m[4])
  };
}
function robMediaNameFromUrl(url) {
  try {
    const u = new URL(url);
    if (u.protocol !== "https:" && u.hostname !== "localhost") return null;
    if (!u.pathname.startsWith(ROB_MEDIA_PATH) || u.search || u.hash) return null;
    const name = u.pathname.slice(ROB_MEDIA_PATH.length);
    return parseRobMediaName(name) ? name : null;
  } catch {
    return null;
  }
}
function describeRobMedia(info) {
  const length = info.kind === "video" ? `, ${(info.durationMs / 1e3).toFixed(1)}s` : "";
  return `${info.width}x${info.height}${length}, ${megabytes(info.bytes)}`;
}
function robAttachedMediaProblem(post) {
  const check = (url, role) => {
    const name = robMediaNameFromUrl(url);
    if (!name) return `The ${role === "cover" ? "cover" : "media"} is not a file Staff checked. Upload or Find image again so it is conformed.`;
    const info = parseRobMediaName(name);
    const target = robConformTarget(post.network, post.format, role);
    if (target) {
      const exact = [{ width: target.width, height: target.height }, ...target.accept || []].some(
        (s) => s.width === info.width && s.height === info.height
      );
      if (!exact) {
        return `${target.label} must be exactly ${target.width}x${target.height}. The attached ${role} is ${info.width}x${info.height}. Upload it again so Staff conforms it.`;
      }
    }
    return role === "cover" ? robCoverProblem(post.format, info) : robMediaProblem(post.network, post.format, info);
  };
  if (post.mediaUrls[0]) {
    const problem = check(post.mediaUrls[0], "media");
    if (problem) return problem;
  }
  if (post.coverUrl) return check(post.coverUrl, "cover");
  return null;
}

// src/rob-unsplash.ts
import {
  mapUnsplashResults as sharedMap,
  pickedUnsplashPhoto,
  readImageCredit as sharedReadCredit,
  unsplashUtm as sharedUtm,
  withPhotoCredit as sharedWithCredit
} from "@hskrg/social";
import {
  UNSPLASH_NOT_CONFIGURED,
  unsplashCropUrl,
  unsplashErrorMessage,
  unsplashPhotoUrl,
  unsplashSearchUrl
} from "@hskrg/social";
var UNSPLASH_UTM_SOURCE = "hskrg_staff";
function robImageSpec(network, format, opts = {}) {
  if (format === "image") {
    if (network === "linkedin") return { role: "media", width: 1080, height: 1080, orientation: "squarish", label: "1:1 1080x1080" };
    if (network === "instagram") {
      return opts.instagramSquare ? { role: "media", width: 1080, height: 1080, orientation: "squarish", label: "1:1 1080x1080" } : { role: "media", width: 1080, height: 1350, orientation: "portrait", label: "4:5 1080x1350" };
    }
    return null;
  }
  if (format === "short" && (network === "youtube" || network === "tiktok")) {
    return { role: "cover", width: 1080, height: 1920, orientation: "portrait", label: "9:16 1080x1920 cover" };
  }
  if (format === "long" && network === "youtube") {
    return { role: "cover", width: 1280, height: 720, orientation: "landscape", label: "16:9 1280x720 thumbnail" };
  }
  return null;
}
function unsplashUtm(url) {
  return sharedUtm(url, UNSPLASH_UTM_SOURCE);
}
function mapUnsplashResults(json) {
  return sharedMap(json, UNSPLASH_UTM_SOURCE);
}
function pickedPhoto(json) {
  return pickedUnsplashPhoto(json, UNSPLASH_UTM_SOURCE);
}
function readImageCredit(value) {
  return sharedReadCredit(value);
}
function withPhotoCredit(caption, credit, add) {
  return sharedWithCredit(caption, credit, add);
}

// src/pool-verify-rows.ts
var PROGRAMS = ["defunct-company", "enterprise", "video-data", "expert"];
var POOL_PROGRAM = {
  defunct_data: "defunct-company",
  enterprise_data: "enterprise",
  video_data: "video-data"
};
var MAX_VERIFY_ROWS = 50;
function verifyProgramFor(p) {
  if (p.poolType === "expert" || p.poolType === "creator") return "expert";
  if (POOL_PROGRAM[p.program]) return POOL_PROGRAM[p.program];
  return PROGRAMS.includes(p.program) ? p.program : null;
}
function toDiscoveryRows(prospects) {
  const rows = [];
  const skipped = [];
  for (const p of prospects.slice(0, MAX_VERIFY_ROWS)) {
    const program = verifyProgramFor(p);
    if (!program) {
      skipped.push(p);
      continue;
    }
    const person = p.contactName.trim() ? { name: p.contactName.trim(), title: p.contactTitle.trim() } : null;
    rows.push({
      id: p.id,
      program,
      candidates: person ? [person] : [],
      expert: program === "expert" && person ? person : void 0,
      email: p.email,
      sourceUrl: p.emailSourceUrl.trim() || null,
      // A row saved as deduced (guessed or unsourced) stays deduced on every re-check (PLAT-537).
      guessed: p.emailVerificationStatus === "deduced"
    });
  }
  return { rows, skipped };
}

// src/rob-desk-log.ts
import { deskStep } from "@hskrg/social";
function robReferralsDeskInput(step, post, opts) {
  return deskStep("referrals", step, {
    brand: "RCG",
    workspaceId: ROB_REFERRALS_WORKSPACE,
    objectId: post.id,
    channel: post.network,
    actor: opts.actor,
    request: opts.request ?? `${step[0].toUpperCase()}${step.slice(1)} ${post.network} post${post.scheduledAt ? ` for ${post.scheduledAt}` : ""}`,
    reason: opts.reason,
    of: opts.of,
    platformPostId: post.externalId || "",
    meta: opts.meta
  });
}
function robReferralsCancelInput(post, opts) {
  return {
    ...robReferralsDeskInput("scheduled", post, { actor: opts.actor }),
    action: "note",
    outcome: "info",
    request: `Cancelled by ${opts.actor}${opts.note ? `: ${opts.note.slice(0, 300)}` : ""}`,
    meta: { step: "cancelled" }
  };
}
function robFillObjectId(network) {
  return `rob-fill:${network || "all"}`;
}
function robFillDeskInputs(opts) {
  const base = { brand: "RCG", workspaceId: ROB_REFERRALS_WORKSPACE, actor: opts.actor };
  const out = opts.skipped.map(
    (s) => deskStep("fill", "skipped", {
      ...base,
      objectId: robFillObjectId(s.slot.network),
      channel: s.slot.network,
      request: `Fill (${opts.mode}) skipped the ${s.slot.network} ${s.slot.format} slot for ${s.slot.scheduledAt}`,
      reason: s.reason,
      of: "drafted",
      meta: { mode: opts.mode, format: s.slot.format, scheduledAt: s.slot.scheduledAt }
    })
  );
  const skippedNets = new Set(opts.skipped.map((s) => s.slot.network));
  for (const network of opts.networks) {
    if (skippedNets.has(network)) continue;
    const mine = opts.drafted.filter((d) => d.network === network);
    out.push(
      deskStep("fill", "drafted", {
        ...base,
        objectId: robFillObjectId(network),
        channel: network,
        request: `Fill (${opts.mode}) wrote ${mine.length} held ${network} draft${mine.length === 1 ? "" : "s"}`,
        meta: {
          mode: opts.mode,
          drafts: mine.length,
          referral: mine.filter((d) => d.source === "referral").length,
          ugc: mine.filter((d) => d.source === "ugc").length
        }
      })
    );
  }
  if (!opts.skipped.length) {
    out.push(
      deskStep("fill", "drafted", {
        ...base,
        objectId: robFillObjectId(""),
        request: `Fill (${opts.mode}) ran cleanly: ${opts.drafted.length} held draft${opts.drafted.length === 1 ? "" : "s"}`,
        meta: { mode: opts.mode, drafts: opts.drafted.length }
      })
    );
  }
  return out;
}
function robFillBlockedInput(opts) {
  return deskStep("fill", "skipped", {
    brand: "RCG",
    workspaceId: ROB_REFERRALS_WORKSPACE,
    actor: opts.actor,
    objectId: robFillObjectId(""),
    request: `Fill (${opts.mode}) wrote nothing`,
    reason: opts.reason,
    of: "drafted",
    meta: { mode: opts.mode }
  });
}
function robPoolContactsDeskInput(opts) {
  const summary = Object.entries(opts.counts).map(([k, n]) => `${n} ${k}`).join(", ") || "none";
  const what = opts.kind === "add" ? "Added or updated" : "Verified and saved";
  return {
    desk: "referrals",
    action: "note",
    outcome: "info",
    brand: "RCG",
    workspaceId: ROB_REFERRALS_WORKSPACE,
    objectId: `rob-pool:${opts.kind}`,
    actor: opts.actor,
    request: `${what} ${opts.ids.length} pool email${opts.ids.length === 1 ? "" : "s"} (${summary})${opts.errors ? `; ${opts.errors} not saved` : ""}`,
    meta: { step: `pool_${opts.kind}`, counts: opts.counts, ids: opts.ids.slice(0, 200), errors: opts.errors }
  };
}

// src/rob-native-connect.ts
import {
  LINKEDIN_HSKRGCO_SCOPES,
  OAUTH_STATE_TTL_MS,
  resolveAppCredentials,
  safeReturnPath,
  signState,
  verifyState,
  youtubeConnectScopes
} from "@hskrg/social";
var ROB_DESK_RETURN = "/staff?view=referrals";
var ALLOWED_HOSTS = /* @__PURE__ */ new Set(["hskrg.com", "www.hskrg.com", "platform.hskrg.com"]);
var ROB_CONNECT_ORIGIN = "https://hskrg.com";
var RCG_RETURN_ORIGIN = "https://robertcgregory.com";
var RCG_RETURN_PATHS = ["/staff/social/accounts"];
var RCG_ACCOUNTS_RETURN = `${RCG_RETURN_ORIGIN}/staff/social/accounts`;
function rcgReturnUrl(raw) {
  const value = typeof raw === "string" ? raw.trim() : "";
  if (!value || /[\u0000-\u001F\u007F\\]/.test(value)) return null;
  let url;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" || url.origin !== RCG_RETURN_ORIGIN || url.username || url.password || url.port) return null;
  if (!RCG_RETURN_PATHS.includes(url.pathname) || url.search || url.hash) return null;
  return `${RCG_RETURN_ORIGIN}${url.pathname}`;
}
function robSafeReturn(raw) {
  return rcgReturnUrl(raw) ?? safeReturnPath(raw, ROB_DESK_RETURN);
}
function robConnectStartUrl(channel, returnTo = RCG_ACCOUNTS_RETURN) {
  const url = new URL(`/api/staff/social/oauth/${channel}/start`, ROB_CONNECT_ORIGIN);
  url.searchParams.set("returnPath", robSafeReturn(returnTo));
  return url.toString();
}
function robConnectHostAllowed(host, env = process.env) {
  const h = host.trim().toLowerCase().split(":")[0];
  if (ALLOWED_HOSTS.has(h)) return true;
  return env.NODE_ENV !== "production" && (h === "localhost" || h === "127.0.0.1");
}
var ROB_STATE_SECRET_ENV_NAMES = [
  "STAFF_TOKEN_SECRET",
  "ACCOUNT_SESSION_SECRET",
  "HSKRG_GBP_CONNECT_SECRET",
  "CRON_SECRET"
];
function robStateSecret(env = process.env) {
  for (const name of ROB_STATE_SECRET_ENV_NAMES) {
    const v = env[name]?.trim();
    if (v) return v;
  }
  return "";
}
function robEnvState(name, env = process.env) {
  const v = env[name];
  if (v === void 0) return "missing";
  return v.trim() ? "present" : "empty";
}
var CHANNEL_ENV = {
  linkedin: { id: "LINKEDIN_CLIENT_ID", secret: "LINKEDIN_CLIENT_SECRET", label: "LinkedIn" },
  youtube: { id: "YOUTUBE_CLIENT_ID", secret: "YOUTUBE_CLIENT_SECRET", label: "YouTube" }
};
function robConnectEnvReport(env = process.env) {
  const vars = {};
  for (const c of Object.values(CHANNEL_ENV)) {
    vars[c.id] = robEnvState(c.id, env) === "present";
    vars[c.secret] = robEnvState(c.secret, env) === "present";
  }
  for (const name of ROB_STATE_SECRET_ENV_NAMES) vars[name] = robEnvState(name, env) === "present";
  return { vars, stateSecretPresent: Boolean(robStateSecret(env)) };
}
function robConnectConfigProblem(channel, env = process.env) {
  const c = CHANNEL_ENV[channel];
  const problems = [];
  for (const name of [c.id, c.secret]) {
    const st = robEnvState(name, env);
    if (st !== "present") problems.push(`${name} is ${st === "missing" ? "not set" : "set but empty"}`);
  }
  if (problems.length) return `${c.label} app credentials are not usable on this deploy: ${problems.join("; ")}.`;
  if (!robStateSecret(env)) {
    const states = ROB_STATE_SECRET_ENV_NAMES.map((n) => `${n} ${robEnvState(n, env) === "missing" ? "not set" : "empty"}`);
    return `${c.label} client credentials are present, but no connect-state signing secret is available (${states.join(", ")}).`;
  }
  return null;
}
function robCallbackUri(channel, origin) {
  return `${origin}/api/staff/social/oauth/${channel}/callback`;
}
function robLinkedInScopes() {
  return LINKEDIN_HSKRGCO_SCOPES;
}
function robYouTubeScopes(env = process.env) {
  return youtubeConnectScopes(env);
}
function robAppCredentials(channel, env = process.env) {
  return resolveAppCredentials(channel === "linkedin" ? "linkedin_main" : "google_youtube", env);
}
function signRobConnectState(input, secret, now = Date.now()) {
  const state = {
    kind: "rob-native",
    channel: input.channel,
    workspace: ROB_REFERRALS_WORKSPACE,
    email: input.email.trim().toLowerCase(),
    host: input.host.trim().toLowerCase().split(":")[0],
    returnPath: robSafeReturn(input.returnPath)
  };
  return signState(state, secret, now, OAUTH_STATE_TTL_MS);
}
function checkRobConnectState(opts) {
  if (!opts.sessionEmail) return { ok: false, reason: "signed_out" };
  const state = verifyState(opts.token, opts.secret, opts.now);
  if (!state || state.kind !== "rob-native" || state.channel !== opts.channel || state.workspace !== ROB_REFERRALS_WORKSPACE) {
    return { ok: false, reason: "invalid_state" };
  }
  const host = opts.host.trim().toLowerCase().split(":")[0];
  if (!robConnectHostAllowed(host) || state.host !== host) return { ok: false, reason: "wrong_host" };
  if (state.email !== opts.sessionEmail.trim().toLowerCase()) return { ok: false, reason: "wrong_user" };
  return { ok: true, state };
}
function robDeskUrl(origin, returnPath, params) {
  const rcg = rcgReturnUrl(returnPath);
  if (rcg) {
    const url2 = new URL(rcg);
    for (const [k, v] of Object.entries(params)) url2.searchParams.set(k, v);
    return url2;
  }
  const url = new URL(safeReturnPath(returnPath, ROB_DESK_RETURN), origin);
  if (!url.searchParams.has("view")) url.searchParams.set("view", "referrals");
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  return url;
}

// src/importers/types.ts
var CONTACT_UA = "hskrg-rob-referrals/1.0 (+https://hskrg.com; ops@hskrg.com)";
var ROBOTS_AGENT = "hskrg-rob-referrals";
function angleFor(cluster) {
  return `Your public work in ${cluster.replace(/_/g, " ")} looks like a fit for expert review work.`;
}
var str = (v) => typeof v === "string" ? v.trim() : "";
var runCursor = (now = Date.now()) => Math.floor(now / 864e5);
var cursorDate = (cursor) => new Date(cursor * 864e5).toISOString().slice(0, 10);
function rotate(list, cursor, take, maxLaps = 20) {
  if (!list.length) return { items: [], lap: 0 };
  const n = Math.min(Math.max(1, take), list.length);
  const start = Math.max(0, Math.floor(cursor)) * n;
  const items = [];
  for (let i = 0; i < n; i++) items.push(list[(start + i) % list.length]);
  return { items, lap: Math.floor(start / list.length) % Math.max(1, maxLaps) };
}
function wrappedPage(lap, perPage, total) {
  if (!(total > 0) || perPage <= 0) return null;
  const page = lap % Math.ceil(total / perPage);
  return page === lap ? null : page;
}
var pageFor = (cursor, maxPages) => Math.max(0, Math.floor(cursor)) % Math.max(1, maxPages);
var SAM_KEY_ENVS = ["SAM_GOV_API_KEY", "SAM_API_KEY"];
var samApiKey = (env) => readEnvAny(env, SAM_KEY_ENVS);
function countingFetch(fetchJson) {
  const stats = { requests: 0, failed: 0 };
  return {
    stats,
    fetchJson: async (url, init) => {
      stats.requests++;
      const out = await fetchJson(url, init).catch(() => null);
      if (out == null) stats.failed++;
      return out;
    }
  };
}

// src/importers/europepmc.ts
import { extractEmails as extractEmails2 } from "@hskrg/contracts";

// src/importers/contact.ts
import { extractEmails, robotsAllows } from "@hskrg/contracts";
var obj = (v) => v && typeof v === "object" ? v : {};
var arr = (v) => Array.isArray(v) ? v : [];
var COUNTRY_NAMES = {
  "usa": "US",
  "u.s.a": "US",
  "us": "US",
  "u.s": "US",
  "united states": "US",
  "united states of america": "US",
  "uk": "GB",
  "u.k": "GB",
  "united kingdom": "GB",
  "england": "GB",
  "scotland": "GB",
  "wales": "GB",
  "northern ireland": "GB",
  "ireland": "IE",
  "republic of ireland": "IE",
  "india": "IN",
  "canada": "CA",
  "australia": "AU",
  "new zealand": "NZ",
  "france": "FR",
  "singapore": "SG",
  "germany": "DE",
  "deutschland": "DE",
  "netherlands": "NL",
  "the netherlands": "NL",
  "spain": "ES",
  "italy": "IT",
  "portugal": "PT",
  "belgium": "BE",
  "austria": "AT",
  "switzerland": "CH",
  "sweden": "SE",
  "norway": "NO",
  "denmark": "DK",
  "finland": "FI",
  "poland": "PL",
  "greece": "GR",
  "turkey": "TR",
  "israel": "IL",
  "china": "CN",
  "pr china": "CN",
  "people's republic of china": "CN",
  "japan": "JP",
  "south korea": "KR",
  "republic of korea": "KR",
  "korea": "KR",
  "taiwan": "TW",
  "hong kong": "HK",
  "brazil": "BR",
  "mexico": "MX",
  "south africa": "ZA",
  "saudi arabia": "SA",
  "iran": "IR",
  "egypt": "EG",
  "nigeria": "NG",
  "pakistan": "PK",
  "malaysia": "MY",
  "indonesia": "ID",
  "thailand": "TH"
};
var EMAIL_TAIL = /\s*(electronic address|e-?mail)s?\s*:?.*$/i;
var EMAIL_ANYWHERE = /[^\s,;]+@[^\s,;]+/g;
function affiliationParts(affiliation) {
  return String(affiliation || "").replace(EMAIL_TAIL, "").replace(EMAIL_ANYWHERE, "").split(/[,;]/).map((p) => p.trim().replace(/\.+$/, "").trim()).filter(Boolean);
}
function countryFromAffiliation(affiliation) {
  const parts = affiliationParts(affiliation);
  for (const p of parts.slice(-2).reverse()) {
    const key = p.toLowerCase().replace(/\.$/, "").replace(/^\d[\d\s-]*\s+/, "").trim();
    if (COUNTRY_NAMES[key]) return COUNTRY_NAMES[key];
  }
  return "";
}
var ORG_STRONG = /\b(universit|institut|college|polytechnic|hochschule|academy|akadem)/i;
var ORG_WEAK = /\b(hospital|clinic|laborator|center|centre|school|foundation|agency|ministry|company|corporation|inc|ltd|llc|gmbh)\b/i;
function organizationFromAffiliation(affiliation) {
  const parts = affiliationParts(affiliation);
  return parts.find((p) => ORG_STRONG.test(p)) || parts.find((p) => ORG_WEAK.test(p)) || "";
}
var fold = (s) => s.normalize("NFKD").replace(/[^a-zA-Z]/g, "").toLowerCase();
function emailMatchesName(email, name) {
  const local = fold(String(email || "").split("@")[0] || "");
  const words = String(name || "").trim().split(/\s+/).map(fold).filter(Boolean);
  if (!local || words.length < 2) return false;
  const family = words[words.length - 1];
  const given = words[0];
  if (family.length >= 3 && local.includes(family)) return true;
  return given.length >= 3 && local.includes(given) && local.includes(family.slice(0, 1));
}
function contactBudget(ctx, now = Date.now) {
  let left = ctx.maxContacts ?? 20;
  return () => {
    if (left <= 0) return false;
    if (ctx.deadline != null && now() >= ctx.deadline) return false;
    left--;
    return true;
  };
}
var orcidRecordUrl = (orcidId) => `https://orcid.org/${orcidId}`;
function orcidIdOf(v) {
  const m = str(v).match(/\d{4}-\d{4}-\d{4}-\d{3}[\dX]/i);
  return m ? m[0].toUpperCase() : "";
}
async function orcidPerson(orcidId, ctx) {
  const data = await ctx.fetchJson(`https://pub.orcid.org/v3.0/${orcidId}/person`, {
    headers: { accept: "application/json", "user-agent": CONTACT_UA }
  });
  if (!data) return null;
  const d = obj(data);
  const emails = arr(obj(d.emails).email).map((e) => str(obj(e).email).toLowerCase()).filter((e) => extractEmails(e).length === 1);
  const country = str(obj(obj(arr(obj(d.addresses).address)[0]).country).value).toUpperCase().slice(0, 2);
  const urls = arr(obj(d["researcher-urls"])["researcher-url"]).map((u) => str(obj(obj(u).url).value)).filter((u) => /^https?:\/\//i.test(u));
  return { emails, country, urls };
}
var SKIP_HOSTS = /(^|\.)(orcid\.org|linkedin\.com|twitter\.com|x\.com|facebook\.com|instagram\.com|researchgate\.net|academia\.edu|google\.com|youtube\.com|github\.com|scopus\.com|webofscience\.com|publons\.com|clarivate\.com)$/i;
async function profilePageEmail(url, personName, ctx) {
  if (!ctx.fetchText) return null;
  let u;
  try {
    u = new URL(url);
  } catch {
    return null;
  }
  if (!/^https?:$/.test(u.protocol) || !u.hostname.includes(".") || SKIP_HOSTS.test(u.hostname)) return null;
  const robots = await ctx.fetchText(`${u.origin}/robots.txt`);
  if (!robots) return null;
  if (robots.ok) {
    if (!robotsAllows(robots.text, u.pathname || "/", ROBOTS_AGENT)) return null;
  } else if (robots.status !== 404) return null;
  const page = await ctx.fetchText(u.toString());
  if (!page?.ok) return null;
  const email = extractEmails(page.text.slice(0, 6e5)).find((e) => emailMatchesName(e, personName));
  return email ? { email, emailSourceUrl: u.toString() } : null;
}
async function orcidContact(orcidId, personName, ctx, opts = {}) {
  const person = await orcidPerson(orcidId, ctx);
  if (!person) return null;
  if (person.emails[0]) return { email: person.emails[0], emailSourceUrl: orcidRecordUrl(orcidId), country: person.country };
  for (const url of person.urls.slice(0, opts.pages ?? 2)) {
    const hit = await profilePageEmail(url, personName, ctx);
    if (hit) return { ...hit, country: person.country };
  }
  return { country: person.country };
}

// src/importers/europepmc.ts
var API = "https://www.ebi.ac.uk/europepmc/webservices/rest/search";
var EUROPEPMC_QUERIES = [
  { cluster: "education_assessment", q: '"educational assessment" OR "educational measurement" OR psychometrics OR "formative assessment"' },
  { cluster: "aerospace_cnc", q: '"CNC machining" OR "computer numerical control" OR "aerospace manufacturing"' },
  { cluster: "autodesk_fusion_cam", q: '"computer-aided manufacturing" OR "toolpath"' }
];
var EUROPEPMC_LAG_DAYS = 14;
var EUROPEPMC_WINDOW_DAYS = 3;
var pubmedUrl = (pmid) => `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`;
var obj2 = (v) => v && typeof v === "object" ? v : {};
var arr2 = (v) => Array.isArray(v) ? v : [];
function europePmcWindow(cursor) {
  const to = cursor - EUROPEPMC_LAG_DAYS;
  return { from: cursorDate(to - (EUROPEPMC_WINDOW_DAYS - 1)), to: cursorDate(to) };
}
var europepmc = {
  source: { id: "europepmc", band: "research" },
  async run({ fetchJson, perQuery, cursor }) {
    const { from, to } = europePmcWindow(cursor);
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    for (const { cluster, q } of EUROPEPMC_QUERIES) {
      const query = `(${q}) AND FIRST_PDATE:[${from} TO ${to}] AND SRC:MED`;
      const url = `${API}?query=${encodeURIComponent(query)}&resultType=core&format=json&pageSize=${Math.min(Math.max(perQuery, 25), 100)}`;
      const data = await fetchJson(url, { headers: { accept: "application/json", "user-agent": CONTACT_UA } });
      let taken = 0;
      for (const r of arr2(obj2(obj2(data).resultList).result)) {
        const paper = obj2(r);
        const pmid = str(paper.pmid);
        if (!/^\d+$/.test(pmid)) continue;
        for (const a of arr2(obj2(paper.authorList).author)) {
          if (taken >= perQuery) break;
          const author = obj2(a);
          const name = `${str(author.firstName)} ${str(author.lastName)}`.trim();
          if (!str(author.firstName) || !str(author.lastName)) continue;
          const affiliation = arr2(obj2(author.authorAffiliationDetailsList).authorAffiliation).map((x) => str(obj2(x).affiliation)).find((x) => x.includes("@"));
          if (!affiliation) continue;
          const email = extractEmails2(affiliation)[0];
          if (!email || seen.has(email)) continue;
          seen.add(email);
          const orcid2 = str(obj2(author.authorId).type).toUpperCase() === "ORCID" ? orcidIdOf(obj2(author.authorId).value) : "";
          out.push({
            skillCluster: cluster,
            payoutTier: clusterTier(cluster),
            companyName: organizationFromAffiliation(affiliation),
            contactName: name,
            role: "Researcher",
            country: countryFromAffiliation(affiliation),
            email,
            emailSourceUrl: pubmedUrl(pmid),
            // One row per person: their ORCID record when the paper gives it, else the paper plus their name.
            sourceUrl: orcid2 ? orcidRecordUrl(orcid2) : `${pubmedUrl(pmid)}#${encodeURIComponent(name)}`,
            sourceTag: "europepmc",
            outreachAngle: angleFor(cluster)
          });
          taken++;
        }
      }
    }
    return out;
  }
};

// src/importers/openalex.ts
var API2 = "https://api.openalex.org";
var OPENALEX_QUERIES = [
  { cluster: "education_assessment", q: "educational assessment learning measurement" },
  { cluster: "aerospace_cnc", q: "aerospace CNC machining" },
  { cluster: "senior_researcher", q: "systematic review" },
  { cluster: "education_assessment", q: "psychometrics educational testing" },
  { cluster: "autodesk_fusion_cam", q: "computer aided manufacturing toolpath" },
  { cluster: "senior_researcher", q: "randomized controlled trial" }
];
var OPENALEX_PER_RUN = 3;
var OPENALEX_MAX_PAGES = 40;
var OPENALEX_MIN_CITATIONS = 50;
var obj3 = (v) => v && typeof v === "object" ? v : {};
var arr3 = (v) => Array.isArray(v) ? v : [];
var openalex = {
  source: { id: "openalex", band: "research" },
  async run(ctx) {
    const { fetchJson, env, perQuery, cursor } = ctx;
    const mailto = encodeURIComponent(env.OPENALEX_MAILTO || "ops@hskrg.com");
    const key = str(env.OPENALEX_API_KEY) ? `&api_key=${encodeURIComponent(str(env.OPENALEX_API_KEY))}` : "";
    const { items, lap } = rotate(OPENALEX_QUERIES, cursor, OPENALEX_PER_RUN, OPENALEX_MAX_PAGES);
    const mayLookUp = contactBudget(ctx);
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    for (const { cluster, q } of items) {
      const pageUrl = (page) => `${API2}/works?search=${encodeURIComponent(q)}&filter=cited_by_count:%3E${OPENALEX_MIN_CITATIONS},type:article&sort=cited_by_count:desc&select=id,authorships&per-page=${perQuery}&page=${page + 1}&mailto=${mailto}${key}`;
      let data = await fetchJson(pageUrl(lap), { headers: { "user-agent": CONTACT_UA } });
      const wrap = data && !data.results?.length ? wrappedPage(lap, perQuery, Number(data.meta?.count) || 0) : null;
      if (wrap != null) data = await fetchJson(pageUrl(wrap), { headers: { "user-agent": CONTACT_UA } });
      for (const work of data?.results ?? []) {
        const authorships = arr3(work.authorships).map(obj3);
        const picks = [authorships[authorships.length - 1], ...authorships.filter((a) => a.is_corresponding === true)].filter(Boolean);
        for (const a of picks) {
          const author = obj3(a.author);
          const name = str(author.display_name);
          const id = str(author.id);
          if (!name || !id || seen.has(id)) continue;
          seen.add(id);
          const inst = obj3(arr3(a.institutions)[0]);
          const row = {
            skillCluster: cluster,
            payoutTier: clusterTier(cluster),
            companyName: str(inst.display_name),
            contactName: name,
            role: "Researcher",
            country: str(inst.country_code).toUpperCase().slice(0, 2),
            sourceUrl: id,
            sourceTag: "openalex",
            outreachAngle: angleFor(cluster)
          };
          const orcid2 = orcidIdOf(author.orcid);
          if (orcid2 && mayLookUp()) {
            const c = await orcidContact(orcid2, name, ctx, { pages: 1 });
            if (c?.email) {
              row.email = c.email;
              row.emailSourceUrl = c.emailSourceUrl;
            }
            if (!row.country && c?.country) row.country = c.country;
          }
          out.push(row);
        }
      }
    }
    return out;
  }
};

// src/importers/orcid.ts
var API3 = "https://pub.orcid.org/v3.0/expanded-search/";
var ORCID_QUERIES = [
  { cluster: "education_assessment", q: 'keyword:"educational assessment"' },
  { cluster: "senior_researcher", q: 'keyword:"principal investigator"' },
  { cluster: "education_assessment", q: "keyword:psychometrics" },
  { cluster: "aerospace_cnc", q: "keyword:machining" },
  { cluster: "saas_contracts", q: 'keyword:"contract law"' },
  { cluster: "federal_procurement", q: 'keyword:"public procurement"' },
  { cluster: "education_assessment", q: 'keyword:"educational measurement"' },
  { cluster: "aerospace_cnc", q: 'keyword:"aerospace engineering"' },
  { cluster: "investment_funds", q: 'keyword:"securities law"' },
  { cluster: "humanitarian_aid", q: 'keyword:"humanitarian aid"' },
  { cluster: "education_assessment", q: 'keyword:"formative assessment"' },
  { cluster: "autodesk_fusion_cam", q: 'keyword:"computer-aided manufacturing"' },
  { cluster: "transactional", q: 'keyword:"commercial law"' },
  { cluster: "intelligence_analyst", q: 'keyword:"intelligence analysis"' },
  { cluster: "senior_researcher", q: 'keyword:"professor emeritus"' },
  { cluster: "in_house_counsel", q: 'keyword:"corporate law"' }
];
var ORCID_PUBLIC_EMAIL = "email:*@*";
var ORCID_PER_RUN = 4;
var ORCID_MAX_PAGES = 20;
var orcid = {
  source: { id: "orcid", band: ["research", "legal", "federal"] },
  async run(ctx) {
    const { fetchJson, perQuery, cursor, band } = ctx;
    const queries = ORCID_QUERIES.filter((q) => !band || band === "all" || SPECIALIST_CLUSTERS[q.cluster].band === band);
    const { items, lap } = rotate(queries, cursor, ORCID_PER_RUN, ORCID_MAX_PAGES);
    const mayLookUp = contactBudget(ctx);
    const out = [];
    for (const { cluster, q } of items) {
      const pageUrl = (page) => `${API3}?q=${encodeURIComponent(`${ORCID_PUBLIC_EMAIL} AND ${q}`)}&rows=${perQuery}&start=${page * perQuery}`;
      const headers = { accept: "application/json", "user-agent": CONTACT_UA };
      let data = await fetchJson(pageUrl(lap), { headers });
      const wrap = data && !data["expanded-result"]?.length ? wrappedPage(lap, perQuery, Number(data["num-found"]) || 0) : null;
      if (wrap != null) data = await fetchJson(pageUrl(wrap), { headers });
      for (const r of data?.["expanded-result"] ?? []) {
        const id = orcidIdOf(r["orcid-id"]);
        const name = `${str(r["given-names"])} ${str(r["family-names"])}`.trim();
        if (!id || !name) continue;
        const inst = r["institution-name"]?.[0];
        const email = (r.email ?? []).map((e) => str(e).toLowerCase()).find((e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e));
        const person = mayLookUp() ? await orcidPerson(id, ctx) : null;
        out.push({
          skillCluster: cluster,
          payoutTier: clusterTier(cluster),
          companyName: str(inst),
          contactName: name,
          role: SPECIALIST_CLUSTERS[cluster].band === "research" ? "Researcher" : "Specialist",
          country: person?.country || "",
          ...email ? { email, emailSourceUrl: orcidRecordUrl(id) } : {},
          sourceUrl: orcidRecordUrl(id),
          sourceTag: "orcid",
          outreachAngle: angleFor(cluster)
        });
      }
    }
    return out;
  }
};

// src/importers/public-directories.ts
var BLOCKED_DIRECTORIES = [
  { id: "edgar-counsel", band: "legal", blocked: "removed (PLAT-875): SEC full-text search returns the filing company, not a named person, so its rows were never experts" },
  { id: "state-bar-directories", band: "legal", blocked: "no documented bulk API; terms forbid harvesting or login required. Confirm per state before enabling" },
  { id: "law-firm-team-pages", band: "legal", blocked: "waiting on Rob: crawl only where the site robots file allows" },
  { id: "veteran-federal-association-portals", band: "federal", blocked: "membership portals and logins" },
  { id: "think-tank-rosters", band: "federal", blocked: "no public dump or API confirmed" },
  { id: "aerospace-cad-trade-rosters", band: "research", blocked: "no freely downloadable or API-backed roster confirmed" }
];
var publicDirectories = BLOCKED_DIRECTORIES.map((source) => ({ source, run: async () => [] }));

// src/importers/sam-federal.ts
var API4 = "https://api.sam.gov/entity-information/v3/entities";
var SAM_FEDERAL_NAICS = ["541611", "541990", "541618", "541690"];
var SAM_MAX_PAGES = 50;
var obj4 = (v) => v && typeof v === "object" ? v : {};
var samFederal = {
  source: { id: "sam-federal", band: "federal", requiresEnv: SAM_KEY_ENVS },
  async run({ fetchJson, env, perQuery, cursor }) {
    const key = encodeURIComponent(samApiKey(env));
    const { items, lap } = rotate(SAM_FEDERAL_NAICS, cursor, 1, SAM_MAX_PAGES);
    const url = `${API4}?api_key=${key}&registrationStatus=A&primaryNaicsCode=${items[0]}&samRegistered=Yes&includeSections=entityRegistration,coreData,pointsOfContact&page=${pageFor(lap, SAM_MAX_PAGES)}&size=${Math.min(perQuery, 10)}`;
    const data = await fetchJson(url, { headers: { "user-agent": CONTACT_UA } });
    const out = [];
    for (const e of data?.entityData ?? []) {
      const reg = obj4(e.entityRegistration);
      const pocs = obj4(e.pointsOfContact);
      const poc = [obj4(pocs.governmentBusinessPOC), obj4(pocs.electronicBusinessPOC)].find((p) => str(p.firstName) && str(p.lastName));
      const company = str(reg.legalBusinessName);
      const uei = str(reg.ueiSAM);
      if (!company || !uei || !poc) continue;
      out.push({
        skillCluster: "federal_procurement",
        payoutTier: clusterTier("federal_procurement"),
        companyName: company,
        contactName: `${str(poc.firstName)} ${str(poc.lastName)}`,
        role: str(poc.title) || "Federal contractor",
        country: str(obj4(obj4(e.coreData).physicalAddress).countryCode).toUpperCase().slice(0, 2),
        sourceUrl: `https://sam.gov/entity/${uei}`,
        sourceTag: "sam-federal",
        outreachAngle: angleFor("federal_procurement")
      });
    }
    return out;
  }
};

// src/importers/index.ts
var SPECIALIST_IMPORTERS = [europepmc, orcid, openalex, samFederal, ...publicDirectories];
async function runExpertImporters(opts) {
  const bucket = opts.bucket ?? "specialists";
  if (bucket === "volume") {
    const reason = opts.volumeOptIn ? "no volume importers are implemented" : "volume bucket is off by default";
    return { rows: [], reports: [{ id: "volume", status: "skipped", reason }], dropped: 0 };
  }
  const { run, reports } = planSources(
    SPECIALIST_IMPORTERS.map((i) => i.source),
    opts.band ?? "all",
    opts.env
  );
  const byId = new Map(SPECIALIST_IMPORTERS.map((i) => [i.source.id, i]));
  const collected = [];
  for (const s of run) {
    const r = reports.find((x) => x.id === s.id);
    const counted = countingFetch(opts.fetchJson);
    try {
      const rows = await byId.get(s.id).run({
        fetchJson: counted.fetchJson,
        env: opts.env,
        perQuery: opts.perQuery ?? 25,
        cursor: opts.cursor ?? runCursor(),
        band: opts.band ?? "all",
        fetchText: opts.fetchText,
        deadline: opts.deadline,
        maxContacts: opts.maxContacts
      });
      collected.push(...rows);
      r.rows = rows.length;
    } catch (e) {
      r.status = "skipped";
      r.reason = `error: ${e instanceof Error ? e.message : "unknown"}`;
    }
    r.requests = counted.stats.requests;
    r.failed = counted.stats.failed;
    if (r.status === "run" && counted.stats.failed) {
      r.reason = `${counted.stats.failed} of ${counted.stats.requests} requests got no answer (HTTP error, rate limit or timeout)`;
    }
  }
  const { kept, dropped } = admitExperts(collected, { bucket: "specialists", requirePerson: true });
  return { rows: opts.limit ? kept.slice(0, opts.limit) : kept, reports, dropped: dropped.length };
}

// src/importers/company-rules.ts
var HEADCOUNT_FLOOR = { defunct_data: 30, enterprise_data: 30, video_data: 3 };
var BLOCKED_COUNTRIES = ["DE", "NL"];
var WESTERN_COUNTRIES = [
  "US",
  "CA",
  "GB",
  "IE",
  "AU",
  "NZ",
  "FR",
  "ES",
  "IT",
  "PT",
  "BE",
  "AT",
  "CH",
  "LU",
  "SE",
  "NO",
  "DK",
  "FI",
  "IS"
];
var PHYSICAL_WORK_NAICS_PREFIXES = ["23", "31", "32", "33", "42", "44", "45", "48", "49", "56", "62", "72", "81"];
function admitCompany(c) {
  if (!c.companyName.trim() || !c.sourceUrl.trim()) return { ok: false, reason: "missing name or source URL" };
  const country = (c.country || "").trim().toUpperCase();
  if (BLOCKED_COUNTRIES.includes(country)) return { ok: false, reason: `country ${country} is never emailed` };
  if (country === "GB" && c.soleTrader) return { ok: false, reason: "UK sole trader" };
  if (c.program === "defunct_data" && c.status !== "defunct") return { ok: false, reason: "defunct program needs a closed entity" };
  if (c.program !== "defunct_data" && c.status !== "active") return { ok: false, reason: "program needs an active company" };
  if (c.program === "enterprise_data" && country && !WESTERN_COUNTRIES.includes(country)) {
    return { ok: false, reason: `country ${country} is outside US and Western markets` };
  }
  if (c.program === "video_data" && c.naics && !PHYSICAL_WORK_NAICS_PREFIXES.some((p) => c.naics.startsWith(p))) {
    return { ok: false, reason: `NAICS ${c.naics} is not hands-on physical work` };
  }
  if (c.headcount != null && c.headcount < HEADCOUNT_FLOOR[c.program]) {
    return { ok: false, reason: `headcount ${c.headcount} under ${HEADCOUNT_FLOOR[c.program]}` };
  }
  return { ok: true };
}
var ANGLE = {
  defunct_data: "Records and process documentation from a company that has closed can still be put to use through a data partnership.",
  enterprise_data: "Process and documentation heavy operations can contribute to a data partnership.",
  video_data: "Day-to-day hands-on work can be recorded as footage for a data collection partnership."
};
function toPoolInput(c) {
  const hasContact = Boolean(c.contactName?.trim() || c.contactTitle?.trim());
  return {
    poolType: "company",
    program: c.program,
    companyName: c.companyName.trim(),
    companyStatus: c.status,
    estimatedHeadcount: c.headcount != null ? `${c.headcount}+` : "unverified",
    location: c.location || "",
    country: (c.country || "").toUpperCase(),
    soleTrader: Boolean(c.soleTrader),
    contactName: c.contactName || "",
    contactTitle: c.contactTitle || "",
    status: hasContact ? "contact_mapped" : "sourced",
    source: c.sourceTag,
    sourceUrl: c.sourceUrl,
    sourceTag: c.sourceTag,
    outreachAngle: ANGLE[c.program]
  };
}

// src/importers/company-sources.ts
var obj5 = (v) => v && typeof v === "object" ? v : {};
var arr4 = (v) => Array.isArray(v) ? v : [];
var hdr = { headers: { "user-agent": CONTACT_UA } };
var OPENCORPORATES_MAX_PAGES = 30;
var OC = "https://api.opencorporates.com/v0.4/companies/search";
function ocRows(data, program, status, cap) {
  const out = [];
  for (const item of arr4(obj5(obj5(data).results).companies).slice(0, cap)) {
    const c = obj5(obj5(item).company);
    const name = str(c.name);
    const url = str(c.opencorporates_url);
    const jur = str(c.jurisdiction_code).toLowerCase();
    if (!name || !url) continue;
    out.push({
      program,
      companyName: name,
      status,
      location: str(c.registered_address_in_full),
      country: jur.split("_")[0].toUpperCase(),
      contactTitle: "Registered officer (see source)",
      sourceUrl: url,
      sourceTag: "opencorporates"
    });
  }
  return out;
}
var openCorporates = {
  id: "opencorporates",
  programs: ["defunct_data", "video_data"],
  requiresEnv: "OPENCORPORATES_API_KEY",
  async run({ fetchJson, env, perQuery, cursor = 0 }) {
    const tok = `&api_token=${encodeURIComponent(env.OPENCORPORATES_API_KEY || "")}`;
    const n = Math.min(perQuery, 30);
    const page = pageFor(cursor, OPENCORPORATES_MAX_PAGES) + 1;
    const dissolved = await fetchJson(`${OC}?q=&inactive=true&current_status=Dissolved&country_code=us&per_page=${n}&page=${page}${tok}`, hdr);
    const active = await fetchJson(`${OC}?q=contractor&inactive=false&country_code=us&per_page=${n}&page=${page}${tok}`, hdr);
    return [...ocRows(dissolved, "defunct_data", "defunct", n), ...ocRows(active, "video_data", "active", n)];
  }
};
var EFTS = "https://efts.sec.gov/LATEST/search-index";
var EDGAR_DEREG_QUERIES = [
  { q: '"plan of liquidation" dissolution', forms: "15-12G,15-12B,15-15D" },
  { q: '"plan of dissolution"', forms: "8-K" },
  { q: '"plan of liquidation and dissolution"', forms: "8-K,DEF 14A" },
  { q: '"certificate of dissolution"', forms: "8-K" }
];
var EDGAR_WINDOW_DAYS = 45;
var edgarDeregistrations = {
  id: "edgar-deregistrations",
  programs: ["defunct_data"],
  async run({ fetchJson, perQuery, cursor = 0 }) {
    const { items, lap } = rotate(EDGAR_DEREG_QUERIES, cursor, 1, 12);
    const end = cursor - lap * EDGAR_WINDOW_DAYS;
    const range = cursor > 0 ? `&dateRange=custom&startdt=${cursorDate(end - EDGAR_WINDOW_DAYS)}&enddt=${cursorDate(end)}` : "";
    const data = await fetchJson(`${EFTS}?q=${encodeURIComponent(items[0].q)}&forms=${encodeURIComponent(items[0].forms)}${range}`, hdr);
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    for (const h of arr4(obj5(obj5(data).hits).hits).slice(0, perQuery)) {
      const src = obj5(obj5(h)._source);
      const name = str(arr4(src.display_names)[0]).replace(/\s*\(CIK[^)]*\)\s*$/i, "");
      const cik = str(arr4(src.ciks)[0]);
      if (!name || !cik || seen.has(cik)) continue;
      seen.add(cik);
      out.push({
        program: "defunct_data",
        companyName: name,
        status: "defunct",
        country: "US",
        contactTitle: "Former officer (see filing)",
        sourceUrl: `https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=${cik}`,
        sourceTag: "edgar-deregistrations"
      });
    }
    return out;
  }
};
var SAM = "https://api.sam.gov/entity-information/v3/entities";
var SAM_QUERIES = [
  { program: "enterprise_data", naics: "493110" },
  { program: "video_data", naics: "238220" },
  { program: "enterprise_data", naics: "561110" },
  { program: "video_data", naics: "561720" }
];
var SAM_COMPANY_MAX_PAGES = 50;
var samGov = {
  id: "sam-gov",
  programs: ["enterprise_data", "video_data"],
  requiresEnv: SAM_KEY_ENVS,
  async run({ fetchJson, env, perQuery, cursor = 0 }) {
    const key = encodeURIComponent(samApiKey(env));
    const out = [];
    const { items, lap } = rotate(SAM_QUERIES, cursor, 2, SAM_COMPANY_MAX_PAGES);
    for (const q of items) {
      const data = await fetchJson(
        `${SAM}?api_key=${key}&registrationStatus=A&samRegistered=Yes&primaryNaicsCode=${q.naics}&includeSections=entityRegistration,coreData,pointsOfContact&page=${lap}&size=${Math.min(perQuery, 10)}`,
        hdr
      );
      for (const e of arr4(obj5(data).entityData)) {
        const reg = obj5(obj5(e).entityRegistration);
        const addr = obj5(obj5(obj5(e).coreData).physicalAddress);
        const poc = obj5(obj5(obj5(e).pointsOfContact).governmentBusinessPOC);
        const name = str(reg.legalBusinessName);
        const uei = str(reg.ueiSAM);
        if (!name || !uei) continue;
        out.push({
          program: q.program,
          companyName: name,
          status: "active",
          naics: q.naics,
          location: [str(addr.city), str(addr.stateOrProvinceCode)].filter(Boolean).join(", "),
          country: str(addr.countryCode).slice(0, 2),
          contactName: [str(poc.firstName), str(poc.lastName)].filter(Boolean).join(" "),
          contactTitle: str(poc.title),
          sourceUrl: `https://sam.gov/entity/${uei}`,
          sourceTag: "sam-gov"
        });
      }
    }
    return out;
  }
};
var COURTLISTENER_WINDOW_DAYS = 7;
var courtListenerRecap = {
  id: "courtlistener-recap",
  programs: ["defunct_data"],
  requiresEnv: "COURTLISTENER_TOKEN",
  async run({ fetchJson, env, perQuery, cursor = 0 }) {
    const headers = { "user-agent": CONTACT_UA, authorization: `Token ${env.COURTLISTENER_TOKEN}` };
    const window = cursor > 0 ? `&filed_after=${cursorDate(cursor - COURTLISTENER_WINDOW_DAYS)}&filed_before=${cursorDate(cursor)}` : "";
    const data = await fetchJson(
      `https://www.courtlistener.com/api/rest/v4/search/?type=r&q=${encodeURIComponent('"Chapter 7" liquidation')}&order_by=dateFiled+desc${window}`,
      { headers }
    );
    const out = [];
    for (const r of arr4(obj5(data).results).slice(0, perQuery)) {
      const row = obj5(r);
      const name = str(row.caseName).replace(/,?\s+(Debtor|Debtors)\b.*$/i, "");
      const path = str(row.docket_absolute_url);
      if (!name || !path) continue;
      out.push({
        program: "defunct_data",
        companyName: name,
        status: "defunct",
        country: "US",
        contactTitle: "Trustee or former officer (see docket)",
        sourceUrl: `https://www.courtlistener.com${path}`,
        sourceTag: "courtlistener-recap"
      });
    }
    return out;
  }
};
var COMPANY_SOURCES = [openCorporates, edgarDeregistrations, samGov, courtListenerRecap];

// src/importers/company-runner.ts
var UNCOVERED_SOURCES = [
  { id: "osha-dol", reason: "OSHA/DOL establishment datasets are bulk files; none is configured yet" },
  { id: "state-sos-bulk", reason: "State SoS portals need a login or forbid bulk use; skipped, no login scraping" },
  { id: "osm-trade-rosters", reason: "OSM and trade rosters are not wired into the company importers yet" }
];
async function runCompanyImporters(opts) {
  const want = opts.program ?? "all";
  const kept = [];
  const dropped = [];
  const reports = [];
  for (const s of COMPANY_SOURCES) {
    if (want !== "all" && !s.programs.includes(want)) continue;
    const missing = s.requiresEnv ? missingEnvReason(opts.env, s.requiresEnv) : null;
    if (missing) {
      reports.push({ id: s.id, status: "skipped", reason: missing });
      continue;
    }
    const counted = countingFetch(opts.fetchJson);
    try {
      const rows = await s.run({ ...opts, fetchJson: counted.fetchJson, cursor: opts.cursor ?? runCursor() });
      let n = 0;
      for (const r of rows) {
        if (want !== "all" && r.program !== want) continue;
        const v = admitCompany(r);
        if (v.ok) {
          kept.push(r);
          n++;
        } else dropped.push({ name: r.companyName, reason: v.reason });
      }
      const { requests, failed } = counted.stats;
      reports.push({
        id: s.id,
        status: "ran",
        rows: n,
        requests,
        failed,
        // A source that ran and got nothing back says so, instead of looking like "0 new companies".
        ...failed ? { reason: `${failed} of ${requests} requests got no answer (HTTP error, rate limit or timeout)` } : {}
      });
    } catch (e) {
      reports.push({ id: s.id, status: "skipped", reason: `error: ${e instanceof Error ? e.message : "unknown"}` });
    }
  }
  for (const u of UNCOVERED_SOURCES) reports.push({ id: u.id, status: "skipped", reason: u.reason });
  return { rows: opts.limit ? kept.slice(0, opts.limit) : kept, dropped, reports };
}

// src/importers/result-log.ts
function sourcingResultLine(cron, r) {
  const skipped = (r.reports ?? []).filter((x) => x.status === "skipped").map((x) => ({ id: x.id, reason: x.reason ?? "" }));
  const failing = (r.reports ?? []).filter((x) => x.status !== "skipped" && x.failed).map((x) => ({ id: x.id, failed: x.failed, requests: x.requests ?? 0 }));
  const bySource = (r.reports ?? []).filter((x) => x.status !== "skipped" && x.rows != null).map((x) => ({ id: x.id, rows: x.rows }));
  return `[rr-sourcing] ${JSON.stringify({
    cron,
    ok: r.ok,
    upserted: r.upserted ?? 0,
    dropped: r.dropped ?? 0,
    skipped,
    ...r.added != null ? { added: r.added } : {},
    ...r.duplicateAddress ? { duplicateAddress: r.duplicateAddress } : {},
    ...bySource.length ? { bySource } : {},
    ...failing.length ? { failing } : {},
    ...r.error ? { error: r.error } : {}
  })}`;
}
function errorCode(err) {
  const code = err?.code;
  if (typeof code === "string" && code) return code;
  return err instanceof Error ? err.name : "unknown";
}

// src/company-posts.ts
var HOOK_MAX = 120;
var CAPTION_MAX = 3e3;
var SPACING_DAYS = 3;
function parseCompanyPosts(markdown) {
  const out = [];
  for (const part of markdown.split(/^## Post /m).slice(1)) {
    const head = part.match(/^(\d+):\s*(.+)$/m);
    const overlay = part.match(/\*\*Overlay headline:\*\*\s*(.+)$/m)?.[1]?.trim() || "";
    const caption = part.match(/```[^\n]*\n([\s\S]*?)\n```/)?.[1]?.trim() || "";
    if (!head || !caption) continue;
    out.push({ n: Number(head[1]), title: head[2].trim(), overlay, caption, hook: caption.split("\n")[0].trim() });
  }
  return out;
}
function companyPostProblems(post) {
  const problems = referralCopyProblems(post.caption);
  if (post.hook.length > HOOK_MAX) problems.push(`Hook is over ${HOOK_MAX} characters.`);
  if (post.caption.length > CAPTION_MAX) problems.push(`Caption is over ${CAPTION_MAX} characters.`);
  if (post.overlay && !isTitleCase(post.overlay)) problems.push("Overlay headline needs Title Case.");
  return problems.map((p) => `Post ${post.n}: ${p}`);
}
function companyPostSchedule(index, from = /* @__PURE__ */ new Date()) {
  const d = new Date(from);
  d.setUTCDate(d.getUTCDate() + 1 + index * SPACING_DAYS);
  d.setUTCHours(14, 0, 0, 0);
  return d.toISOString();
}

// src/rob-fill.ts
import { brandNameCount, descriptionWords, hasChapterLines, normalizeQueuedCaption, youtubeCaptionTitleProblem, youtubeChapterLines } from "@hskrg/social";

// src/rob-social-voice.ts
var RCG_VOICE_DIRECTION = [
  "Write as Rob Gregory, one person, in the first person singular: I, my, me.",
  "Never write we, our, ours, us or ourselves; never refer to Rob in the third person.",
  "Plain, warm and specific; no hype, no income or job promises."
];
var QUOTED = /"[^"\n]*"|“[^”\n]*”/g;
var PLURAL = /\b(?:[Ww]e(?:['’](?:re|ve|ll|d))?|[Oo]urs?|[Oo]urselves|us|Us)\b/;
var THIRD_PERSON = /\b(?:Rob(?:ert)?(?:\s+C\.?)?(?:\s+Gregory)?)\s+(?:is|has|thinks|believes|recommends|says|helps|offers|shares|knows|wants)\b/;
function unquoted(text) {
  return String(text || "").replace(QUOTED, " ");
}
function rcgSocialVoiceProblems(text) {
  const t = unquoted(text);
  const out = [];
  const plural = t.match(PLURAL);
  if (plural) out.push(`RCG copy is first person singular: use I, my or me, never "${plural[0]}".`);
  const third = t.match(THIRD_PERSON);
  if (third) out.push(`RCG copy is Rob speaking: write "I", not "${third[0]}".`);
  return out;
}
var SWAPS = [
  [/\bwe['’]re\b/g, "I'm"],
  [/\bWe['’]re\b/g, "I'm"],
  [/\bwe['’]ve\b/g, "I've"],
  [/\bWe['’]ve\b/g, "I've"],
  [/\bwe['’]ll\b/g, "I'll"],
  [/\bWe['’]ll\b/g, "I'll"],
  [/\bwe['’]d\b/g, "I'd"],
  [/\bWe['’]d\b/g, "I'd"],
  [/\bwe are\b/g, "I am"],
  [/\bWe are\b/g, "I am"],
  [/\bwe were\b/g, "I was"],
  [/\bWe were\b/g, "I was"],
  [/\bourselves\b/g, "myself"],
  [/\bOurselves\b/g, "Myself"],
  [/\bours\b/g, "mine"],
  [/\bOurs\b/g, "Mine"],
  [/\bour\b/g, "my"],
  [/\bOur\b/g, "My"],
  [/\bwe\b/g, "I"],
  [/\bWe\b/g, "I"],
  [/\bUs\b(?![.A-Z])/g, "Me"],
  [/\bus\b/g, "me"]
];
function rcgFirstPersonFix(text) {
  const src = String(text || "");
  const parts = [];
  let last = 0;
  for (const m of src.matchAll(QUOTED)) {
    parts.push(swap(src.slice(last, m.index)), m[0]);
    last = (m.index || 0) + m[0].length;
  }
  parts.push(swap(src.slice(last)));
  const out = parts.join("");
  return { text: out, changed: out !== src };
}
function swap(s) {
  let t = s;
  for (const [re, to] of SWAPS) t = t.replace(re, to);
  return t;
}
function rcgVoiceGate(text) {
  const first = rcgSocialVoiceProblems(text);
  if (!first.length) return { ok: true, text, fixed: false };
  const fixed = rcgFirstPersonFix(text);
  const again = rcgSocialVoiceProblems(fixed.text);
  if (!again.length) return { ok: true, text: fixed.text, fixed: true };
  return { ok: false, problems: again };
}

// src/rob-fill.ts
var RCG_PACKAGE_VERSION = "0.4.2";
var ROB_FILL_MAX_WEEKS = 4;
var ROB_FILL_DEFAULT_WEEKS = 2;
var ROB_FILL_DEFAULT_UGC_PERCENT = 50;
var ROB_FILL_LANES = [
  { network: "linkedin", format: "image", weekdays: [1, 3, 5], time: "09:30" },
  { network: "facebook", format: "image", weekdays: [2, 4, 6], time: "10:00" },
  // PLAT-559: Facebook 1 video and Instagram 2 Reels a week, on days the image lane does not use
  // (PLAT-642 shared rule: one post per channel per New York day, any format).
  { network: "facebook", format: "short", weekdays: [5], time: "17:00" },
  { network: "instagram", format: "image", weekdays: [2, 4, 6], time: "12:00" },
  { network: "instagram", format: "short", weekdays: [1, 3], time: "17:00" },
  { network: "tiktok", format: "short", weekdays: [2, 4, 6], time: "18:00" },
  { network: "youtube", format: "short", weekdays: [1, 3, 5], time: "12:00" },
  { network: "youtube", format: "long", weekdays: [6], time: "11:00" }
];
var CLOSED = /* @__PURE__ */ new Set(["cancelled", "canceled"]);
var PENDING = /* @__PURE__ */ new Set(["held", "scheduled", "publishing", "failed"]);
function ymdAdd(ymd, days) {
  const d = /* @__PURE__ */ new Date(`${ymd}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}
function laneOf(p) {
  if (p.network === "youtube") return p.format === "long" ? "long" : "main";
  if (p.network === "facebook" || p.network === "instagram") return p.format === "image" ? "image" : "video";
  return "main";
}
function sameLane(a, b) {
  return a.network === b.network && laneOf(a) === laneOf(b);
}
function weekLoad(posts, lane, weekOf, laneOnly) {
  const range = etWeekRange(weekOf);
  const inWeek = (iso) => {
    const t = iso ? Date.parse(iso) : NaN;
    return t >= Date.parse(range.start) && t < Date.parse(range.end);
  };
  return posts.filter((p) => {
    if (p.network !== lane.network) return false;
    if (laneOnly && !sameLane(p, lane)) return false;
    if (p.status === "published") return inWeek(p.publishedAt);
    return PENDING.has(p.status) && inWeek(p.scheduledAt);
  }).length;
}
function laneCaps(lane) {
  const rule = ROB_REFERRAL_CHANNELS.find((c) => c.key === lane.network);
  const total = rule?.weeklyCap ?? 0;
  if (lane.network === "facebook" || lane.network === "instagram") {
    const video = rule?.shortsCap ?? 0;
    return { total, lane: lane.format === "image" ? total - video : video };
  }
  if (lane.network !== "youtube") return { total, lane: total };
  return { total, lane: (lane.format === "long" ? rule?.longCap : rule?.shortsCap) ?? total };
}
function planRobFillSlots(opts) {
  const now = opts.now ?? /* @__PURE__ */ new Date();
  const weeks = Math.max(1, Math.min(ROB_FILL_MAX_WEEKS, Math.floor(opts.weeks ?? ROB_FILL_DEFAULT_WEEKS)));
  const live = opts.posts.filter((p) => !CLOSED.has(p.status));
  const occupied = new Set(
    live.map((p) => `${p.network}|${p.network === "youtube" && p.format === "long" ? "long" : "main"}|${etParts(new Date(p.status === "published" && p.publishedAt ? p.publishedAt : p.scheduledAt)).date}`)
  );
  const mondayStart = etWeekRange(now.toISOString()).start;
  const monday0 = etParts(new Date(mondayStart)).date;
  const planned = [];
  for (let w = 0; w < weeks; w++) {
    const monday = ymdAdd(monday0, w * 7);
    for (const lane of ROB_FILL_LANES) {
      if (!opts.networks.includes(lane.network)) continue;
      const caps = laneCaps(lane);
      const weekOf = etToIso(monday, "12:00");
      const already = [...live, ...planned.map((s) => ({ ...s, status: "held", publishedAt: null }))];
      let roomTotal = caps.total - weekLoad(already, lane, weekOf, false);
      let roomLane = caps.lane - weekLoad(already, lane, weekOf, true);
      for (const weekday of lane.weekdays) {
        if (roomTotal <= 0 || roomLane <= 0) break;
        const date = ymdAdd(monday, weekday - 1);
        const key = `${lane.network}|${lane.network === "youtube" && lane.format === "long" ? "long" : "main"}|${date}`;
        if (occupied.has(key)) continue;
        const check = checkRobSchedule({ date, time: lane.time, format: lane.format, now });
        if (!check.ok) continue;
        planned.push({ network: lane.network, format: lane.format, scheduledAt: check.scheduledAt, date });
        occupied.add(key);
        roomTotal--;
        roomLane--;
      }
    }
  }
  return planned.sort((a, b) => Date.parse(a.scheduledAt) - Date.parse(b.scheduledAt) || a.network.localeCompare(b.network));
}
function assignFillSources(count, mode, ugcPercent = ROB_FILL_DEFAULT_UGC_PERCENT) {
  if (mode !== "mix") return Array.from({ length: count }, () => mode);
  const share = Math.max(0, Math.min(100, Number.isFinite(ugcPercent) ? ugcPercent : ROB_FILL_DEFAULT_UGC_PERCENT)) / 100;
  const out = [];
  let ugc = 0;
  for (let i = 0; i < count; i++) {
    const target = Math.floor((i + 1) * share + 1e-9);
    if (ugc < target) {
      out.push("ugc");
      ugc++;
    } else out.push("referral");
  }
  return out;
}
var ROB_ABOUT_LINE = "I spent more than 10 years at GoDaddy and Media Temple, including as VP of Customer Support. I now run HSKRG and Business Rocket, and I also do AI training work myself, a few hours a day.";
var ROB_REFERRAL_TOPICS = [
  {
    key: "video-data",
    title: "The Work You Already Do",
    hook: 0,
    body: "Companies with 3 or more employees can record approved footage of normal work, in English, through micro1, and are paid per approved hour. It is the everyday work your team already does.",
    asset: "micro1-company",
    hashtags: "#SmallBusiness #ArtificialIntelligence #FutureOfWork",
    cta: 0,
    companyPost: 1
  },
  {
    key: "defunct-data",
    title: "The Files Left Behind",
    hook: 1,
    body: "micro1 works with owners and brokers on data agreements for companies with 30 or more employees that have closed or are winding down. Those records can help train AI, if the owner decides it is appropriate.",
    asset: "micro1-company",
    hashtags: "#SuccessionPlanning #BusinessExit #ArtificialIntelligence",
    cta: 0,
    companyPost: 2
  },
  {
    key: "enterprise-data",
    title: "The Records You Already Hold",
    hook: 0,
    body: "micro1 partners with companies of 30 or more employees in the US and Western markets on operational data agreements that help train AI. It is a conversation about data the company already holds.",
    asset: "micro1-company",
    hashtags: "#DataStrategy #ArtificialIntelligence #Operations",
    cta: 0,
    companyPost: 3
  },
  {
    key: "expert-roles",
    title: "Short Term AI Training Work",
    hook: 2,
    body: "micro1 lists short-term, usually remote project work training and evaluating AI systems. Some projects start with an AI interview. Some pay per task instead of hourly. Check the live listing for the details.",
    asset: "micro1-jobs",
    hashtags: "#RemoteWork #FreelanceWork #ArtificialIntelligence",
    cta: 1
  },
  {
    key: "mercor-experts",
    title: "Expert Projects on Mercor",
    hook: 3,
    body: "Mercor lists short-term, usually remote expert projects. Check the live listing for the steps and the terms. I do not work for Mercor and cannot influence their decisions.",
    asset: "mercor",
    hashtags: "#RemoteWork #FreelanceWork #ExpertNetwork",
    cta: 1
  }
];
var ROB_UGC_TOPICS = [
  {
    key: "how-the-apps-work",
    title: "How Paid UGC Apps Work",
    hook: 0,
    body: "Brands post paid campaigns on a board and creators apply. Joining can be free. Each campaign has its own contract, and free accounts may have a daily application cap. Pay structures I have seen: a flat fee for a set number of videos, a base fee plus a view bonus, or per-post pay after a view minimum.",
    asset: "sideshift-creator",
    hashtags: "#UGC #UGCCreator #SideHustle"
  },
  {
    key: "read-the-brief",
    title: "How to Read a UGC Brief",
    hook: 1,
    body: "Check whether it is a flat fee or pay that starts only after views. Check the real monthly video volume, who owns the posting accounts, any warm-up period, and any non-compete. I skip crypto and betting campaigns.",
    asset: null,
    hashtags: "#UGC #UGCCreator #CreatorTips"
  },
  {
    key: "screen-record-ai-tools",
    title: "Screen Recording AI Tool Deals",
    hook: 2,
    body: "Some briefs want a product demo, not a studio ad. Pay often starts only after a view threshold, views often count in a short window, and each video generally pays once, from its best-performing platform. If the video stays under the threshold there is usually no base pay.",
    asset: "launchpoint-creator-ios",
    hashtags: "#UGC #AITools #ScreenRecording"
  },
  {
    key: "portfolio-clip",
    title: "Portfolio Clip My Setup",
    hook: 0,
    body: "A process clip from my setup: phone on a tripod, shooting UHD at 60 frames per second, on camera or as a screen recording. I just started applying and I am documenting the attempt. No results yet.",
    asset: null,
    hashtags: "#UGC #UGCPortfolio #CreatorJourney"
  }
];
function mediaSpec(network, format) {
  const main = robConformTarget(network, format, "media");
  const cover = robConformTarget(network, format, "cover");
  const parts = [main ? `${main.label} ${main.width}x${main.height}` : ""];
  if (main?.kind === "video" && format === "short") parts.push("MP4, square pixels, under 60 seconds");
  if (cover) parts.push(`cover ${cover.width}x${cover.height}`);
  return parts.filter(Boolean).join(", ");
}
var FEED = /* @__PURE__ */ new Set(["linkedin", "facebook", "instagram"]);
var ROB_BRAND_NAME = "Rob Gregory";
var ROB_SIGNATURE_LINE = ROB_BRAND_NAME;
function isRobSignatureLine(line) {
  return String(line || "").trim() === ROB_SIGNATURE_LINE;
}
function withRobSignature(caption) {
  if (brandNameCount({ caption }, [ROB_BRAND_NAME])) return caption;
  const blocks = caption.split("\n\n");
  const tail = blocks.findIndex((b) => /^\s*#/.test(b) || /referral partner|may earn/i.test(b));
  if (tail < 0) return `${caption.trimEnd()}

${ROB_SIGNATURE_LINE}`;
  return [...blocks.slice(0, tail), ROB_SIGNATURE_LINE, ...blocks.slice(tail)].join("\n\n");
}
function robFillCaption(opts) {
  const { source, network, topic, kit, link } = opts;
  const hook = kit.hooks[(topic.hook + (opts.variant?.hook ?? 0)) % kit.hooks.length];
  const cta = kit.ctas[((topic.cta ?? opts.ctaIndex) + (opts.variant?.cta ?? 0)) % kit.ctas.length];
  const feed = FEED.has(network);
  const disclosure = link ? source === "ugc" && !feed ? kit.disclosureShort : kit.disclosure : "";
  const lines = [];
  if (network === "youtube") lines.push(topic.title);
  lines.push(hook, topic.body);
  if (feed && source === "referral") lines.push(ROB_ABOUT_LINE);
  if (!brandNameCount({ caption: lines.join("\n") }, [ROB_BRAND_NAME])) lines.push(ROB_SIGNATURE_LINE);
  if (source === "ugc" && link) lines.push("I do not work for SideShift or Launchpoint, and I cannot influence whether a brand accepts you.");
  lines.push(cta);
  if (link && (!feed || source === "ugc")) lines.push(link);
  if (feed) {
    lines.push(topic.hashtags);
    if (disclosure) lines.push(disclosure);
  } else {
    if (disclosure) lines.push(disclosure);
    lines.push(topic.hashtags);
  }
  return lines.join("\n\n");
}
function robFill(opts) {
  const now = opts.now ?? /* @__PURE__ */ new Date();
  const slots = planRobFillSlots({ networks: opts.networks, posts: opts.posts, weeks: opts.weeks, now });
  const sources = assignFillSources(slots.length, opts.mode, opts.ugcPercent);
  const live = opts.posts.filter((p) => !CLOSED.has(p.status));
  const usedCompany = new Set(
    live.map((p) => /^company-post-(\d+)$/.exec(p.sourceRef || "")?.[1]).filter(Boolean).map(Number)
  );
  const liveCaptions = new Set(live.map((p) => (p.caption || "").trim()).filter(Boolean));
  const queuedOn = /* @__PURE__ */ new Map();
  const remember = (network, caption) => {
    const set = queuedOn.get(network) ?? /* @__PURE__ */ new Set();
    set.add(normalizeQueuedCaption(caption));
    queuedOn.set(network, set);
  };
  for (const p of live) if (p.status !== "published" && (p.caption || "").trim()) remember(p.network, p.caption || "");
  const isQueued = (network, caption) => Boolean(queuedOn.get(network)?.has(normalizeQueuedCaption(caption)));
  const turn = /* @__PURE__ */ new Map();
  for (const p of live) {
    const k = `${robPostSource(p)}|${p.network}`;
    turn.set(k, (turn.get(k) ?? 0) + 1);
  }
  const capPosts = [...opts.posts];
  const drafts = [];
  const skipped = [];
  slots.forEach((slot, i) => {
    const source = sources[i];
    const formatProblem = robFormatProblem(slot.network, slot.format);
    if (formatProblem) {
      skipped.push({ slot, reason: formatProblem });
      return;
    }
    const kit = opts.kits[source];
    if (!kit) {
      skipped.push({ slot, reason: `The ${ROB_SOURCE_LABEL[source]} kit is not loaded.` });
      return;
    }
    const topics = source === "referral" ? ROB_REFERRAL_TOPICS : ROB_UGC_TOPICS;
    const k = `${source}|${slot.network}`;
    const n = turn.get(k) ?? 0;
    turn.set(k, n + 1);
    const picked = (() => {
      const ctaVariants = Math.max(1, kit.ctas.length);
      const hookVariants = Math.max(1, kit.hooks.length);
      for (let h = 0; h < hookVariants; h++) {
        for (let c = 0; c < ctaVariants; c++) {
          for (let t = 0; t < topics.length; t++) {
            const topic2 = topics[(n + t) % topics.length];
            const link2 = topic2.asset ? referralLink({ asset: topic2.asset, channel: slot.network }) : "";
            const caption2 = robFillCaption({ source, network: slot.network, format: slot.format, topic: topic2, kit, link: link2, ctaIndex: n, variant: { cta: c, hook: h } });
            if (!isQueued(slot.network, caption2)) return { topic: topic2, link: link2, caption: caption2 };
          }
        }
      }
      return null;
    })();
    if (!picked) {
      skipped.push({ slot, reason: `Every ${ROB_SOURCE_LABEL[source]} caption the template can write is already queued on ${slot.network}; no duplicate is drafted (PLAT-772). The RCG writer (S7) writes new ones.` });
      return;
    }
    const { topic, link } = picked;
    let caption = picked.caption;
    let note = "";
    const pack = source === "referral" && slot.network === "linkedin" && topic.companyPost ? opts.companyPosts?.find((c) => c.n === topic.companyPost && !usedCompany.has(c.n) && !liveCaptions.has(c.caption.trim())) : void 0;
    if (pack && !companyPostProblems(pack).length && !isQueued(slot.network, withRobSignature(pack.caption))) {
      caption = withRobSignature(pack.caption);
      usedCompany.add(pack.n);
      note = ` Long-form caption from company post ${pack.n}. Overlay headline: ${pack.overlay}.`;
    } else if (slot.network === "linkedin") {
      note = " Expand to the 350 to 500 word LinkedIn narrative before Approve.";
    }
    const problems = robSourceCopyProblems(caption, { source, linkUrl: link });
    if (problems.length) {
      skipped.push({ slot, reason: problems[0] });
      return;
    }
    if (!isTitleCase(topic.title)) {
      skipped.push({ slot, reason: `Title needs Title Case: ${topic.title}` });
      return;
    }
    if (slot.network === "youtube") {
      const titleProblem = youtubeCaptionTitleProblem(caption);
      if (titleProblem) {
        skipped.push({ slot, reason: titleProblem });
        return;
      }
    }
    const capWarning = robCapWarning(robCapState({ network: slot.network, format: slot.format, at: slot.scheduledAt, posts: capPosts }));
    const spec = mediaSpec(slot.network, slot.format);
    drafts.push({
      ...slot,
      source,
      topic: topic.key,
      title: topic.title,
      caption,
      linkUrl: link,
      asset: topic.asset || "",
      sourceRef: `fill-${source}-${slot.network}-${slot.format}-${slot.date}`,
      holdReason: `Fill draft (${ROB_SOURCE_LABEL[source]}, ${kit.file}). Held until approved. Add media before Approve: ${spec}. Title: ${topic.title}. Narration voice ${ROB_REFERRALS_VOICE_NAME}.${note}`,
      capWarning
    });
    remember(slot.network, caption);
    capPosts.push({ network: slot.network, format: slot.format, status: "held", scheduledAt: slot.scheduledAt, publishedAt: null });
  });
  return { drafts, skipped };
}
var ROB_YOUTUBE_CHANNEL_LINE = "On this channel I share what I learn about remote AI training work, paid UGC apps and programs for small businesses. Every referral link I post is labelled, and the terms are on each listing.";
var ROB_YOUTUBE_TAGS = {
  referral: ["Rob Gregory", "AI training", "remote work", "freelance work", "small business", "artificial intelligence", "future of work", "expert projects", "data for AI", "work from home"],
  ugc: ["Rob Gregory", "UGC", "UGC creator", "paid UGC", "creator tips", "side hustle", "content creator", "brand deals", "UGC portfolio", "creator economy"]
};
var YT_TAG_TOTAL_MAX = 500;
var YT_TAGS_MAX = 15;
var norm = (t) => t.toLowerCase().replace(/\s+/g, " ").trim();
function robLongYoutubeCopy(input) {
  const blocks = String(input.caption || "").split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  const narration = String(input.narration || "").replace(/\s+/g, " ").trim();
  const spoken = norm(narration);
  const isTags = (b) => b.split(/\s+/).every((w) => w.startsWith("#"));
  const [title = "", ...rest] = blocks;
  const hashtags = rest.filter(isTags);
  const lines = rest.filter((b) => !isTags(b) && !(spoken && spoken.includes(norm(b))));
  const have = norm(blocks.join(" "));
  const about = [ROB_ABOUT_LINE, ROB_YOUTUBE_CHANNEL_LINE].filter((l) => !have.includes(norm(l)));
  const chapters = narration ? youtubeChapterLines(narration, input.durationSec) : null;
  const caption = [title, narration, ...lines, ...about, ...chapters?.length ? [chapters.join("\n")] : [], ...hashtags].filter(Boolean).join("\n\n");
  const fromTags = hashtags.join(" ").split(/\s+/).map((t) => t.replace(/^#/, "").replace(/([a-z])([A-Z])/g, "$1 $2").trim());
  const tags = [];
  let total = 0;
  for (const t of [input.keywords?.primaryKeyword || "", ...input.keywords?.secondaryKeywords || [], ...fromTags, ...ROB_YOUTUBE_TAGS[input.source]]) {
    const tag = String(t || "").replace(/[<>,]/g, " ").replace(/\s+/g, " ").trim();
    if (!tag || tag.length > 30 || tags.some((x) => norm(x) === norm(tag))) continue;
    if (total + tag.length > YT_TAG_TOTAL_MAX || tags.length >= YT_TAGS_MAX) break;
    tags.push(tag);
    total += tag.length;
  }
  return { caption, tags, words: descriptionWords(caption), chapters: hasChapterLines(caption) };
}
var ROB_FILL_MEDIA_TRIES = 3;
var ROB_VIDEO_FILE = /\.(mp4|mov|webm|m4v)(\?|$)/i;
var LANE_LABEL = { image: "image", short: "Short", long: "long video" };
function robFillMediaProblem(draft, media) {
  const urls = (media?.mediaUrls || []).map((u) => String(u || "").trim()).filter(Boolean);
  if (draft.format === "image") {
    return urls.some((u) => !ROB_VIDEO_FILE.test(u)) ? null : `Missing image (${mediaSpec(draft.network, draft.format)})`;
  }
  const voice = String(media?.voiceId || "").trim();
  if (media?.renderQueued && voice === ROB_REFERRALS_VOICE_ID) return null;
  if (!urls.some((u) => ROB_VIDEO_FILE.test(u))) return `Missing video (${mediaSpec(draft.network, draft.format)})`;
  if (voice !== ROB_REFERRALS_VOICE_ID) {
    return `Voice fail: ${voice || "missing"}. Need ${ROB_REFERRALS_VOICE_ID} (${ROB_REFERRALS_VOICE_NAME})`;
  }
  return null;
}
function robFillMediaHowToPass(draft) {
  const target = robConformTarget(draft.network, draft.format, "media");
  const size = target ? `${target.width}x${target.height}` : "the channel size";
  const label = draft.network === "facebook" ? "Facebook" : draft.network === "instagram" ? "Instagram" : draft.network;
  if (draft.format === "image") {
    return `Needs my image before Approve: I pick one from my gallery or upload my own ${size} JPG or PNG on this ${label} post (Edit), then run preflight again.`;
  }
  return `Needs my video before Approve: I upload my ${size} MP4 (9:16, under 60 seconds) on this ${label} post (Edit), then run preflight again.`;
}
async function completeRobFillMedia(drafts, maker, opts) {
  const tries = Math.max(1, Math.min(ROB_FILL_MEDIA_TRIES, Math.floor(opts?.tries ?? ROB_FILL_MEDIA_TRIES)));
  const ready = [];
  const flagged = [];
  for (const original of drafts) {
    const slot = { network: original.network, format: original.format, scheduledAt: original.scheduledAt, date: original.date };
    const lane = `${original.date} ${original.network} ${LANE_LABEL[original.format] || original.format}`;
    let draft = original;
    if (opts?.voiceRules) {
      const cap = rcgVoiceGate(original.caption);
      const title = rcgVoiceGate(original.title);
      if (!cap.ok || !title.ok) {
        flagged.push({ slot, reason: `${lane}: ${(!cap.ok ? cap.problems : !title.ok ? title.problems : [])[0]} No draft was written.` });
        continue;
      }
      draft = { ...original, caption: cap.text, title: title.text };
    }
    if (!maker && opts?.keepWithoutMedia?.(draft)) {
      ready.push({ ...draft, holdReason: `${draft.holdReason} ${robFillMediaHowToPass(draft)}`, media: { mediaUrls: [] } });
      continue;
    }
    if (!maker) {
      const missing = robFillMediaProblem(draft, null) || "Missing media";
      flagged.push({
        slot,
        reason: `${lane}: ${missing}. RCG Fill cannot make ${draft.format === "image" ? "images" : `video in ${ROB_REFERRALS_VOICE_NAME}'s voice`} yet, so no draft was written.`
      });
      continue;
    }
    const log = [];
    let done = null;
    let problem = "";
    for (let attempt = 1; attempt <= tries; attempt++) {
      try {
        const media = await maker(draft, attempt, problem);
        problem = robFillMediaProblem(draft, media) || "";
        if (!problem) {
          done = media;
          break;
        }
      } catch (err) {
        problem = err instanceof Error ? err.message.slice(0, 200) : "Media maker failed";
      }
      log.push(`try ${attempt}: ${problem}`);
    }
    if (done) ready.push({ ...draft, media: done });
    else flagged.push({ slot, reason: `${lane}: ${problem} after ${tries} tries (${log.join("; ")}). No draft was written.` });
  }
  return { ready, flagged };
}
var LANE_KIND = { image: "feed", short: "short", long: "video" };
function robFillWindowRows(opts) {
  const now = opts.now ?? /* @__PURE__ */ new Date();
  const weeks = Math.max(1, Math.min(ROB_FILL_MAX_WEEKS, Math.floor(opts.weeks ?? ROB_FILL_DEFAULT_WEEKS)));
  const open = planRobFillSlots({ networks: opts.networks, posts: opts.posts, weeks, now });
  const monday0 = etParts(new Date(etWeekRange(now.toISOString()).start)).date;
  const rows = /* @__PURE__ */ new Map();
  for (const lane of ROB_FILL_LANES) {
    if (!opts.networks.includes(lane.network)) continue;
    if (robFormatProblem(lane.network, lane.format)) continue;
    const kind = LANE_KIND[lane.format] || "feed";
    const key = `${lane.network}|${kind}`;
    const row = rows.get(key) ?? { channel: lane.network, kind, required: 0, filled: 0, open: 0 };
    for (let w = 0; w < weeks; w++) {
      for (const weekday of lane.weekdays) {
        const date = ymdAdd(monday0, w * 7 + weekday - 1);
        if (!checkRobSchedule({ date, time: lane.time, format: lane.format, now }).ok) continue;
        row.required += 1;
      }
    }
    row.open = open.filter((s) => s.network === lane.network && LANE_KIND[s.format] === kind).length;
    row.filled = Math.max(0, row.required - row.open);
    rows.set(key, row);
  }
  return { windowWeeks: weeks, rows: [...rows.values()] };
}

// src/rob-native-publish.ts
import {
  captionTitleLine,
  YOUTUBE_PLATFORM_TITLE_MAX,
  YOUTUBE_TITLE_MAX,
  prePublishCheck,
  SOCIAL_PAST_DUE_REASON,
  SOCIAL_PUBLISH_PAUSED_LOG,
  socialPostPastDue,
  socialPublishPauseGate
} from "@hskrg/social";
var ROB_NATIVE_NETWORKS = ["linkedin", "youtube"];
function isRobNativeNetwork(network) {
  return ROB_NATIVE_NETWORKS.includes(network);
}
async function observe(deps, outcome) {
  if (!deps.onOutcome) return;
  try {
    await deps.onOutcome(outcome);
  } catch {
  }
}
function packageFormat(format, network) {
  if (format === "image") return "feed";
  if (format === "long") return "video";
  if (format === "short" && network === "instagram") return "reel";
  return format;
}
function linkedInImagePost(row) {
  if (!robMediaNameFromUrl(row.mediaUrls[0] || "")) return false;
  const invite = Object.entries(ROB_REFERRAL_ASSETS).some(([id, a]) => isRobUgcAsset(id) && a.url === row.linkUrl);
  return invite || /https?:\/\//i.test(row.caption);
}
function robYoutubeTitle(row) {
  const own = String(row.title || "").replace(/\s+/g, " ").trim();
  if (own) return own;
  const first = captionTitleLine(row.caption).replace(/\s+/g, " ").trim();
  if (first.length <= YOUTUBE_TITLE_MAX) return first;
  return first.length <= YOUTUBE_PLATFORM_TITLE_MAX && !/[.!?…]\s+\S/u.test(first) ? first : "";
}
function isRobCheckedNetwork(network) {
  return isRobNativeNetwork(network) || network === "facebook" || network === "instagram";
}
var VIDEO_FORMATS = /* @__PURE__ */ new Set(["short", "long", "reel", "video"]);
function robRowIsVideo(row) {
  if (row.network === "tiktok") return true;
  if (VIDEO_FORMATS.has(String(row.format || "").toLowerCase())) return true;
  return /\.(mp4|mov|webm|m4v)(\?|#|$)/i.test(String(row.mediaUrls?.[0] || ""));
}
function robNativePost(row) {
  const network = row.network;
  const first = network === "youtube" ? robYoutubeTitle(row) : captionTitleLine(row.caption);
  if (network === "facebook" || network === "instagram") {
    const video = robRowIsVideo(row);
    return {
      channel: network,
      format: packageFormat(row.format, network),
      caption: row.caption,
      // Instagram captions do not link; the link is already in the caption copy. Facebook gets it
      // appended by the adapter when the caption lacks it.
      linkUrl: network === "facebook" ? row.linkUrl || void 0 : void 0,
      imageUrls: video ? [] : row.mediaUrls,
      ...video ? { videoUrl: row.mediaUrls[0], ...row.coverUrl ? { thumbnailUrl: row.coverUrl } : {} } : {}
    };
  }
  return {
    channel: network,
    format: packageFormat(row.format),
    caption: row.caption,
    linkUrl: network === "linkedin" && linkedInImagePost(row) ? void 0 : row.linkUrl || void 0,
    imageUrls: network === "linkedin" ? row.mediaUrls : [],
    ...network === "youtube" ? { videoUrl: row.mediaUrls[0], title: first, syntheticMedia: true, thumbnailUrl: row.coverUrl || void 0, ...row.youtubeTags?.length ? { tags: [...row.youtubeTags] } : {} } : {}
  };
}
async function publishApprovedRobPost(row, deps) {
  if (!isRobNativeNetwork(row.network)) return { handled: false };
  if (!socialPublishPauseGate("rcg native publish")) return { handled: true, published: false, reason: SOCIAL_PUBLISH_PAUSED_LOG, publishPaused: true };
  const problems = robSourceCopyProblems(row.caption, { source: robPostSource(row), linkUrl: row.linkUrl });
  if (problems.length) return { handled: true, published: false, reason: problems[0] };
  if (row.status !== "scheduled" || !row.approvedBy) {
    return { handled: true, published: false, reason: "Only an approved draft publishes." };
  }
  if (Date.parse(row.scheduledAt) > Date.now()) {
    return { handled: true, published: false, reason: "It publishes at its scheduled time." };
  }
  if (socialPostPastDue(row.scheduledAt)) {
    return { handled: true, published: false, reason: `Not sent: ${SOCIAL_PAST_DUE_REASON}. It moves to its next open slot.`, pastDue: true };
  }
  const formatProblem = robFormatProblem(row.network, row.format);
  if (formatProblem) {
    const reason = `Held: ${formatProblem} Use Edit to change it, then approve again.`;
    if (deps.hold) await deps.hold(row, reason);
    return { handled: true, published: false, reason };
  }
  const check = prePublishCheck(robNativePost(row), { stage: "publish" });
  if (!check.ok) {
    if (deps.hold) await deps.hold(row, check.reason);
    return { handled: true, published: false, reason: check.reason };
  }
  const creds = await deps.loadCreds(row.network);
  if (!creds) {
    const label = { linkedin: "LinkedIn", youtube: "YouTube" }[row.network];
    return { handled: true, published: false, reason: `${label} is not connected. The post stays approved and waiting.` };
  }
  if (!await deps.claim(row.id)) return { handled: true, published: false, reason: "Another run already has this post." };
  try {
    const result = await deps.publish(robNativePost(row), creds, row);
    await deps.markPublished(row.id, result.externalId, result.url);
    await observe(deps, { ok: true, row, creds, externalId: result.externalId });
    return { handled: true, published: true, externalId: result.externalId };
  } catch (e) {
    const uploaded = e.externalId;
    if (uploaded && e instanceof Error && e.message.startsWith("YouTube thumbnail failed")) {
      await deps.markPublished(row.id, uploaded);
      await observe(deps, { ok: true, row, creds, externalId: uploaded });
      return { handled: true, published: true, externalId: uploaded };
    }
    const message = (e instanceof Error ? e.message : "Publish failed.").slice(0, 500);
    await deps.markFailed(row.id, message);
    await observe(deps, { ok: false, row, creds, error: e, message });
    return { handled: true, published: false, reason: message };
  }
}
export {
  BLOCKED_COUNTRIES,
  BLOCKED_DIRECTORIES,
  COMPANY_POSTS_MARKDOWN,
  COMPANY_PROGRAMS,
  COMPANY_SOURCES,
  COMPANY_STATUSES,
  CONTACT_CSV_HEADER,
  CONTACT_UA,
  COUNTRY_NAMES,
  COURTLISTENER_WINDOW_DAYS,
  CREATOR_COUNTRIES,
  CREATOR_PROGRAMS,
  EDGAR_DEREG_QUERIES,
  EDGAR_WINDOW_DAYS,
  EMAIL_STATUSES,
  EMAIL_VERIFICATION,
  EUROPEPMC_LAG_DAYS,
  EUROPEPMC_QUERIES,
  EUROPEPMC_WINDOW_DAYS,
  EXPERT_PROGRAM,
  EXPERT_PROGRAMS,
  HEADCOUNT_FLOOR,
  MAX_CONTACT_ROWS,
  MAX_JOB_TITLE,
  MAX_VERIFY_ROWS,
  OPENALEX_MAX_PAGES,
  OPENALEX_MIN_CITATIONS,
  OPENALEX_PER_RUN,
  OPENALEX_QUERIES,
  OPENCORPORATES_MAX_PAGES,
  ORCID_MAX_PAGES,
  ORCID_PER_RUN,
  ORCID_PUBLIC_EMAIL,
  ORCID_QUERIES,
  PAYOUT_TIERS,
  PAYOUT_TIER_LABEL,
  PHYSICAL_WORK_NAICS_PREFIXES,
  POOL_CSV_COLUMNS,
  POOL_SEND_COUNTRIES,
  POOL_TYPES,
  POOL_WORKSPACE,
  PROSPECT_STATUSES,
  RCG_ACCOUNTS_RETURN,
  RCG_PACKAGE_VERSION,
  RCG_RETURN_ORIGIN,
  RCG_RETURN_PATHS,
  RCG_VOICE_DIRECTION,
  ROBOTS_AGENT,
  ROB_ABOUT_LINE,
  ROB_BRAND_NAME,
  ROB_BUFFER_NETWORKS,
  ROB_BUFFER_NOT_MAPPED,
  ROB_BUFFER_OWNER,
  ROB_CONNECT_ORIGIN,
  ROB_CONTENT_SOURCES,
  ROB_DESK_RETURN,
  ROB_FILL_DEFAULT_UGC_PERCENT,
  ROB_FILL_DEFAULT_WEEKS,
  ROB_FILL_LANES,
  ROB_FILL_MAX_WEEKS,
  ROB_FILL_MEDIA_TRIES,
  ROB_GO_ORIGIN,
  ROB_KIT_FILE,
  ROB_MEDIA_MAX_COVER_BYTES,
  ROB_MEDIA_MAX_IMAGE_BYTES,
  ROB_MEDIA_MAX_VIDEO_BYTES,
  ROB_MEDIA_PART_BYTES,
  ROB_MEDIA_PATH,
  ROB_META_ACCOUNT,
  ROB_NATIVE_NETWORKS,
  ROB_OVERRIDE_NOTE_MIN,
  ROB_PROGRAMS,
  ROB_PROGRAM_IDS,
  ROB_REFERRALS_APPROVER,
  ROB_REFERRALS_DISCLOSURE,
  ROB_REFERRALS_KIT_MARKDOWN,
  ROB_REFERRALS_LABEL,
  ROB_REFERRALS_MAILBOX,
  ROB_REFERRALS_OWNER,
  ROB_REFERRALS_PROGRAM_DISCLOSURE,
  ROB_REFERRALS_UGC_DISCLOSURE,
  ROB_REFERRALS_UGC_DISCLOSURE_SHORT,
  ROB_REFERRALS_VOICE_ID,
  ROB_REFERRALS_VOICE_NAME,
  ROB_REFERRALS_WARMUP_DAILY_CAP,
  ROB_REFERRALS_WARMUP_DAYS,
  ROB_REFERRALS_WORKSPACE,
  ROB_REFERRALS_WRITER_RULES,
  ROB_REFERRAL_ACCOUNT_ORDER,
  ROB_REFERRAL_ASSETS,
  ROB_REFERRAL_CHANNELS,
  ROB_REFERRAL_CONNECT,
  ROB_REFERRAL_FORMATS,
  ROB_REFERRAL_TOPICS,
  ROB_SHORT_MAX_SECONDS,
  ROB_SIGNATURE_LINE,
  ROB_SOURCE_LABEL,
  ROB_SOURCING_RULES,
  ROB_STATE_SECRET_ENV_NAMES,
  ROB_UGC_KIT_MARKDOWN,
  ROB_UGC_TOPICS,
  ROB_VERIFY_POLICY,
  ROB_YOUTUBE_CHANNEL_LINE,
  ROB_YOUTUBE_TAGS,
  SAM_COMPANY_MAX_PAGES,
  SAM_FEDERAL_NAICS,
  SAM_KEY_ENVS,
  SAM_MAX_PAGES,
  SAM_QUERIES,
  SPECIALIST_CLUSTERS,
  SPECIALIST_IMPORTERS,
  UNCOVERED_SOURCES,
  UNSPLASH_NOT_CONFIGURED,
  UNSPLASH_UTM_SOURCE,
  VOLUME_CLUSTERS,
  WESTERN_COUNTRIES,
  admitCompany,
  admitExperts,
  angleFor,
  angleIsSafe,
  assignFillSources,
  assignableProgramValues,
  checkRobConnectState,
  checkRobSchedule,
  classifyContact,
  classifyEmail,
  clusterBucket,
  clusterTier,
  clustersForBand,
  coldEmailDecision,
  companyPostProblems,
  companyPostSchedule,
  completeRobFillMedia,
  contactBudget,
  countingFetch,
  countryFromAffiliation,
  countsAsPublished,
  courtListenerRecap,
  csvCell,
  cursorDate,
  dedupeKey,
  describeRobMedia,
  discoverAndVerify,
  edgarDeregistrations,
  emailFormatOk,
  emailMatchesName,
  errorCode,
  etParts,
  etToIso,
  etWeekRange,
  europePmcWindow,
  europepmc,
  filterBySource,
  filterProspects,
  filterProspectsByProgram,
  formatRobReferralsSection,
  greetingFor,
  inspectRobMedia,
  isPublicSourceUrl,
  isReady,
  isRobBufferNetwork,
  isRobCheckedNetwork,
  isRobNativeNetwork,
  isRobProgramId,
  isRobReferralChannel,
  isRobSignatureLine,
  isRobUgcAsset,
  isRobUgcInviteUrl,
  isSuppressed,
  isTitleCase,
  kitSections,
  mapDecisionMaker,
  mapUnsplashResults,
  mergeSourceTags,
  missingEnvReason,
  mp4Info,
  normalizeEmail,
  openCorporates,
  openalex,
  orcid,
  orcidContact,
  orcidIdOf,
  orcidPerson,
  orcidRecordUrl,
  organizationFromAffiliation,
  pageFor,
  parseCompanyPosts,
  parseContactsCsv,
  parseCsv,
  parseRobKit,
  parseRobMediaName,
  partnerDisclosed,
  payoutLeaks,
  persistVerifyResults,
  pickedPhoto,
  planRobFillSlots,
  planSources,
  poolCounts,
  poolCsvFiles,
  poolNotReadyCounts,
  poolReadiness,
  profilePageEmail,
  programAssetUrl,
  programCopyProblems,
  programForProspect,
  programGoUrl,
  programLink,
  programSequenceProblems,
  prospectCsvRow,
  prospectStatusFor,
  publicDirectories,
  publishApprovedRobPost,
  pubmedUrl,
  rankExperts,
  rcgFirstPersonFix,
  rcgReturnUrl,
  rcgSocialVoiceProblems,
  rcgVoiceGate,
  readContentSource,
  readEnvAny,
  readImageCredit,
  referralCopyProblems,
  referralCopyRules,
  referralDisclosed,
  referralDraftCaption,
  referralLink,
  referralVideoQuietHours,
  renderProgramSequence,
  resolveSourceTag,
  robAppCredentials,
  robAttachedMediaProblem,
  robBufferChannelNames,
  robBufferConnectPrompt,
  robBufferHandle,
  robCallbackUri,
  robCapState,
  robCapWarning,
  robConformTarget,
  robConnectConfigProblem,
  robConnectEnvReport,
  robConnectHostAllowed,
  robConnectStartUrl,
  robCoverProblem,
  robDeskUrl,
  robEnvState,
  robFill,
  robFillBlockedInput,
  robFillCaption,
  robFillDeskInputs,
  robFillMediaHowToPass,
  robFillMediaProblem,
  robFillObjectId,
  robFillWindowRows,
  robFormatProblem,
  robFormatsFor,
  robImageSpec,
  robLateBy,
  robLinkedInScopes,
  robLongYoutubeCopy,
  robMediaLabel,
  robMediaName,
  robMediaNameFromUrl,
  robMediaProblem,
  robNativePost,
  robPoolContactsDeskInput,
  robPostSource,
  robProgram,
  robProgramStats,
  robPublishNowCheck,
  robQueueState,
  robReferralAccountRows,
  robReferralSendsAuthorized,
  robReferralsCancelInput,
  robReferralsDeskInput,
  robReferralsWarmupDay,
  robRepublishWhy,
  robRowIsVideo,
  robSafeReturn,
  robSendCapReason,
  robSourceCopyProblems,
  robStateSecret,
  robYouTubeScopes,
  robYoutubeTitle,
  rotate,
  runCompanyImporters,
  runCursor,
  runExpertImporters,
  samApiKey,
  samFederal,
  samGov,
  signRobConnectState,
  sourceHasBand,
  sourcingResultLine,
  statusCounts,
  str,
  subjectIsAllowed,
  toCsv,
  toDiscoveryRows,
  toPoolInput,
  ugcAssetForUrl,
  ugcDisclosed,
  unsplashCropUrl,
  unsplashErrorMessage,
  unsplashPhotoUrl,
  unsplashSearchUrl,
  unsplashUtm,
  validateContact,
  validateJobLink,
  verifyProgramFor,
  weeklyCapBlock,
  withPhotoCredit,
  withReferralDisclosure,
  withRobSignature,
  wrappedPage,
  writeContact
};
