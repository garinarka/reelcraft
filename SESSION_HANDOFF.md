# Reelcraft Session Handoff

**Document Type:** AI Session Recovery Guide
**Authority:** Non-authoritative
**Current Phase:** Phase 0 - Specification & Governance Baseline COMPLETE (Awaiting Human Review for Phase 1)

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

- Phase 0 documentation and governance baseline is complete inside `/home/garin/projects/reelcraft`.
- Architecture decisions `ADR-0001` through `ADR-0006` are authored and aligned with the Product Constitution and Platform Compliance Rules.
- No runtime source code or `package.json` has been created yet.
- Git repository is initialized on `main` with SSH commit signing and linked to `garinarka/reelcraft` on GitHub.
- No task specification in `docs/10-planning/tasks/` is marked `READY` yet.

## Immediate Next Steps (Upon Human Approval)

1. User reviews Phase 0 governance and product specs (and requests any adjustments to niche defaults, Brand Packs, archetypes, or scope).
2. Once approved, draft the first master task specification (`docs/10-planning/tasks/BUNDLE-001.md`) covering Phase 1 Foundation (`FOUND-001`..`FOUND-003` and `SCHEMA-001`..`SCHEMA-002`): Git initialization, Node/TypeScript/Remotion scaffold, ESLint/Vitest/verification pipeline, and canonical Zod schemas.
3. Present `BUNDLE-001` for explicit human approval before executing code.

## Recent Lifecycle Checkpoints

### Checkpoint 000 - Phase 0 Baseline Established (2026-12-07)
- **Outcome:** Full Phase 0 specification suite created in `/home/garin/projects/reelcraft`.
- **Blocked / Waiting On:** Human review of Phase 0 documents and authorization to begin Phase 1 (`BUNDLE-001`).
