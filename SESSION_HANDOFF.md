# Reelcraft Session Handoff

**Document Type:** AI Session Recovery Guide
**Authority:** Non-authoritative
**Current Phase:** Phase 1 - Foundation & Canonical Contracts: BUNDLE-001 VERIFIED DONE (Next: BUNDLE-002 Phase 2 Brand Packs & Motion Primitives)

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

- Phase 0 specification and governance baseline (`DOC-001`..`DOC-006`) is complete and pushed on `origin/main`.
- Phase 1 (`BUNDLE-001`: `FOUND-001`, `FOUND-002`, `SCHEMA-001`..`SCHEMA-003`) is VERIFIED DONE on `main`.
- Architecture decisions `ADR-0001` through `ADR-0006` are accepted and enforced by Zod schemas, unit tests, and `npm run verify`.
- No task specification in `docs/10-planning/tasks/` is currently `READY`.

## Immediate Next Steps (Upon Human Approval)

1. User pushes `BUNDLE-001` signed commits to `origin/main`.
2. Draft master task specification `docs/10-planning/tasks/BUNDLE-002.md` covering Phase 2 (`BRAND-001`..`BRAND-003` and `MOTION-001`..`MOTION-004`): Brand Pack registry & `BrandContext`, reference packs (`editorial-paper`, `studio-slate`), Universal 9:16 Safe Zones + `SafeZoneOverlay`, `CameraStage`, spring presets, kinetic typography, data primitives, and `HybridMediaLayer`.
3. Present `BUNDLE-002` for explicit human approval before implementing Phase 2 code.

## Recent Lifecycle Checkpoints

### Checkpoint 000 - Phase 0 Baseline Established (2026-12-07)
- **Outcome:** Full Phase 0 specification suite created in `/home/garin/projects/reelcraft`.
- **Blocked / Waiting On:** Human review of Phase 0 documents and authorization to begin Phase 1 (`BUNDLE-001`).

### Checkpoint 001 - BUNDLE-001 Verified Done (2026-12-07)
- **Outcome:** Phase 1 Foundation & Canonical Contracts (`FOUND-001`, `FOUND-002`, `SCHEMA-001`..`SCHEMA-003`) implemented and verified with `npm run verify` (20/20 tests passing, zero lint/type/hygiene errors).
- **Blocked / Waiting On:** Human push to `origin/main` and authorization to draft `BUNDLE-002` (Phase 2: Brand Packs & BangMotion Core Primitives).
