---
task_id: BUNDLE-001
status: DONE
priority: P0
phase: Phase 1 - Foundation & Canonical Contracts
included_backlog_ids:
  - FOUND-001
  - FOUND-002
  - SCHEMA-001
  - SCHEMA-002
  - SCHEMA-003
---

# Task BUNDLE-001

## 1. Objective

Bootstrap the Reelcraft TypeScript + Remotion + Zod + Vitest + ESLint engineering foundation (`FOUND-001`, `FOUND-002`) and implement the canonical runtime data contracts, WCAG AA contrast validator, em-dash hygiene guard, safe local asset path validator, and compliance `PublishManifest` generator (`SCHEMA-001`, `SCHEMA-002`, `SCHEMA-003`) with full automated test coverage.

This bundle establishes the strict, type-safe backbone that Phase 2 (Brand Packs & BangMotion Primitives) and Phase 3 (Archetypes, Audio & Local CLI) build on without guesswork.

## 2. Authoritative References

- **Requirements:** `FR-001`, `FR-002`, `FR-006`, `FR-007`, `FR-008`, `FR-009`, `FR-018`, `FR-019`, `NFR-001`, `NFR-002`, `NFR-004`, `NFR-005`
- **Domain & Compliance Rules:** `DOM-BrandPack`, `DOM-Episode`, `DOM-Provenance`, `DOM-PublishManifest`, `COMP-003`, `COMP-004`, `COMP-006`, `COMP-007`
- **Accepted ADRs:** `ADR-0001` (Remotion), `ADR-0003` (Brand Pack Separation), `ADR-0004` (Hybrid VO & AI Disclosure), `ADR-0005` (Zod Canonical Contract), `ADR-0006` (Local-First CLI)
- **Specs:** `DESIGN.md`, `docs/03-architecture/ENGINE_ARCHITECTURE.md`, `docs/04-content-schema/EPISODE_CONTRACT.md`, `docs/06-quality/RENDER_AND_QA_BASELINE.md`

## 3. Selected Skills

- `antislop` + `antislop-code` (`~/.gemini/config/skills/`): Zero em dashes, zero decorative/narrating AI-slop comments; comments limited to domain invariants, math rationale, and security constraints.
- `security-audit` (`~/.gemini/config/skills/`): Path-traversal defense in `src/schema/assets.ts` and secret-handling hygiene in `.env.example` and `scripts/verify-hygiene.ts`.

## 4. Scope & Exclusions

### In Scope
1. **Workspace & Tooling (`FOUND-001`, `FOUND-002`):**
   - `package.json` with Tier A dependencies only (`remotion`, `@remotion/cli`, `@remotion/bundler`, `@remotion/renderer`, `@remotion/media-utils`, `react`, `react-dom`, `zod`, `typescript`, `tsx`, `vitest`, `eslint`, `@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`, `@types/react`, `@types/node`).
   - `tsconfig.json` (`strict: true`, `noUncheckedIndexedAccess: true`, `jsx: "react-jsx"`, `noEmit: true`).
   - `eslint.config.mjs` (flat config enforcing TypeScript strict lint + React Hooks rules).
   - `vitest.config.ts` and `remotion.config.ts`.
   - `.env.example` documenting optional future TTS environment variables (zero secrets).
   - `scripts/verify-hygiene.ts` enforcing zero em dashes (`\u2014`) across docs/code and verifying `.env` is not tracked in Git.
   - `npm run verify` script wiring all active Phase 1 verification stages (`typecheck`, `lint`, `test`, `verify:hygiene`).
2. **Canonical Zod Contracts (`SCHEMA-001`):**
   - `src/schema/brand.schema.ts`: `BrandPackSchema` and inferred `BrandPack` type.
   - `src/schema/caption.schema.ts`: `CaptionWordSchema`, `CaptionCueSchema`, `CaptionsBlockSchema` with monotonicity and length guards.
   - `src/schema/episode.schema.ts`: `ProvenanceSchema`, `HookSchema`, `MediaSlotSchema`, discriminated-union `SceneBeatSchema` (covering `explainer-hook`, `vs-comparison`, `spec-breakdown`), `AudioPlanSchema`, `AffiliateOfferSchema`, `EpisodeSchema`, plus cross-field refinements (`ttsProvider` required when `voiceoverSource !== 'human'`, scene-kind compatibility with `archetype`, total duration `10..90s`, zero em dashes across all text fields).
   - `src/schema/index.ts` clean barrel export.
3. **Compliance, Contrast & Path Safety Validators (`SCHEMA-002`):**
   - `src/schema/contrast.ts`: WCAG 2.1 luminance and contrast ratio calculation (`getContrastRatio`, `validateBrandContrast`) enforcing `>= 4.5:1` for `inkPrimary` on `canvas`/`surface` and `inkSecondary` on `canvas`.
   - `src/schema/hygiene.ts`: Recursive deep scanner (`findEmDashes`) reporting exact JSON field paths for any `\u2014` character.
   - `src/schema/assets.ts`: Safe path resolution and file-existence validator (`validateEpisodeAssets`) blocking `..` traversal outside allowed episode and `public/` roots.
4. **Pure Compliance Manifest Generator (`SCHEMA-003`):**
   - `src/compliance/manifest.ts`: Pure `buildPublishManifest()` + `PublishManifestSchema` computing `shopeeAiToggleRequired`, `tiktokSyntheticMediaNote`, `affiliateDisclosureIncluded`, `watermarkCheck: 'clean-local-render'`, and unverified-claim warnings.
5. **Automated Test Suite (`tests/`):**
   - `tests/brand.schema.test.ts`
   - `tests/episode.schema.test.ts`
   - `tests/assets.test.ts`
   - `tests/manifest.test.ts`

### Out of Scope (Explicitly Deferred to Phase 2 & Phase 3)
- Reference Brand Pack implementations (`editorial-paper`, `studio-slate`) and `BrandContext` (Phase 2: `BRAND-001..003`).
- Remotion Studio `Root.tsx`, `CameraStage`, `SafeZoneOverlay`, and motion components (Phase 2: `MOTION-001..004`).
- Narrative archetypes JSX, `AudioMixer`, TTS adapters, and render CLI (`new:episode`, `render`, `verify:stills`) (Phase 3: `ARCH-*`, `AUDIO-*`, `CLI-*`, `QA-002`).
- Any Tier C dependencies (cloud SDKs, databases, web servers, social automation).

## 5. Allowed & Protected Paths

- **Allowed Paths (Create/Modify):**
  - `package.json`, `package-lock.json`, `tsconfig.json`, `eslint.config.mjs`, `vitest.config.ts`, `remotion.config.ts`, `.env.example`
  - `src/schema/**`
  - `src/compliance/**`
  - `scripts/verify-hygiene.ts`
  - `tests/**`
  - `docs/10-planning/tasks/BUNDLE-001.md`, `docs/10-planning/tasks/README.md`, `docs/10-planning/BACKLOG.md`, `PROJECT_STATE.md`, `SESSION_HANDOFF.md`
- **Protected Paths (Do Not Modify Without New Human Approval):**
  - `AGENTS.md`, `DESIGN.md`, `docs/00-product/**`, `docs/01-requirements/**`, `docs/02-domain/**`, `docs/08-decisions/**`, `docs/09-ai/**`, `.agents/**`

## 6. Dependencies, Assumptions & Trade-offs

- **Dependencies:** All packages are Tier A approved per `AI_CONSTITUTION.md` Section 7 and `ADR-0001`/`ADR-0005`. No Tier B or Tier C packages are introduced.
- **Assumption (React & Remotion Compatibility):** Install Remotion 4.x with its officially matched React 19 (or React 18 if peer-constrained by the resolved Remotion 4.x release) so `npm install` resolves cleanly with zero peer dependency conflicts or `--force` flags.
- **Trade-off (Progressive `npm run verify`):** In Phase 1, `npm run verify` runs the 4 active foundation stages (`typecheck`, `lint`, `test`, `verify:hygiene`). `validate:all` and `verify:stills` will be wired into `npm run verify` in Phase 2/3 when Brand Packs, compositions, and sample episodes exist, avoiding fake no-op stubs.
- **Risk & Mitigation:** Path traversal via malformed `episode.json` media paths (`../../.env`). Mitigated by resolving absolute normalized paths via `path.resolve` + `path.relative` boundary checks in `src/schema/assets.ts` and covering escape attempts in `tests/assets.test.ts`.

## 7. Acceptance Criteria

- [x] `package.json`, `tsconfig.json`, `eslint.config.mjs`, `vitest.config.ts`, `remotion.config.ts`, and `.env.example` exist and install cleanly via `npm install` with zero peer conflicts.
- [x] `src/schema/brand.schema.ts`, `caption.schema.ts`, `episode.schema.ts`, `contrast.ts`, `hygiene.ts`, and `assets.ts` compile cleanly under TypeScript `strict: true` and `noUncheckedIndexedAccess: true`.
- [x] `BrandPackSchema` + `validateBrandContrast` enforces WCAG AA `>= 4.5:1` contrast and rejects failing palettes.
- [x] `EpisodeSchema` validates all 3 MVP archetype structures, rejects mismatched scene kinds, rejects missing `ttsProvider` when `voiceoverSource !== 'human'`, rejects overlapping/invalid caption timestamps, rejects hook headlines > 65 chars, and rejects any em dash (`\u2014`) recursively.
- [x] `validateEpisodeAssets` verifies file existence for episode assets and `public/` references while blocking path-traversal escape attempts (`..`).
- [x] `src/compliance/manifest.ts` accurately computes `shopeeAiToggleRequired` across all `voiceoverSource` and `visualSource` combinations and flags unverified product claims.
- [x] `scripts/verify-hygiene.ts` verifies zero em dashes across repository docs/source and confirms `.env` is untracked.
- [x] All unit tests in `tests/` pass via `npm run test`.
- [x] One uninterrupted run of `npm run verify` and `git diff --check` passes with exit code `0`.
- [x] State reconciliation completed (`BACKLOG.md`, `PROJECT_STATE.md`, `SESSION_HANDOFF.md`, `tasks/README.md`) and clean signed commit(s) created locally without pushing.

## 8. Verification Commands

```bash
npm run verify
# Executes sequentially:
# 1. npm run typecheck       (tsc --noEmit)
# 2. npm run lint            (eslint .)
# 3. npm run test            (vitest run)
# 4. npm run verify:hygiene  (tsx scripts/verify-hygiene.ts)

git diff --check
```

## 9. Rollback Considerations

Because Phase 1 creates the initial greenfield code foundation without mutating existing Phase 0 governance docs, rollback is cleanly achieved via `git revert` of the bundle commits with zero impact on documentation history.
