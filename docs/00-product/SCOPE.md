# Reelcraft Product Scope

**Status:** APPROVED (Phase 0 Baseline)
**Authority Level:** 2
**Release Focus:** Phase 0 -> MVP (v0.1.0) -> V1 (v1.0.0)

---

## 1. Scope Principle

Reelcraft shall not chase premature SaaS features, cloud infrastructure, or fragile social-media auto-posting bots. The MVP must first prove a **fast, repeatable, compliance-safe, studio-grade local production pipeline** capable of powering multiple affiliate niches cleanly.

---

## 2. MVP In Scope (v0.1.0)

### Engineering & Repository Foundation
- TypeScript strict-mode workspace with Remotion core setup (`1080x1920`, 30fps default).
- Canonical Zod schemas for `BrandPack` and `Episode` contracts.
- Automated verification pipeline: typecheck, ESLint, schema validation, unit tests (Vitest), and Remotion still-frame smoke test.
- Local `.env.example` template for optional external adapters (never committing secrets).

### Multi-Niche Brand Pack System
- Typed `BrandPack` interface and registry.
- Automated contrast and token sanity validation.
- Two complete reference Brand Packs:
  1. `editorial-paper` (Edukasi, Keuangan, Buku, Self-Improvement)
  2. `studio-slate` (Tech, Gadget, AI Tools, Komparasi Produk)

### BangMotion x Remotion Core Primitives
- Continuous `CameraStage` wrapper (pan, push-in, subtle drift, spatial beat transitions).
- Spring physics preset module (`snappy`, `editorial`, `kinetic`).
- Kinetic typography primitives (`KineticHeadline`, `HighlightPhrase`, `TabularStat`).
- Animated data & visual primitives (`AnimatedBarCompare`, `VerdictBadge`, `ProductFrame`, `HybridMediaLayer`).
- Word-highlighted `DynamicCaptions` synced to cue timestamps.
- `SafeZoneOverlay` dev-only guide covering TikTok, IG Reels, YouTube Shorts, and Shopee Video HUD zones.

### Narrative Archetypes (3 MVP Archetypes)
- `explainer-hook`
- `vs-comparison`
- `spec-breakdown`
- All three support optional hybrid B-roll video or screen-recording media slots.

### Hybrid Audio & Caption Pipeline
- Remotion audio mixer supporting Human VO (`.wav`/`.mp3`), optional BGM with speech-ducking volume envelope, and transition SFX triggers.
- Optional pluggable CLI TTS adapter interface (starting with one zero-cost local/CLI adapter or bring-your-own audio workflow, plus clean extension hook for ElevenLabs).
- Structured caption cue schema (`captions.json` or inline cue array) with helper converter from SRT/word-timestamps.

### Local CLI & Compliance Output
- `validate`: validates Brand Packs and Episode JSON + checks referenced local media files exist.
- `new:episode`: scaffolds a new episode folder and valid starter JSON.
- `render`: renders a clean watermark-free `.mp4` to `out/` and emits `publish-manifest.json` with AI disclosure and affiliate compliance flags.
- At least 2 complete sample episodes (one per Brand Pack) proving end-to-end rendering.

---

## 3. V1 Planned Scope (Post-MVP, Requires Evidence From Live Channel Tests)

- Additional archetypes (e.g., `myth-vs-fact`, `story-case-study`, `top-3-curated`).
- Additional Brand Packs (e.g., `clean-botanical` for skincare/wellness, `bold-commerce` for high-energy deal breakdowns).
- Local Whisper/forced-alignment helper CLI to auto-generate word-level caption cues directly from a recorded Human VO `.wav`/`.mp3` file.
- Batch render queue CLI (`render:batch`) for rendering multiple episodes sequentially overnight.
- Aspect-ratio variant export (`16:9` YouTube long-form or `4:5` Instagram feed carousel frame stills).
- Optional lightweight affiliate link registry / Link Bio JSON export helper (for syncing product catalogs with Lynk.id or custom landing pages).

---

## 4. Explicit Out of Scope (Non-Goals)

The following are strictly excluded unless justified by a future accepted ADR:

- **Auto-Posting / Headless Browser Social Bots:** Never automate uploads or logins to TikTok, Instagram, YouTube, or Shopee (high account ban risk).
- **Web SaaS Dashboard / Multi-Tenant Cloud Backend:** No web auth, database, billing, or public user editor in MVP or V1.
- **Cloud Rendering (`@remotion/lambda` / AWS):** Deferred until local rendering becomes a measured bottleneck (e.g., > 20 videos/day).
- **Generative AI Video Synthesis (Sora/Runway/Kling wrappers):** Reelcraft focuses on crisp, controllable code-driven motion graphics and authentic hybrid B-roll, not unpredictable AI video hallucinations that distort real products.
- **Copyright-Infringing Scrapers:** No scrapers that download other creators' TikTok/Douyin/Shopee videos for re-editing.
