# Reelcraft Platform Compliance Rules

**Status:** APPROVED (Phase 0 Baseline)
**Authority Level:** 3

---

## 1. Purpose

Social media and e-commerce affiliate platforms actively penalize low-effort automation, misleading product visuals, watermarked re-uploads, and undisclosed synthetic media. These rules (`COMP-*`) are authoritative constraints on both engine design and episode production.

---

## 2. Authoritative Compliance Rules

### `COMP-001` Prohibition of Still-Frame and Low-Effort Slideshows (TikTok Shop & Shopee)
TikTok Shop's High-Quality Video guidelines explicitly penalize static image slideshows, scrolling screenshot loops, and minimal-movement animations that lack genuine on-screen activity.
- **Engine Mandate:** No scene may hold completely static for more than `2.5` seconds. Compositions must combine purposeful camera motion, animated visual diagrams/typography, active synchronized captions, and (when showcasing physical goods) authentic B-roll or product detail demonstrations.
- **Production Mandate:** For physical products where texture, fit, or physical performance is the core selling point, creators MUST supply real hands-on clips (`visualSource: 'hybrid-real-footage'`) rather than relying solely on abstract shapes or static marketplace thumbnails.

### `COMP-002` Anti-Inauthentic and Anti-Repetition Discipline (YouTube Shorts & IG Reels)
YouTube's Inauthentic Content policy and Instagram's Originality ranking suppress mass-produced, identical-template videos lacking net editorial value.
- **Engine Mandate:** Provide multiple structurally distinct narrative archetypes (`explainer-hook`, `vs-comparison`, `spec-breakdown`) and Brand Pack motion/layout variation so episodes never look stamped from a single repetitive mold.
- **Production Mandate:** Every episode script must contribute genuine net information gain (verified specs, clear conceptual breakdown, real trade-offs, or structured comparisons) curated and fact-checked by a human.

### `COMP-003` Mandatory AI Provenance & Disclosure Tracking (Shopee Video, TikTok, YouTube)
Shopee Video enforces mandatory activation of its **AI-Generated Inform** toggle whenever videos contain third-party AI-generated voiceovers, images, or video (non-compliance risks video removal and 12 penalty points). TikTok and YouTube similarly enforce disclosure of realistic synthetic media.
- **Engine Mandate:** Every `Episode` MUST include a valid `provenance` block (`voiceoverSource`, `visualSource`, `productClaimsVerified`).
- **Automated Flagging:** The CLI render pipeline MUST compute `shopeeAiToggleRequired = true` whenever `voiceoverSource !== 'human'` OR `visualSource === 'ai-assisted'`, and print this warning visibly in both CLI output and `publish-manifest.json`.
- **Strategic Default:** Human recorded voiceover (`voiceoverSource: 'human'`) is the recommended default for maximum compliance safety and commission eligibility on Shopee Video and TikTok Shop.

### `COMP-004` Truthful Product Representation & Verified Claims
Both TikTok Shop and Shopee prohibit exaggerating a product's size, color, bundle contents, material, or real-world outcomes (such as fake before-and-after transformations or fabricated personal crisis stories).
- **Engine Mandate:** `ProductFrame` and `HybridMediaLayer` components must preserve natural aspect ratios (`object-fit: contain` or honest crop without warping) and must never apply deceptive beauty/color-distortion filters to product photos or footage.
- **Production Mandate:** `provenance.productClaimsVerified` must be explicitly set to `true` only after the creator confirms prices, specs, and claims match the official product detail page (PDP). Episode scripts must never invent fictional tragedies or medical miracles.

### `COMP-005` Clean Cross-Platform Export (Zero Third-Party Watermarks; First-Party Handle Allowed)
Cross-posting a video carrying a TikTok, CapCut, Instagram, Shopee, or Douyin watermark onto rival platforms triggers immediate unoriginal-content suppression or penalty points.
- **Engine Mandate:** All Reelcraft renders export directly from local Remotion to clean `.mp4` masters free of any rival platform or third-party editor watermarks.
- **First-Party Ownership Mark (`FR-023`):** To deter unauthorized scraping and reposting, compositions may render a subtle, text-only **first-party creator handle** (e.g., `@catatanfinansial`, zero social platform logos) strictly inside the Universal Safe Zone using Brand Pack watermark settings (`scene-shift` default or `corner-safe`). Creators publish each platform directly from this single clean master.

### `COMP-006` Mobile Legibility & Safe-Zone Compliance
Obscured captions, unreadable micro-text, or product callouts hidden behind TikTok's yellow basket or Like/Comment buttons destroy watch retention and viewer trust.
- **Engine Mandate:** All informative text, charts, captions, and CTAs must reside strictly inside the Active Safe Content Box (`x: 64..920`, `y: 240..1440` on `1080x1920`), with minimum `>= 4.5:1` contrast ratio for all primary copy and captions.
- **Human-Approved Two-Band (L-Shaped) Clarification (`BUNDLE-007`):** Because TikTok, IG Reels, and YouTube Shorts right-hand engagement rails begin in the lower half of the viewport (`y >= 840`), compositions using the Two-Band L-Shaped Safe Zone (`SAFE_BANDS`) may span symmetrically in the Upper Band (`y: 220..840`, `x: 56..1024`, center `540px`) and render full-bleed (`0..1080`) decorative UI chrome bars (such as mobile chat headers) with safe inner text padding (`>= 56px`), while strictly reserving the Lower Right Action Rail (`x <= 900` for `y: 840..1440`) and Bottom Safe Margin (`y <= 1440`).

### `COMP-007` Anti-Slop Copy & Zero Em Dashes
- **Engine Mandate:** Episode validation rejects em dash characters (`\u2014`) in on-screen text and captions.
- **Production Mandate:** Avoid deceptive clickbait urgency and generic AI filler phrases as specified in `DESIGN.md`.

---

## 3. Platform-Specific Account Readiness Notes (Indonesia Context)

- **TikTok Shop Affiliate:** Creator pathway requires at least 600 active followers, 18+ KTP KYC verification, and a public video posted in the last 28 days (or 0-follower Seller Center registration).
- **Shopee Affiliate / Shopee Video:** Requires clean non-watermarked exports, honest representation, and strict compliance with the AI-Generated toggle when TTS/AI assets are used.
- **Instagram Reels & YouTube Shorts:** Ideal for Link Bio funnels (Lynk.id, Linktree, Involve Asia, SaaS/digital affiliate) and keyword Auto-DM workflows where direct in-video shopping carts are unavailable.
