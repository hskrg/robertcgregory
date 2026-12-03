# Creative QA spec (Grok Bot)

Read-only. Grok runs this before Approve. Do not invent offers, stats, colors, or logos.

Sources: `@hskrg/contracts` `social-post.v1`, `@hskrg/social` policy and video layout, approved brand kits (`tokens.colors`, `creative`, `offerUrl`), site-palette fallback in `pavilion/frontend/lib/staff/social/ai.ts`, FCW and CFJC seed kits in `businessrocket/clients/_site-kits/`, Canva folder ids in the brand image library rule.

Staff (same text):

- Pavilion: https://www.onpavilion.com/staff/social/spec
- Business Rocket: https://www.businessrocket.ai/staff/social/spec
- AuraFlux: https://app.auraflux.co/staff/social/spec

## 1. Global rules

Five-part post (`social-post.v1`): hook (120 characters max), body, one strong CTA, visual spec, 3 to 5 hashtags. Weak CTAs are rejected: "learn more", "discover", "explore", "check us out", "visit our site", "what do you think".

- No invented offers, prices, or stats. Copy comes from the brand kit or the live site.
- No em dashes or en dashes in hook, body, CTA, or overlay text. The contract rejects them.
- **Title Case** for on-image headlines and YouTube titles. All-lowercase fails (`reviewOutboundStep` style). Prefer Title Case over sentence case on those surfaces.
- The caption matches the media. The hook, body, and spoken line describe the same picture or cut. Do not pair a still about one offer with a caption about another.
- **Disclosure:** organic posts use none. Paid posts use `#ad` only.
- An image runs on one channel at most once in 90 days (and once per calendar month); other channels may reuse it any time (Rob 12/3, PLAT-836). `reviewGrokApproval` blocks the same image on the same channel within 90 days; drafts and cancelled posts never hold an image. A YouTube or TikTok cover beside a video is a thumbnail, not a second feed image.
- Video reuse: one file may run again only on Instagram, TikTok, or YouTube Shorts, and only inside the same America/New_York ISO week. A second post on the same channel, or any reuse in a different week, is a fail. YouTube longs do not reuse a Short.
- Caps (occupying statuses are scheduled, publishing, published; drafts do not count): Facebook 3, Instagram 3, LinkedIn 3, TikTok 3, YouTube 4 (3 Shorts and 1 long), Google Business 2. One post per channel per day.
- Entitlements: Pavilion, Business Rocket, and AuraFlux have full marketing. FCW is Facebook only (no Instagram, TikTok, or YouTube). CFJC is SEO and hosting, plus Google Business hand-posts. CFJC has no SMM and no ads.

### Creative defaults (every kit + this spec)

Approved kits carry the same block under `output_json.creative` and `output_json.offerUrl`.

| Rule | Value |
|---|---|
| Logo placement | Bottom-left, about 10% of frame width |
| Logo clear space | At least 0.5x mark height |
| Logo on dark scenes | Light mark |
| Disclosure | Organic: none. Paid: `#ad` only |
| On-image / YouTube titles | Title Case |
| Hook window | 0 to 3 seconds |
| Loudness | -16 LUFS integrated on **future** voiceover renders (`loudnorm`). Do not fail or re-render existing videos for LUFS or logo placement |

## 2. Per brand

Kit hex wins when the approved kit has `tokens.colors`. Offer URLs come from kit `offerUrl`. Use a demo URL only when the CTA is explicitly a demo.

### Pavilion

- Logo files: `pavilion/frontend/public/brand/pavilion-logo-400.png`, `pavilion/frontend/public/brand/pavilion-logo-email.png`.
- Colors (approved kit): primary `#064e3b`, secondary `#022c22`, accent `#d1fae5`. Font: Plus Jakarta Sans.
- Tone from the approved kit: supportive, community-focused, clear, direct. Do: plain language, community and support, be direct. Do not: jargon, exaggerated claims, testimonials or reviews.
- Offer URL: `https://onpavilion.com/pricing`. Demo links only when the CTA is a demo.
- End card: see section 3. The live compositor does not burn it.
- Banned on Pavilion creatives: Stone Hill, SHMS, shmspto.org, Spring Hill, Panthers, Bank of America. Do not use `public/brand/cove-logo*` or `public/shms-logo*`.
- Canva: parent `FAHYZ30YN7g`, Social folder `FAHYZ5rLdvE`.

### Business Rocket

- Logo files: `businessrocket/web/public/brand/logo-mark.png` (also `.webp`, `.avif`, and `logo-mark-email.png`).
- Colors (approved kit): primary `#00274d`, secondary `#1a6bb5`, accent `#ff6600`. Font: Plus Jakarta Sans.
- Offer URL: `https://businessrocket.ai/pricing`. Demo links only when the CTA is a demo.
- Canva: parent `FAHYZ6mqOfs`, Social folder `FAHYZ7VQdD4`.

### AuraFlux

- Logo files: `auraflux/marketing/public/brand/logo.png`, `logo-512.png`, `logo-512-dark.png`, `logo-1024.png`. Profile marks: `social-profiles/linkedin-logo-400x400.png`, `social-profiles/google-logo-720x720.png`.
- Colors (approved kit): primary `#0f0f14`, secondary `#2a2a3a`, accent `#f5c542`. Font: Inter.
- Channels: Instagram, YouTube, and LinkedIn for the company page. TikTok upload is still manual.
- Offer URL: `https://auraflux.co/pricing`. Demo links only when the CTA is a demo.
- Canva: parent `FAHYZ1GpVOM`, Social folder `FAHYZ8yShjw`.

### Flooring Clearance Warehouse (FCW)

- Logo mark: `businessrocket/clients/_site-kits/fcw/brand/logo.png` (from live `FlooringClearanceWarehouse_Jan2020.png`). File into the FCW Canva Social folder before library use.
- Colors from approved kit / `clients/_site-kits/fcw/kit.json`: primary `#1B3A4B`, secondary `#C45C26`, accent `#F2A65A`. Fonts: Montserrat (display), Open Sans (body).
- Facebook only. Do not draft Instagram, TikTok, or YouTube. Do not post to the Business Rocket Facebook Page.
- Offer URLs: promo `https://flooringclearancewarehouse.com/deals/`, browse `https://flooringclearancewarehouse.com/shop/`.
- Canva: create parent **Flooring Clearance Warehouse** with Social / Site / Blog under Projects (do not file into brand Pavilion/BR/AF folders). Put `logo.png` in Social. Record the Social folder id in Staff workspace `ws-fcw.canva_folder_url` when known.

### Cash for Junk Cars Calgary (CFJC)

- Logo mark: `businessrocket/clients/_site-kits/cfjc/brand/logo.png` (from live `icon-270.png`). File into the CFJC Canva Social folder before library use.
- Colors (approved kit, corrected to live greens): primary `#0F4D26`, secondary `#1B7A3D`, accent `#F5B400`. Montserrat and Open Sans are listed on the seed kit.
- No SMM. Google Business hand-posts only, 2 per week (Tue and Thu 9:30 America/New_York). No ads.
- Offer URLs: primary `https://cashforjunkcarscalgary.ca/scrap-car-removal`, quote CTAs `https://cashforjunkcarscalgary.ca/contact`.
- Canva: create parent **Cash for Junk Cars Calgary** with Social / Site / Blog under Projects (do not file into brand Pavilion/BR/AF folders). Put `logo.png` in Social. Record the Social folder id in Staff workspace `ws-cfjc.canva_folder_url` when known.

## 3. Video specs

From `SOCIAL_VIDEO_LAYOUTS` and `socialVideoDurationIssue`.

| Cut | Aspect | Encode size | Duration Grok may approve | Hook | End card |
|---|---|---|---|---|---|
| YouTube Shorts, IG Reels, TikTok | 9:16 | 720x1280 or larger, same aspect | About 15s. Refuse under 12s or over 20s. Encode cap is 18s. | Opening beat is 0 to 3s (`storyboard.hookVisual`, `SOCIAL_HOOK_SECONDS` is 3) | Last 2 to 3s when the cut is at least 10s (`SOCIAL_CTA_END_SECONDS`) |
| YouTube long | 16:9 | 1280x720 or larger, same aspect | 60 to 90s. Approve refuses under 55s or over 95s. | First 15% of the cut | Same 2 to 3s reserve when the cut is at least 10s |

- Narration voice is Rob-HSKRG, ElevenLabs id `FuTer9FwKXtQWNVaEkED`. The post field `ai_meta.videoVoice` must be that id. `platform:elevenlabs` is the placeholder and does not pass. A missing id does not pass. The mp4 does not store the voice id.
- Audio: voiceover is on the audio track. Polish is soft fade-in, 44.1 kHz resample, and **loudnorm to -16 LUFS** on future renders only. Do not fail existing scheduled videos for LUFS or logo placement until they are re-rendered.
- Captions are not burned into the picture. YouTube, TikTok, and Instagram add captions in their own players. A video with burned-in captions fails. The compositor must leave caption cues empty. The brand end card is still required in the last 2 to 3 seconds. Do not burn the destination URL into that card. The tap uses `linkUrl`.
- Thumbnail: YouTube longs need an https cover (`aiMeta.coverUrl` or the first https image). Shorts do not. The cover is not a second feed image.
- Logo on video (future renders): bottom-left, ~10% width, clear space >= 0.5x mark height, light mark on dark scenes. Existing videos are not failed for missing logo until re-rendered.

## 4. Image specs

Canvas from `POST_CANVAS`. The headline sits in a solid brand-color band above the scene. It does not overlap the photo. Text-free site photos get that band. A site image that already has its own headline is posted as-is: do not crop it and do not add a second headline.

| Network | Aspect | Pixels |
|---|---|---|
| Instagram feed | 4:5 or 1:1 | 1080x1350 or 1080x1080 |
| Facebook, Google Business | 1:1 | 1080x1080 |
| LinkedIn | 1:1 | 1080x1080 |
| Short cover frame | 9:16 | 1080x1920 |
| YouTube long cover | 16:9 | 1600x900 in the still canvas. The video frame itself is 1280x720. |

- Headline band is at least 22% of the height and at most 42%. Font shrinks until the words fit. Minimum font is 28px, or 2.6% of the width, whichever is larger.
- Readable at phone size: if the fitted font hits that floor and the line still overflows the band, fail.
- Logo on stills (when stamped): bottom-left, ~10% width, clear space >= 0.5x mark height, light mark on dark scenes.
- Final stills come from that brand's Canva Social folder. OpenAI scenes are not the brand library. Do not publish a picture that is not already in the folder.

## 5. Pass or fail checklist

Grok runs every line. Approve only when each line is pass. Hold when the file cannot prove it. Do not Approve a hold.

1. Hook, body, CTA, visual, and 3 to 5 hashtags are present. CTA is a direct verb, not a weak CTA.
2. No invented offer, price, or stat.
3. No em dash or en dash in the copy or the on-image text.
4. On-image headlines and YouTube titles use Title Case (not all lowercase).
5. Caption describes the same still or cut as the file.
6. Image hash is new for this brand, or the only extra image is a video cover.
7. Video file is new, or it is the same ISO week on Instagram, TikTok, or YouTube Shorts only.
8. The slot is inside the weekly cap and is the only post that day on that channel.
9. Aspect and pixel size match section 3 or 4 for that network.
10. Duration is inside the approve band for that cut.
11. Audio is present and `videoVoice` is `FuTer9FwKXtQWNVaEkED`. Empty, `platform:elevenlabs`, and `en-US-AndrewNeural` fail. No captions are burned into the picture.
12. Opening beat matches the hook (0 to 3s).
13. Colors are the kit hex in this spec. No other hex.
14. Pavilion copy and pictures do not contain the banned names in section 2.
15. Stills are from the brand Canva Social folder.
16. CTA `linkUrl` is the kit offer URL (or demo URL when the CTA is a demo). FCW uses `/deals/` for promo and `/shop/` for browse. CFJC uses scrap-car-removal or `/contact` for quote CTAs.
17. Organic posts have no `#ad`. Paid posts include `#ad`.
18. **Waive for existing videos until re-render:** LUFS and logo placement. Fail those only on newly rendered cuts.

Fail, do not Approve: banned Pavilion names, dashes, invented offer or stat, wrong aspect, duration outside the band, duplicate image, video reused across weeks or twice on one channel, cap or same-day collision, all-lowercase headline, caption that does not match the file, voice id other than `FuTer9FwKXtQWNVaEkED`, burned-in captions, missing end card, wrong offer URL, organic `#ad`, or paid without `#ad`.
