# Reelcraft Requirement Baseline

**Status:** APPROVED (Phase 0 Baseline)
**Authority Level:** 2

---

## 1. Purpose

This document establishes the numbered, traceable functional (`FR-*`) and non-functional (`NFR-*`) requirements for Reelcraft MVP. Every implementation task must trace back to one or more requirement IDs defined here.

---

## 2. Functional Requirements

### Engine & Canvas Foundation
- **`FR-001` Vertical 9:16 Master Canvas:** The engine shall render short-form compositions at `1080x1920` resolution at `30fps` (with configurable `60fps` per episode) to H.264 `.mp4` with AAC stereo audio.
- **`FR-002` Dynamic Duration Calculation:** Episode total duration in frames shall be calculated deterministically from audio track duration and scene timing cues (via Remotion `calculateMetadata`), eliminating hardcoded clip truncation or dead trailing silence.
- **`FR-003` Clean Third-Party Watermark-Free Output:** Rendered `.mp4` files shall contain zero third-party editor or rival social platform watermarks (e.g., CapCut, TikTok, Douyin, or Shopee logos).
- **`FR-023` First-Party Creator Ownership Watermark:** Compositions shall support an optional, clean first-party creator handle mark (`CreatorWatermark`, zero rival platform icons) rendered strictly inside the Universal 9:16 Safe Zone with `scene-shift` (anti-repost default), `corner-safe`, and `off` modes configured per Brand Pack.

### Multi-Niche Brand Pack System
- **`FR-004` Swappable Brand Packs:** Every composition shall consume all visual styling (colors, fonts, surface texture, motion personality, watermark/handle mark) exclusively from a typed `BrandPack` resolved by `brandId`.
- **`FR-005` Reference Multi-Niche Packs:** MVP shall provide at least two visually distinct, validated Brand Packs (`editorial-paper` and `studio-slate`) demonstrating multi-niche operation without engine modifications.
- **`FR-006` Brand Contrast Validation:** Brand Pack validation shall verify that primary ink against canvas and surface meets WCAG AA (`>= 4.5:1`) contrast thresholds.

### Content Contract & Validation
- **`FR-007` Canonical Zod Episode Schema:** Every episode shall be defined by a structured JSON document validated strictly by Zod before preview or render.
- **`FR-008` Local Asset Integrity Check:** The validator shall verify that every local media path referenced by an episode (voiceover audio, product images, optional B-roll clips, SFX, BGM) exists on disk prior to starting a render.
- **`FR-009` Zero-Em-Dash Content Guard:** Episode validation shall reject em dash characters (`\u2014`) in on-screen text and captions to preserve copy hygiene.

### Motion Craft & Safe Zones
- **`FR-010` Universal Safe Zone Layout:** All textual overlays, charts, product callouts, captions, and CTAs shall render strictly within the Active Safe Content Box (`x: 64..920`, `y: 240..1440` on `1080x1920`).
- **`FR-011` Preview-Only Safe Zone Overlay:** Remotion Studio shall provide a toggleable `SafeZoneOverlay` visualizing TikTok, IG Reels, YouTube Shorts, and Shopee Video HUD zones; this overlay shall be forcibly disabled during production CLI renders.
- **`FR-012` Continuous Motion & Anti-Still-Frame Guard:** Core motion primitives shall implement spring-driven choreography, staggered reveals, and subtle continuous camera/visual life so no scene remains visually frozen beyond 2.5 seconds.
- **`FR-013` Multi-Archetype Composition Library:** MVP shall implement three distinct narrative archetypes (`explainer-hook`, `vs-comparison`, `spec-breakdown`) consuming the shared motion primitive library.
- **`FR-014` Hybrid Real Media Support:** All archetypes shall support embedding authentic local product photos, screen recordings, or user-shot B-roll video clips seamlessly behind or alongside motion overlays without distorting product aspect ratios.

### Hybrid Audio & Dynamic Captions
- **`FR-015` Human-First Hybrid Voiceover:** Episodes shall accept recorded human voiceover audio files (`.wav`, `.mp3`, `.m4a`) directly, and support an optional pluggable TTS adapter workflow for synthetic voice generation.
- **`FR-016` Multi-Track Audio Mixing & Ducking:** The audio layer shall mix Voiceover, optional background music (BGM) with automatic volume ducking when speech is active, and frame-accurate transition SFX cues.
- **`FR-017` Synchronized Dynamic Captions:** Episodes shall render word-level or phrase-level animated captions inside the safe zone, highlighting the actively spoken segment.

### Compliance & Affiliate Funnel Support
- **`FR-018` Provenance & AI Disclosure Metadata:** Every episode schema shall require an explicit `provenance` block declaring `voiceoverSource` (`human`, `tts`, `hybrid`), `visualSource` (`code-motion`, `hybrid-real-footage`, `ai-assisted`), and factual verification confirmation.
- **`FR-019` Publish Compliance Manifest:** Every CLI render shall emit a sibling `publish-manifest.json` summarizing video specs, computed `aiDisclosureRequired` flag (especially for Shopee Video and TikTok), affiliate disclosure reminder, and configured CTA destination type.
- **`FR-020` Structured Affiliate CTA & Disclaimer:** Every archetype shall support a dedicated, safe-zone-compliant CTA end-beat (e.g., Link Bio, Keranjang Kuning, Komentar/DM keyword) and optional subtle affiliate disclosure tag (`#afiliasi` / `Tautan afiliasi`).

### Local CLI Operations
- **`FR-021` Episode Scaffolding CLI:** Creators shall be able to scaffold a new episode directory and starter JSON via a single CLI command.
- **`FR-022` Episode Validation & Render CLI:** Creators shall be able to validate episodes, render preview still frames at key timestamps, and render final `.mp4` outputs locally via CLI commands.

---

## 3. Non-Functional Requirements

- **`NFR-001` Zero Fixed Render Cost:** All MVP rendering, validation, and previewing shall run locally on Linux/macOS/Windows with Node.js >= 20 at Rp 0 recurring infrastructure cost.
- **`NFR-002` License Compliance:** All MVP dependencies shall be open-source or free for solo/small-team (<= 3 people) commercial use (Remotion Free Commercial License per `ADR-0001`).
- **`NFR-003` Deterministic Renders:** Rendering the exact same episode JSON and asset inputs twice shall produce visually identical frame outputs (zero unseeded `Math.random()` inside Remotion render components).
- **`NFR-004` Type Safety & Static Verification:** The codebase shall compile cleanly under TypeScript `strict: true` and pass ESLint without suppressed errors.
- **`NFR-005` Secret Hygiene:** External API credentials (such as optional ElevenLabs TTS keys) shall be loaded strictly from environment variables and never persisted in source control, episode JSON, or render manifests.
- **`NFR-006` Modular Extensibility:** Adding a new Brand Pack shall require creating at most one Brand Pack module and registering it, with zero edits to archetype or motion primitive components.
- **`NFR-007` Fast Local Feedback:** Still-frame preview renders for visual QA shall complete in seconds on local hardware, and Studio live preview shall scrub smoothly across beats.
