# Reelcraft Project State

**Document Type:** Operational Snapshot
**Authority:** Non-authoritative
**Snapshot Phase:** Phase 1 - Foundation & Canonical Contracts: BUNDLE-001 VERIFIED DONE (`v0.0.1`)
**Repository Branch:** main
**Remote Origin:** `https://github.com/garinarka/reelcraft.git` (Private)
**Canonical Working Tree:** `/home/garin/projects/reelcraft`

> This document is an operational checkpoint only.
> It MUST NOT override authoritative project documentation, accepted ADRs,
> approved requirements, domain compliance rules, or AI governance.

---

## Current Status

Reelcraft has completed **Phase 0 (Specification & Governance Baseline)** and **Phase 1 (`BUNDLE-001`: Foundation & Canonical Contracts)**.

The strict TypeScript + Remotion 4.x + Zod + ESLint + Vitest workspace is operational, all canonical `BrandPack`, `CaptionCue`, `Episode`, and `PublishManifest` contracts are implemented and verified with 20 passing unit tests, and the automated hygiene check enforces zero em dashes and zero tracked `.env` files.

## Founding Decisions Locked (Human-Confirmed)

1. **Project Identity:** `reelcraft` at `/home/garin/projects/reelcraft` (independent from `/home/garin/projects/webtrah`).
2. **Product Positioning:** Multi-niche programmatic short-form video engine supporting multiple swappable Brand/Theme Packs for multiple social media accounts and affiliate verticals.
3. **Audio & Voiceover Strategy:** Hybrid and flexible pipeline prioritizing local human voiceover recordings (`.wav`/`.mp3`) alongside optional pluggable TTS adapters, backed by mandatory AI provenance metadata for platform compliance.
4. **Governance Standard:** Full Webtrah-grade specification-driven engineering adapted cleanly for a programmatic video and affiliate production domain.

## Accepted Architecture Decisions (Phase 0 Baseline)

1. `ADR-0001`: Remotion Programmatic Video Engine (React + TypeScript, Free Commercial License for solo/small teams <= 3).
2. `ADR-0002`: BangMotion Choreography Principles inside Remotion (continuous camera, spring physics, anti-PPT motion craft).
3. `ADR-0003`: Multi-Niche Brand Pack Separation Architecture (Engine vs BrandPack vs Episode).
4. `ADR-0004`: Hybrid Voiceover Pipeline and Mandatory AI Disclosure Provenance.
5. `ADR-0005`: Zod Canonical Episode and Brand Pack Contract.
6. `ADR-0006`: Local-First CLI Render Pipeline (Rp 0 fixed compute cost before optional cloud scaling).

## Completed Execution Lifecycles

- **Phase 0 (`DOC-001` through `DOC-006`):** Complete specification and governance baseline authored and signed.
- **Phase 1 (`BUNDLE-001`: `FOUND-001`, `FOUND-002`, `SCHEMA-001`, `SCHEMA-002`, `SCHEMA-003`):** TypeScript/Remotion workspace, canonical Zod schemas, WCAG AA contrast check, path-traversal asset validator, compliance manifest generator, and `npm run verify` pipeline verified done.

## Current Execution Boundary

- **Active READY Tasks:** None.
- **Next Unblocked Workstream (Pending Human Approval):** Phase 2 (`BUNDLE-002`: `BRAND-001`..`BRAND-003` and `MOTION-001`..`MOTION-004` - Multi-niche Brand Pack registry, `editorial-paper` & `studio-slate` packs, Universal Safe Zones + `SafeZoneOverlay`, and BangMotion x Remotion primitives).

## Recent Lifecycle Checkpoints

### Checkpoint 000 - Phase 0 Specification & Governance Baseline (2026-12-07)
- **Scope:** Created full Phase 0 governance, product constitution, PRD, scope, requirements, traceability matrix, domain model, platform compliance rules, affiliate funnel rules, engine architecture, episode contract, BangMotion x Remotion spec, render/QA baseline, local production workflow, ADR-0001 through ADR-0006, AI constitution, task protocol, MVP, roadmap, backlog, and `.agents/` rules/workflows.
- **Code Touched:** None (pre-code Phase 0 gate).
- **Verification:** Cross-document ID consistency and zero-em-dash audit passed.
- **Next Gate:** Human review of Phase 0 documents and explicit authorization to draft the first `READY` task specification (`BUNDLE-001` / Phase 1 Foundation).

### Checkpoint 001 - Phase 1 Foundation & Canonical Contracts (`BUNDLE-001`, 2026-12-07)
- **Scope:** Bootstrapped Node/TypeScript strict + Remotion `4.0.548` + React 19 + Zod + ESLint + Vitest workspace (`FOUND-001`, `FOUND-002`); implemented `BrandPackSchema`, `CaptionsBlockSchema`, `EpisodeSchema`, WCAG AA contrast checker, recursive em-dash guard, path-traversal-safe asset validator (`SCHEMA-001`, `SCHEMA-002`), pure `PublishManifest` compliance generator (`SCHEMA-003`), and `scripts/verify-hygiene.ts`.
- **Verification:** `npm run verify` passed all 4 stages (`tsc --noEmit`, `eslint .`, 4 Vitest files / 20 tests passing, `verify:hygiene` passing) and `git diff --check` clean.
- **Next Gate:** Human push to `origin/main` and authorization to draft `BUNDLE-002` (Phase 2: Brand Packs & BangMotion Core Primitives).
