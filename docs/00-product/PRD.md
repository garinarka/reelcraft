# Reelcraft Product Requirements Document (PRD)

**Status:** APPROVED (Phase 0 Baseline)
**Authority Level:** 2
**Release Target:** MVP (v0.1.0) -> V1 (v1.0.0)

---

## 1. Executive Summary

Manual short-form video editing (CapCut, After Effects, Premiere Pro) creates a severe production bottleneck for solo affiliate creators: producing clean motion graphics, kinetic typography, animated comparisons, and synced dynamic captions for a single 30 to 45 second video takes 3 to 6 hours. Meanwhile, cheap "one-click AI video generators" produce generic, repetitive slideshows that trigger TikTok Shop still-frame penalties, Shopee AI compliance strikes, YouTube Shorts inauthentic-content suppression, and immediate viewer swipe-aways.

**Reelcraft** solves this gap by combining **Remotion (React + TypeScript)** with **BangMotion choreography principles** in a structured, multi-niche engineering repository. Creators define episodes via validated JSON data contracts, pair them with either recorded human voiceover or optional TTS audio plus optional real B-roll/product images, preview them with live social-platform safe zones, and render watermark-free 9:16 `.mp4` masters locally via CLI.

---

## 2. Target Users & Personas

### Primary Persona: Solo Technical Affiliate Creator (MVP Focus)
- **Profile:** Developer or tech-savvy creator (or small team of 1 to 3 people) building faceless or semi-faceless educational/review accounts in Indonesia (with optional global English expansion).
- **Goals:** Publish 4 to 7 high-craft short-form videos per week per account, test multiple affiliate niches without rebuilding editing setups, maintain clean account health, and drive clicks to TikTok Shop, Shopee Affiliate, Link Bio (Lynk.id/Linktree), or SaaS/digital affiliate offers.
- **Pain Points:** Timeline editing fatigue, inconsistent typography/branding, text covered by TikTok/Shopee UI overlays, repetitive layouts causing viewer drop-off, and confusion over platform AI disclosure compliance.

### Secondary Persona: AI Coding & Production Agent
- **Profile:** AI assistant operating inside the repository to build new motion components, create Brand Packs, scaffold Episode JSON drafts from verified product briefs, and run automated QA checks.
- **Goals:** Work deterministically from typed schemas, clear visual specifications, and strict compliance guardrails without inventing unverified claims or breaking existing compositions.

---

## 3. Core Product Value Proposition

1. **Speed With Craft:** Cut per-video production time from 4+ hours of manual keyframing to 20 to 45 minutes (research, script, voiceover, JSON assembly, preview, render).
2. **Multi-Niche Scalability:** Switch an episode between distinct channel identities (e.g. `editorial-paper` for finance/books vs `studio-slate` for tech/gadgets) simply by referencing a `brandId`.
3. **Anti-Monotony Archetype Library:** Multiple distinct narrative structures (Explainer Hook, VS Comparison, Spec Breakdown, Hybrid B-Roll Overlay) prevent creative fatigue and algorithmic repetition flags.
4. **Compliance Built Into the Pipeline:** Schema-level tracking of AI provenance, mandatory truthful-claim reminders, safe-zone preview overlays, and clean watermark-free exports protect account longevity.

---

## 4. Core User Journeys (MVP)

### Journey 1: Create and Render an Educational Affiliate Episode (Human VO)
1. Creator selects a topic and verified affiliate product/tool (e.g., comparing two TWS earphones or explaining a finance/skincare concept leading to a curated Link Bio collection).
2. Creator creates an episode directory (`content/episodes/<episode-id>/`), records a 25 to 50 second voiceover (`.mp3` or `.wav`), and places clean product images or optional short hands-on B-roll clips inside `assets/`.
3. Creator (optionally assisted by an AI agent) writes `episode.json` referencing a `brandId` and an `archetype`, specifying scene beats, kinetic callouts, caption timing cues, and CTA metadata (with `voiceover.source = "human"`).
4. Creator runs schema validation (`npm run validate:episode -- <episode-id>`).
5. Creator opens Remotion Studio (`npm run studio`), toggles the `SafeZoneOverlay` to visually verify zero UI obstruction across TikTok/Reels/Shorts/Shopee Video, and checks pacing/audio sync.
6. Creator runs local CLI render (`npm run render -- <episode-id>`), producing a clean `1080x1920` `.mp4` plus a compliance publishing checklist (including exact AI disclosure status and recommended caption/CTA reminder).

### Journey 2: Rapid Production Using Optional TTS Adapter (Hybrid/Faceless)
1. Creator writes `episode.json` with narration script beats and sets `voiceover.source = "tts"` with configured adapter (e.g., local Edge TTS script or ElevenLabs via `.env` API key).
2. Creator runs the optional audio helper CLI to generate voiceover audio and word-level timing timestamps into the episode folder.
3. The compliance report automatically flags `AI_DISCLOSURE_REQUIRED = true` (specifically reminding the creator to toggle Shopee Video's "AI-Generated Inform" switch and follow TikTok/YouTube synthetic media rules).
4. Creator previews, verifies motion quality, and renders the final `.mp4`.

### Journey 3: Launching a New Niche Channel via a Brand Pack
1. Creator wants to test a new niche (e.g., Skincare Ingredients or Productivity Software).
2. Creator creates a new typed Brand Pack file in `src/brands/<brand-id>.ts` defining colors, fonts, spring presets, surface texture, and channel handle/CTA style.
3. Existing archetypes immediately inherit the new visual identity without touching a single line of motion engine code.

---

## 5. Functional Capabilities Overview

### 5.1 Multi-Niche Brand Pack System
- Typed `BrandPack` registry with WCAG AA contrast validation and explicit Anti-Slop Design Dials.
- Two distinct MVP reference Brand Packs (`editorial-paper` and `studio-slate`) validating true multi-niche flexibility.

### 5.2 Narrative Archetype Library (Anti-Monotony)
MVP ships with **three core archetypes** plus **hybrid media support**:
1. **`explainer-hook`**: Pain-point hook (0 to 3s) -> 2 to 4 animated concept/data beats -> solution bridge -> affiliate CTA end-card.
2. **`vs-comparison`**: Hook framing a common buyer dilemma -> animated side-by-side / split-screen comparison across 3 to 5 criteria (specs, price, use-case) -> clear verdict -> CTA.
3. **`spec-breakdown`**: Product/tool spotlight with animated feature callouts, numeric stat counters/bars, pros & honest trade-offs (builds high buyer trust) -> CTA.
- **Hybrid Media Layer (supported inside all archetypes):** Ability to embed real product cutouts, screen recordings (for SaaS/digital tools), or hands-on user-shot B-roll video clips seamlessly under animated motion overlays, kinetic callouts, and dynamic captions.

### 5.3 BangMotion-Inspired Motion Primitives
- Continuous camera container (pan, zoom, subtle drift, scene-to-scene spatial continuity).
- Spring physics presets (`snappy`, `editorial`, `kinetic`) eliminating linear robotic motion.
- Kinetic typography (staggered word/line reveals, highlight wipes, monumental tabular numbers).
- Animated data visuals (progress bars, comparison meters, badge stamps).
- Dynamic word-by-word spoken captions synchronized to audio cues.

### 5.4 Audio Mixing & Caption Pipeline
- Multi-track Remotion audio composition: Voiceover track (primary), optional BGM track with automatic ducking beneath speech, and rhythmic SFX cues (`whoosh`, `pop`, `tick`, `riser`) aligned to visual beat transitions.
- Support for human voiceover files + optional pluggable TTS generation scripts.
- Word-level or phrase-level caption JSON format compatible with manual cues, Whisper/alignment outputs, or TTS timing outputs.

### 5.5 Safe-Zone Guard & Compliance Manifest
- Interactive `SafeZoneOverlay` in Remotion Studio showing TikTok, IG Reels, YouTube Shorts, and Shopee Video HUD zones.
- Automatic post-render `publish-manifest.json` summarizing: duration, resolution, audio provenance, AI disclosure requirement flag, affiliate disclosure reminder, and target funnel CTA.

### 5.6 Local CLI Production Tooling
- Validate individual or all episodes against Zod schemas.
- Scaffold a new episode folder from a starter template.
- Render a specific episode (or a specific preview still frame) to `out/<episode-id>.mp4`.

---

## 6. Success Metrics & Validation KPIs

### Engineering & Production KPIs (MVP Release Gate)
- **Zero-Error Validation:** 100% of sample episodes pass strict TypeScript, ESLint, Zod schema, and unit tests.
- **Multi-Niche Proof:** The exact same archetype renders cleanly across both `editorial-paper` and `studio-slate` Brand Packs with zero visual overlap or contrast failure.
- **Render Performance:** A 35-second `1080x1920` 30fps episode renders locally cleanly to H.264 `.mp4` with verified audio stream and zero missing frames.
- **Production Velocity:** Creating a new episode JSON from an existing brief and rendering it takes under 30 minutes end-to-end.

### Content & Affiliate KPIs (Post-MVP Operational Tracking)
- **3-Second Hold Rate:** Target `>= 65%` viewer retention past the opening hook.
- **Average Watch Completion:** Target `>= 40%` on 25 to 45 second explainers.
- **Account Health:** Zero platform originality, still-frame, or undisclosed-AI strikes across TikTok Shop, Shopee Video, IG Reels, and YouTube Shorts.
- **Funnel Conversion:** Measurable click-through from video CTA to Link Bio / Showcase / Affiliate Product within the first 30 published episodes per niche test.

---

## 7. Risks and Mitigations

| Risk | Severity | Mitigation Built Into Reelcraft |
| :--- | :--- | :--- |
| TikTok/Shopee flags videos as "still-frame" or "low-effort template" | High | Enforce continuous motion (no static holds > 2.5s), multiple distinct archetypes, and native support for hybrid B-roll / screen recordings. |
| Shopee Video 12-point penalty for undisclosed AI voice/visuals | High | Mandatory `provenance` block in Episode JSON + automated `AI_DISCLOSURE_REQUIRED` flag in render manifest; prioritize Human VO workflow. |
| Text or captions covered by TikTok/Shopee yellow basket UI | Medium | Hardcoded Universal Safe Zone layout bounds (`y: 240..1440`, `x: 64..920`) plus mandatory Studio SafeZoneOverlay visual check. |
| Remotion license violation if team scales | Low | Free commercial license covers solo creator and teams up to 3 people (`ADR-0001`); documented upgrade gate if headcount ever reaches 4+. |
| Visual monotony across episodes in one account | Medium | Brand Pack variations + 3 distinct MVP archetypes + dynamic camera/accent randomization within brand rules. |
