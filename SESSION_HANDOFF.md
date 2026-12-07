# Reelcraft Session Handoff

**Document Type:** AI Session Recovery Guide
**Authority:** Non-authoritative
**Current Phase:** Phase 2 - Brand Packs, Creator Watermark & BangMotion Core Primitives: BUNDLE-002 VERIFIED DONE (Next: BUNDLE-003 Phase 3 MVP Release)

> This file exists so any new human or AI session can recover exact project state
> from the repository instead of relying on chat history.
> Repository authority always takes precedence over this handoff document.

---

## Start Here

A new AI session must begin by reading:

1. `AGENTS.md`
2. `PROJECT_STATE.md`
3. `DESIGN.md`
4. `docs/00-product/PRODUCT_CONSTITUTION.md`
5. `docs/00-product/PRD.md` and `docs/00-product/SCOPE.md`
6. `docs/01-requirements/REQUIREMENT_BASELINE.md`
7. `docs/02-domain/DOMAIN_MODEL.md`, `docs/02-domain/PLATFORM_COMPLIANCE_RULES.md`, and `docs/02-domain/AFFILIATE_FUNNEL_RULES.md`
8. `docs/09-ai/AI_CONSTITUTION.md` and `docs/09-ai/TASK_PROTOCOL.md`
9. Applicable accepted ADRs in `docs/08-decisions/`
10. `docs/10-planning/BACKLOG.md` and any active `READY` task specification in `docs/10-planning/tasks/`

Do not reconstruct requirements from memory or chat transcripts when repository documentation exists.

## Current Project Position

- Phase 0 specification and governance baseline (`DOC-001`..`DOC-006`) and Phase 1 (`BUNDLE-001`) are pushed on `origin/main`.
- Phase 2 (`BUNDLE-002`: `BRAND-001`..`BRAND-003`, `MOTION-001`..`MOTION-004`) is VERIFIED DONE on `main`.
- Architecture decisions `ADR-0001` through `ADR-0006` and spec amendment `FR-023` (`CreatorWatermark`) are implemented and enforced by the 5-stage `npm run verify` pipeline.
- No task specification in `docs/10-planning/tasks/` is currently `READY`.

## Immediate Next Steps (Upon Human Approval)

1. User pushes `BUNDLE-002` signed commits to `origin/main`.
2. Draft master task specification `docs/10-planning/tasks/BUNDLE-003.md` covering Phase 3 MVP (`AUDIO-001`..`AUDIO-003`, `ARCH-001`..`ARCH-003`, `CLI-001`, `CLI-002`, `QA-001`, `QA-002`, `OPS-001`): `AudioMixer`, `DynamicCaptions`, `TtsAdapter` hook, `ExplainerHook`, `VsComparison`, `SpecBreakdown`, Remotion `Root.tsx`, `new:episode` / `validate:episode` / `render` / `verify:stills` CLIs, 2 reference Indonesian sample episodes, and Creator Mode `.agents/workflows/create-episode.md`.
3. Present `BUNDLE-003` for explicit human approval before implementing Phase 3 MVP code.

## Recent Lifecycle Checkpoints

### Checkpoint 000 - Phase 0 Baseline Established (2026-12-07)
- **Outcome:** Full Phase 0 specification suite created in `/home/garin/projects/reelcraft`.
- **Blocked / Waiting On:** Human review of Phase 0 documents and authorization to begin Phase 1 (`BUNDLE-001`).

### Checkpoint 001 - BUNDLE-001 Verified Done (2026-12-07)
- **Outcome:** Phase 1 Foundation & Canonical Contracts (`FOUND-001`, `FOUND-002`, `SCHEMA-001`..`SCHEMA-003`) implemented and verified with `npm run verify` (20/20 tests passing, zero lint/type/hygiene errors).
- **Blocked / Waiting On:** Human push to `origin/main` and authorization to draft `BUNDLE-002` (Phase 2: Brand Packs & BangMotion Core Primitives).

### Checkpoint 002 - BUNDLE-002 Verified Done (2026-12-07)
- **Outcome:** Phase 2 Brand Packs, Creator Watermark (`scene-shift` anti-repost default), and BangMotion x Remotion core primitives (`BRAND-001`..`BRAND-003`, `MOTION-001`..`MOTION-004`) implemented and verified with 5-stage `npm run verify` (2/2 Brand Packs WCAG AA verified, 29/29 tests passing, zero lint/type/hygiene errors).
- **Blocked / Waiting On:** Human push to `origin/main` and authorization to draft `BUNDLE-003` (Phase 3 MVP Release + Creator Mode `/create-episode`).
