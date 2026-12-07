# Reelcraft Delivery Roadmap

**Status:** APPROVED (Phase 0 Baseline)
**Authority Level:** 5 - Implementation Planning

---

## Phase 0: Specification & Governance Baseline (COMPLETE)
- Product Constitution, PRD, Scope, Requirement Baseline, Traceability Matrix
- Domain Model, Platform Compliance Rules, Affiliate Funnel Rules
- Engine Architecture, Canonical Episode Contract, BangMotion x Remotion Spec
- Render & QA Baseline, Local Production Workflow
- Accepted ADRs (`ADR-0001` through `ADR-0006`)
- AI Constitution, Task Protocol, MVP, Roadmap, Backlog, and `.agents/` rules/workflows

---

## Phase 1: Foundation & Canonical Contracts (`v0.0.1`)
- Git repository initialization, `.gitignore`, `.env.example`
- Node/TypeScript/Remotion workspace scaffold + ESLint + Vitest + `npm run verify` contract
- Canonical Zod schemas (`brand.schema.ts`, `episode.schema.ts`, `caption.schema.ts`)
- Contrast checker utility, em-dash hygiene validator, safe local asset path validator, and `PublishManifest` compliance generator
- Comprehensive unit tests for schemas, contrast, and AI disclosure compliance

---

## Phase 2: Brand Packs & BangMotion Core Primitives (`v0.0.2`)
- `BrandPack` registry & `BrandContext` + two reference packs (`editorial-paper`, `studio-slate`)
- Universal Safe Zone constants (`safe-zone.ts`) + preview-only `SafeZoneOverlay`
- BangMotion Remotion primitives: `CameraStage`, spring presets, seeded PRNG, `KineticHeadline`, `DynamicCaptions`, `HybridMediaLayer`, `AnimatedBarCompare`, `VerdictBadge`, `CtaEndCard`
- Font loading setup (`@remotion/google-fonts` or local fonts)

---

## Phase 3: Archetypes, Hybrid Audio & Local CLI (`v0.1.0` - MVP Release)
- Multi-track `AudioMixer` (Human VO priority + BGM speech ducking + transition SFX)
- Optional pluggable `TtsAdapter` CLI script (zero-cost baseline adapter + clean ElevenLabs extension point)
- Three narrative archetypes (`explainer-hook`, `vs-comparison`, `spec-breakdown`) + Remotion `Root.tsx` with `calculateMetadata`
- Local CLI commands (`new:episode`, `validate:episode`, `render`, `verify:stills`) emitting clean `.mp4` + `publish-manifest.json`
- Creator Mode workflow (`.agents/workflows/create-episode.md`, `OPS-001`) enabling brain-dump-to-MP4 daily production by AI agent without engineering bundle overhead
- Reference sample episodes (2+ Indonesian affiliate examples) + full MVP visual & render verification

---

## Phase 4: Field Validation & V1 Enhancements (Post-MVP, Driven by Live Channel Data)
- Publish first 15 to 30 real episodes across 1 to 2 test channels (measure 3-second hold rate, completion, Link Bio / Showcase clicks)
- Local Whisper / forced-alignment CLI helper to auto-generate word-level `captions.json` from recorded Human VO
- Additional Brand Packs (e.g., `clean-botanical` for Skincare/Health) and archetypes (`myth-vs-fact`, `top-3-curated`)
- Sequential local batch render queue (`render:batch`)
- Evaluate cloud rendering (`@remotion/lambda`) ONLY if sustained daily render volume justifies an ADR
