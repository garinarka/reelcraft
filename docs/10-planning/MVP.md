# Reelcraft MVP Definition (v0.1.0)

**Status:** APPROVED (Phase 0 Baseline)
**Authority Level:** 5 - Implementation Planning

---

## 1. MVP Goal

Deliver a complete, verified, local-first programmatic short-form video engine that enables a solo creator to produce and render studio-grade, compliance-safe 9:16 affiliate videos across **at least two distinct niches** without manual timeline editing.

---

## 2. MVP Exit Criteria (Definition of Done)

Reelcraft MVP (`v0.1.0`) is complete only when ALL of the following are verified with concrete evidence:

1. **Workspace & Verification Foundation:**
   - Strict TypeScript + Remotion + Zod + ESLint + Vitest workspace is bootstrapped and `npm run verify` exits `0`.
2. **Multi-Niche Brand Pack Proof:**
   - `editorial-paper` (Edukasi/Keuangan/Buku) and `studio-slate` (Tech/Gadget/SaaS) are registered, pass WCAG AA `>= 4.5:1` contrast tests, and inject all styling cleanly without hardcoded tokens in engine components.
3. **BangMotion x Remotion Primitives:**
   - `CameraStage`, spring presets (`editorial`, `snappy`, `kinetic`), `KineticHeadline`, `DynamicCaptions`, `HybridMediaLayer`, `AnimatedBarCompare`, `VerdictBadge`, `CtaEndCard`, `AudioMixer` (VO + ducked BGM + SFX), and preview-only `SafeZoneOverlay` are implemented and deterministic.
4. **Three Working Narrative Archetypes:**
   - `explainer-hook`, `vs-comparison`, and `spec-breakdown` render cleanly inside Universal 9:16 Safe Zones (`1080x1920`, 30fps).
5. **Hybrid Audio & Compliance Manifest:**
   - Local Human VO audio mixing works end-to-end; optional pluggable `TtsAdapter` CLI hook is implemented cleanly; every CLI render generates `publish-manifest.json` accurately flagging `shopeeAiToggleRequired` and affiliate disclosure status.
6. **End-to-End Local CLI Workflow:**
   - `npm run new:episode`, `npm run validate:episode`, `npm run studio`, and `npm run render` work seamlessly on local workstation at Rp 0 compute cost.
7. **Committed Reference Samples Rendered Cleanly:**
   - At least two realistic Indonesian sample episodes (one using `editorial-paper` + `explainer-hook`, one using `studio-slate` + `vs-comparison` or `spec-breakdown`) validate cleanly and render crisp, watermark-free `.mp4` masters and QA still frames with zero HUD overlap.
