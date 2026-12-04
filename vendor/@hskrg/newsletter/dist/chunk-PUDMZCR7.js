import {
  HOUSE_STYLE_SYSTEM_LINES,
  assertMarketingWriteAllowed,
  cleanMarketingCopy
} from "./chunk-6UUYMRM4.js";

// src/drip-copy.ts
var DRIP_COPY_ROLES = [
  "immediate_value",
  "value_reframe",
  "tactical_how",
  "social_proof",
  "direct_pitch"
];
function dripBrandFromKit(input) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
  const kit = input.kit || {};
  const pains = ((_a = kit.icp) == null ? void 0 : _a.pains) || [];
  const hooks = ((_c = (_b = kit.growth) == null ? void 0 : _b.ads) == null ? void 0 : _c.hooks) || [];
  const angles = ((_e = (_d = kit.growth) == null ? void 0 : _d.smm) == null ? void 0 : _e.angles) || [];
  return {
    brandName: kit.brandName || input.brandName,
    audience: ((_g = (_f = kit.icp) == null ? void 0 : _f.summary) == null ? void 0 : _g.trim()) || input.audienceFallback,
    leadMagnetTitle: input.leadMagnetTitle,
    corePain: ((_h = pains[0]) == null ? void 0 : _h.trim()) || input.corePainFallback,
    offerName: input.offerName,
    downloadUrlHint: input.downloadUrlHint || "{{download}}",
    ctaLinkHint: input.ctaLinkHint || "{{audit}}",
    voiceDos: (((_i = kit.voice) == null ? void 0 : _i.dos) || []).slice(0, 6),
    voiceDonts: (((_j = kit.voice) == null ? void 0 : _j.donts) || []).slice(0, 6),
    positioning: [(_k = kit.positioning) == null ? void 0 : _k.statement, (_l = kit.positioning) == null ? void 0 : _l.uvp].filter(Boolean).join(" ").trim(),
    icpPains: pains.slice(0, 5),
    offerHooks: [...hooks, ...angles].slice(0, 4)
  };
}
function defaultDripCopyPlan() {
  return [
    { stepIndex: 0, role: "immediate_value", waitDays: 0 },
    { stepIndex: 1, role: "value_reframe", waitDays: 2 },
    { stepIndex: 2, role: "tactical_how", waitDays: 2 },
    { stepIndex: 3, role: "social_proof", waitDays: 3 },
    { stepIndex: 4, role: "direct_pitch", waitDays: 2 }
  ];
}
function shortDripCopyPlan() {
  return [
    { stepIndex: 0, role: "immediate_value", waitDays: 0 },
    { stepIndex: 1, role: "value_reframe", waitDays: 2 },
    { stepIndex: 2, role: "social_proof", waitDays: 3 },
    { stepIndex: 3, role: "direct_pitch", waitDays: 2 }
  ];
}
function dripCopyPlanForProduct(product) {
  return product === "auraflux" ? shortDripCopyPlan() : defaultDripCopyPlan();
}
function dripSeedStubs(plan) {
  const steps = plan || defaultDripCopyPlan();
  return steps.map((step, i) => ({
    waitDays: i === 0 ? 0 : step.waitDays,
    subject: `Email ${i + 1}: fill in Staff`,
    body: [
      "Hi {{first_name}},",
      "",
      "Open Staff Nurture sequences, run Fill drip (AI), then Save campaign before this sequence sends.",
      "",
      "{{download}}",
      "",
      "Unsubscribe anytime: {{unsubscribe_link}}"
    ].join("\n")
  }));
}
function roleBrief(role) {
  switch (role) {
    case "immediate_value":
      return "Email 1 (immediate opt-in): deliver the promised resource fast, one quick win, set expectations for the next emails. CTA: open the download or reply.";
    case "value_reframe":
      return "Email 2 (value and reframe): name one common mistake this audience makes and how to fix it. One clear takeaway. CTA: one next step (download, reply, or open the guide).";
    case "tactical_how":
      return "Email 3 (tactical how): one concrete operating change or checklist the reader can apply this week. Specific steps, not theory. CTA: one next step.";
    case "social_proof":
      return "Email (story / proof): short concrete story or case with a real-feeling result. No invented stats. CTA: one next step.";
    case "direct_pitch":
      return "Email (direct pitch): clear transition into the main offer with urgency or a direct ask. One CTA only (book, start, or reply). Use only prices and plan names present in brand facts.";
  }
}
var DRIP_COPY_SYSTEM_PROMPT = [
  "You write opt-in drip emails for a brand Staff editor to review before send.",
  'Return JSON only: { "emails": [ { "waitDays": number, "subject": string, "body": string, "role": string } ] }.',
  "Plain text bodies only. Short paragraphs. One to two sentences per block. No HTML.",
  'Subject lines: 3 to 6 words, sentence case or lowercase preferred, curiosity or outcome focused. Never hype like "Welcome to your journey!".',
  "Hook in the first two lines: validate why they opted in and name the core pain. No robotic greetings.",
  "Each email: one clear takeaway, then one strong CTA (reply, click {{download}}, open {{audit}}, book).",
  "Use merge tags when a link is needed: {{download}} for the lead magnet, {{audit}} for the primary CTA page, {{first_name}} (or {{firstName}}) when greeting, {{unsubscribe_link}} when listing an opt-out.",
  'When seedSteps are long-form executive emails, preserve that density (up to about 350 words). Otherwise keep bodies under 160 words. When seedSteps are Staff stubs ("fill in Staff"), write full executive emails up to about 350 words for 5-step plans, or under 160 words for short 4-step plans.',
  ...HOUSE_STYLE_SYSTEM_LINES
].join(" ");
function buildDripCopyUserPrompt(input) {
  const plan = input.plan || defaultDripCopyPlan();
  const brand = input.brand;
  return JSON.stringify(
    {
      brand: {
        brandName: brand.brandName,
        audience: brand.audience,
        leadMagnetTitle: brand.leadMagnetTitle,
        corePain: brand.corePain,
        offerName: brand.offerName,
        downloadUrlHint: brand.downloadUrlHint || "{{download}}",
        ctaLinkHint: brand.ctaLinkHint || "{{audit}}",
        voiceDos: (brand.voiceDos || []).slice(0, 6),
        voiceDonts: (brand.voiceDonts || []).slice(0, 6),
        positioning: brand.positioning || "",
        icpPains: (brand.icpPains || []).slice(0, 5),
        offerHooks: (brand.offerHooks || []).slice(0, 4)
      },
      sequence: plan.map((step) => ({
        stepIndex: step.stepIndex,
        waitDays: step.stepIndex === 0 ? 0 : step.waitDays,
        role: step.role,
        brief: roleBrief(step.role)
      })),
      seedSteps: (input.seedSteps || []).map((s, i) => ({
        stepIndex: i,
        waitDays: i === 0 ? 0 : s.waitDays,
        subject: s.subject,
        body: s.body
      })),
      rules: [
        "Exactly one email per sequence item, same order and roles.",
        "waitDays on email 1 must be 0.",
        "Match seed density: long-form seeds may run up to ~350 words; short seeds stay under 160.",
        "Use only facts from brand. Never invent prices or offers."
      ]
    },
    null,
    2
  );
}
function buildDripCopyMessages(input) {
  return {
    system: DRIP_COPY_SYSTEM_PROMPT,
    user: buildDripCopyUserPrompt(input)
  };
}
function parseDripCopyJson(raw) {
  try {
    const parsed = JSON.parse(raw);
    const rows = Array.isArray(parsed.emails) ? parsed.emails : null;
    if (!(rows == null ? void 0 : rows.length)) return null;
    const out = [];
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      const subject = cleanMarketingCopy(String(row.subject || ""), 120);
      const body = cleanMarketingCopy(String(row.body || ""), 8e3);
      if (!subject || !body) return null;
      const roleRaw = String(row.role || DRIP_COPY_ROLES[Math.min(i, DRIP_COPY_ROLES.length - 1)]);
      const role = DRIP_COPY_ROLES.includes(roleRaw) ? roleRaw : DRIP_COPY_ROLES[Math.min(i, DRIP_COPY_ROLES.length - 1)];
      out.push({
        waitDays: i === 0 ? 0 : Math.max(0, Math.min(90, Number(row.waitDays) || 2)),
        subject,
        body,
        role
      });
    }
    return out;
  } catch (e) {
    return null;
  }
}
async function generateDripCopy(input) {
  var _a, _b, _c;
  if (input.marketingGate) {
    const gate = assertMarketingWriteAllowed(input.marketingGate);
    if (!gate.ok) return { ok: false, error: gate.error };
  }
  const key = input.openaiKey.trim();
  if (!key) return { ok: false, error: "OPENAI_API_KEY is missing on this deploy." };
  const { system, user } = buildDripCopyMessages({
    brand: input.brand,
    plan: input.plan,
    seedSteps: input.seedSteps
  });
  const doFetch = input.fetch || fetch;
  const res = await doFetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: input.model || "gpt-4o-mini",
      temperature: 0.7,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: system },
        { role: "user", content: user }
      ]
    })
  });
  if (!res.ok) return { ok: false, error: "Drip Fill model request failed. Try again." };
  const data = await res.json();
  const emails = parseDripCopyJson(((_c = (_b = (_a = data.choices) == null ? void 0 : _a[0]) == null ? void 0 : _b.message) == null ? void 0 : _c.content) || "");
  if (!(emails == null ? void 0 : emails.length)) return { ok: false, error: "Drip Fill returned empty copy. Try again." };
  return { ok: true, emails };
}

export {
  DRIP_COPY_ROLES,
  dripBrandFromKit,
  defaultDripCopyPlan,
  shortDripCopyPlan,
  dripCopyPlanForProduct,
  dripSeedStubs,
  DRIP_COPY_SYSTEM_PROMPT,
  buildDripCopyUserPrompt,
  buildDripCopyMessages,
  parseDripCopyJson,
  generateDripCopy
};
