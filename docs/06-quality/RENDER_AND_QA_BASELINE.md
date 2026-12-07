# Reelcraft Render & Quality Assurance Baseline

**Status:** APPROVED (Phase 0 Baseline)
**Authority Level:** 5

---

## 1. Purpose

This document defines the mandatory verification contract that every code change and production release must pass before being declared complete. Because Reelcraft generates visual media as well as TypeScript code, quality verification combines static code checks, schema/compliance unit tests, and deterministic visual/render verification.

---

## 2. Mandatory Verification Pipeline (`npm run verify`)

Once Phase 1 establishes the TypeScript/Remotion workspace, `package.json` MUST define a single canonical `verify` script executing all mandatory stages in sequence, with zero stages skipped:

1. **TypeScript Strict Check:** `npm run typecheck` (`tsc --noEmit`)
2. **Lint & Formatting Check:** `npm run lint` (`eslint .`)
3. **Brand Pack & Sample Episode Validation:** `npm run validate:all`
   - Validates all registered Brand Packs (including WCAG AA `>= 4.5:1` contrast checks).
   - Validates all committed sample episodes against `episode.schema.ts`.
   - Verifies local asset integrity and zero em dashes (`\u2014`).
4. **Automated Unit & Compliance Tests:** `npm run test` (`vitest run`)
   - Schema positive & negative test cases (invalid provenance, overlapping captions, path traversal, em-dash rejection, hook length bounds).
   - Contrast calculation tests.
   - `PublishManifest` AI disclosure logic tests (`human` vs `tts` vs `hybrid` vs `ai-assisted`).
   - Deterministic PRNG / spring / duration calculation tests.
5. **Remotion Still-Frame Visual Smoke Test:** `npm run verify:stills`
   - Renders key still frames (Hook frame, mid-scene frame, CTA frame) for at least one sample episode per Brand Pack via Remotion CLI to prove zero runtime React/Remotion crashes, zero missing static assets, and clean bundling.
6. **Documentation & Hygiene Check:** `npm run verify:hygiene`
   - Verifies zero em dashes (`\u2014`) across docs/code/episodes and zero accidental secrets (`.env` tracked check).

No stage may be bypassed or weakened to achieve a green build.

---

## 3. Visual & Editorial QA Checklist (Before Publishing Any Real Episode)

Before uploading a rendered `.mp4` to TikTok, Instagram Reels, YouTube Shorts, or Shopee Video, the human creator checks:

- [ ] **Safe Zone Check (Studio Preview):** Toggled `SafeZoneOverlay` ON during preview; zero text, charts, or captions intersect Top (`0..240`), Bottom (`1440..1920`), or Right (`920..1080`) HUD zones.
- [ ] **Safe Zone Stripped (Final MP4):** Confirmed `SafeZoneOverlay` is NOT visible in the rendered `.mp4`.
- [ ] **3-Second Hook Clarity:** Headline is legible in under 1 second on a mobile-sized viewport.
- [ ] **Audio & Caption Sync:** Voiceover is crisp, BGM ducks cleanly under speech, SFX hits on transitions without clipping, and highlighted caption words match spoken rhythm.
- [ ] **Anti-Still-Frame Check:** No segment feels frozen or dead; transitions flow naturally.
- [ ] **Truthful Product Representation:** All prices, specs, and visual product depictions match the live official product listing.
- [ ] **Platform AI Disclosure:** Checked `publish-manifest.json` -> if `shopeeAiToggleRequired === true`, enable Shopee Video's AI-Generated toggle and apply applicable TikTok/YouTube labels before posting.
- [ ] **Clean Export:** Confirmed zero rival platform or third-party watermarks.

---

## 4. Defect Severity Classification

- **`P0` (Release / Publish Blocker):** Broken render, exposed secret, silent omission of required AI disclosure flag in `PublishManifest`, path traversal bug, or leaking `SafeZoneOverlay` into production MP4.
- **`P1` (Compliance / Quality Blocker):** Safe-zone text clipping, contrast failure (`< 4.5:1`), broken audio sync, non-deterministic render flicker, or distorted product aspect ratio.
- **`P2` (Maintainability / Regression):** Failed unit test, ESLint/TypeScript error, Brand Pack token leakage into core engine.
- **`P3` (Polish):** Minor spacing, documentation drift, or non-blocking timing tweak.
