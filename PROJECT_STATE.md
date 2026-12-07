# Reelcraft Project State

**Document Type:** Operational Snapshot
**Authority:** Non-authoritative
**Snapshot Phase:** Phase 2 - Brand Packs, Creator Watermark & BangMotion Core Primitives: BUNDLE-002 VERIFIED DONE (`v0.0.2`)
**Repository Branch:** main
**Remote Origin:** `https://github.com/garinarka/reelcraft.git` (Private)
**Canonical Working Tree:** `/home/garin/projects/reelcraft`

> This document is an operational checkpoint only.
> It MUST NOT override authoritative project documentation, accepted ADRs,
> approved requirements, domain compliance rules, or AI governance.

---

## Current Status

Reelcraft has completed **Phase 0 (Specification & Governance Baseline)**, **Phase 1 (`BUNDLE-001`: Foundation & Canonical Contracts)**, and **Phase 2 (`BUNDLE-002`: Brand Packs, Creator Watermark & BangMotion Core Primitives)**.

The repository now has two WCAG AA verified multi-niche Brand Packs (`editorial-paper` and `studio-slate`), `BrandContext`, deterministic BangMotion x Remotion primitives (`CameraStage`, spring profiles, seeded PRNG, `SafeZoneOverlay`, `CreatorWatermark` with anti-repost `scene-shift` default, `KineticHeadline`, `AnimatedBarCompare`, `VerdictBadge`, `CtaEndCard`, `ProductFrame`, and `HybridMediaLayer`), and a 5-stage `npm run verify` pipeline with 29 passing unit tests.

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
- **Phase 2 (`BUNDLE-002`: `BRAND-001`..`BRAND-003`, `MOTION-001`..`MOTION-004`):** Spec amendments for `FR-023` Creator Watermark & `OPS-001` Creator Mode, `editorial-paper` & `studio-slate` Brand Packs, Universal 9:16 Safe Zones, `CreatorWatermark` (`scene-shift` default), `CameraStage`, kinetic/data/CTA/hybrid media components, and `validate:brands` verified done.

## Current Execution Boundary

- **Active READY Tasks:** None.
- **Next Unblocked Workstream (Pending Human Approval):** Phase 3 (`BUNDLE-003`: `AUDIO-001`..`AUDIO-003`, `ARCH-001`..`ARCH-003`, `CLI-001`, `CLI-002`, `QA-001`, `QA-002`, `OPS-001` - Archetypes, AudioMixer, DynamicCaptions, Local CLI Render, Sample Episodes, Still-Frame QA & Creator Mode `/create-episode`).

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

### Checkpoint 002 - Phase 2 Brand Packs, Creator Watermark & BangMotion Primitives (`BUNDLE-002`, 2026-12-07)
- **Scope:** Recorded human-approved spec amendments (`FR-023` First-Party Creator Watermark, `COMP-005` clarification, `OPS-001` Creator Mode in Phase 3); extended `BrandPackSchema` with `watermark` config (`scene-shift` default); implemented `editorial-paper` and `studio-slate` packs, `BrandContext`, `validate:brands`, Universal 9:16 `SAFE_ZONE`, `SafeZoneOverlay`, `CreatorWatermark`, `CameraStage`, `springs`, `seeded-random`, `KineticHeadline`, `AnimatedBarCompare`, `VerdictBadge`, `CtaEndCard`, `ProductFrame`, and `HybridMediaLayer`.
- **Verification:** 5-stage `npm run verify` passed (`tsc --noEmit`, `eslint .`, `validate:brands` 2/2 packs WCAG AA verified, 7 Vitest files / 29 tests passing, `verify:hygiene` passing) and `git diff --check` clean.
- **Next Gate:** Human push to `origin/main` and authorization to draft `BUNDLE-003` (Phase 3 MVP: Archetypes, Audio/Captions, Local CLI Render, Sample Episodes & Creator Mode `/create-episode`).
