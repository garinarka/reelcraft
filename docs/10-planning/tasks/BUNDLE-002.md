---
task_id: BUNDLE-002
status: DONE
priority: P0
phase: Phase 2 - Brand Packs & BangMotion Core Primitives
included_backlog_ids:
  - BRAND-001
  - BRAND-002
  - BRAND-003
  - MOTION-001
  - MOTION-002
  - MOTION-003
  - MOTION-004
---

# Task BUNDLE-002

## 1. Objective

Implement the complete Multi-Niche Brand Pack system (`BRAND-001`..`BRAND-003`) and the deterministic BangMotion x Remotion visual & motion primitive library (`MOTION-001`..`MOTION-004`), including the human-approved **First-Party Creator Ownership Watermark (`CreatorWatermark`)** supporting `scene-shift` (anti-repost default) and `corner-safe` modes inside the Universal 9:16 Safe Zone.

This bundle also records the human-approved Phase 0 spec amendment clarifying `COMP-005` (rival platform watermark ban vs subtle first-party creator handle mark), adding `FR-023` (`CreatorWatermark`), and scheduling Creator Mode (`/create-episode`, `OPS-001`) into Phase 3 (`BUNDLE-003`).

## 2. Authoritative References

- **Requirements:** `FR-004`, `FR-005`, `FR-006`, `FR-010`, `FR-011`, `FR-012`, `FR-014`, `FR-020`, `FR-023` (added in this bundle), `NFR-003`, `NFR-004`, `NFR-006`
- **Domain & Compliance Rules:** `DOM-BrandPack`, `COMP-001`, `COMP-002`, `COMP-004`, `COMP-005` (amended), `COMP-006`, `FUN-002`, `FUN-003`, `FUN-004`
- **Accepted ADRs:** `ADR-0001` (Remotion), `ADR-0002` (BangMotion Primitives), `ADR-0003` (Multi-Niche Brand Packs), `ADR-0005` (Zod Contracts)
- **Specs:** `DESIGN.md`, `docs/03-architecture/ENGINE_ARCHITECTURE.md`, `docs/05-motion-system/BANGMOTION_REMOTION_SPEC.md`, `docs/06-quality/RENDER_AND_QA_BASELINE.md`

## 3. Selected Skills

- `antislop` + `antislop-ui` + `antislop-code` (`~/.gemini/config/skills/`): Enforce purposeful visual hierarchy, zero neon blur/glassmorphism defaults, deliberate radii and elevation, high contrast, zero em dashes, and clean domain-only code comments.

## 4. Scope & Exclusions

### In Scope
1. **Human-Approved Spec Amendment (Level 0 Confirmed):**
   - Add `FR-023` (First-Party Creator Ownership Watermark) to `docs/01-requirements/REQUIREMENT_BASELINE.md` and `docs/01-requirements/TRACEABILITY_MATRIX.md`.
   - Clarify `COMP-005` in `docs/02-domain/PLATFORM_COMPLIANCE_RULES.md`: third-party/platform watermarks remain strictly forbidden, while clean first-party creator handle marks without rival platform icons are explicitly supported.
   - Document `CreatorWatermark` negative-space anchor rules (`corner-safe`, `scene-shift` default, `off`) in `DESIGN.md` and `docs/05-motion-system/BANGMOTION_REMOTION_SPEC.md`.
   - Add `OPS-001` (Creator Mode workflow `.agents/workflows/create-episode.md`) to Phase 3 in `docs/10-planning/ROADMAP.md` and `docs/10-planning/BACKLOG.md`.
2. **Brand Pack System (`BRAND-001`, `BRAND-002`, `BRAND-003`):**
   - Extend `src/schema/brand.schema.ts` with `BrandWatermarkSchema` (`mode: 'scene-shift' | 'corner-safe' | 'off'`, default `'scene-shift'`; `opacity: 0.15..0.65`, default `0.38`; optional `label` override falling back to `channelHandle` / `displayName`).
   - Implement `src/brands/editorial-paper.ts` (warm archival paper canvas `#F7F4EE`, charcoal ink `#18181B`, forest accent `#14532D`, warm amber secondary `#B45309`, `editorial` springs, `paper-grain` atmosphere).
   - Implement `src/brands/studio-slate.ts` (matte graphite canvas `#111317`, crisp off-white ink `#F4F4F5`, cobalt `#2563EB` vs coral `#EA580C`, `snappy` springs, `subtle-grid` subtle architectural hairlines).
   - Implement `src/brands/index.ts` (typed registry `BRAND_PACKS`, `getBrandPack(id)`, `listBrandPackIds()`, `validateAllBrandPacks()`) and `src/brands/BrandContext.tsx` (`BrandProvider`, `useBrand()`).
   - Add `scripts/validate-brands.ts` (`npm run validate:brands`) and integrate it directly into `npm run verify`.
3. **Universal Safe Zone & Creator Ownership Watermark (`MOTION-001`):**
   - `src/motion/safe-zone.ts`: Canonical `1080x1920` Universal Safe Zone constants (`SAFE_ZONE`, `CANVAS`, stage sub-bands: Header, Main Stage, Caption Band, Disclosure Band) + deterministic `getWatermarkAnchor(mode, sceneIndex)` returning non-overlapping negative-space positions strictly inside `SAFE_ZONE`.
   - `src/components/SafeZoneOverlay.tsx`: Preview-only crimson HUD guide (`visible: boolean`, returns `null` when `false`) marking TikTok/Reels/Shorts/Shopee unsafe zones.
   - `src/components/CreatorWatermark.tsx`: Clean first-party handle mark (text-only, zero platform icons) rendered inside Safe Zone with subtle spring fade/reposition between scenes in `scene-shift` mode or fixed subtle anchor in `corner-safe` mode.
4. **BangMotion Core Primitives (`MOTION-002`):**
   - `src/motion/springs.ts`: Deterministic `SPRING_PROFILES` (`editorial`, `snappy`, `kinetic`), `enterSpring()`, `exitProgress()`, and `staggerFrame()` (3-layer beat rhythm helper).
   - `src/motion/seeded-random.ts`: Deterministic PRNG wrapper around Remotion's `random(seed)` ensuring zero `Math.random()`.
   - `src/motion/CameraStage.tsx`: Persistent continuous-world stage driving `push-in`, `pan-left`, `pan-right`, `pull-back`, and `steady-drift` via Remotion `interpolate()`/`spring()`, rendering Brand Pack atmosphere cleanly, subtle episode progress indicator, and mounting `CreatorWatermark` + optional `SafeZoneOverlay`.
5. **Kinetic Typography, Data & CTA Primitives (`MOTION-003`):**
   - `src/components/KineticHeadline.tsx`: Masked staggered word/line reveal with accent `highlightWord` wipe using Brand Pack typography tokens.
   - `src/components/AnimatedBarCompare.tsx`: Dual-bar animated comparison (`accentPrimary` vs `accentSecondary`) with `tabular-nums` values and spring-driven bar fill + winner marker.
   - `src/components/VerdictBadge.tsx`: Editorial verdict/tag badge with calibrated radius and crisp contrast.
   - `src/components/CtaEndCard.tsx`: Safe-zone-compliant closing beat displaying single CTA headline, optional subtext, and affiliate disclosure tag (`FUN-002`, `FUN-004`).
6. **Hybrid Real Media Primitives (`MOTION-004`):**
   - `src/components/ProductFrame.tsx`: Clean aspect-preserving product image frame (`objectFit: 'contain'`, zero warping or deceptive color filters, optional subtle label).
   - `src/components/HybridMediaLayer.tsx`: Supports authentic local product images (`<Img>`) and muted B-roll or screen-recording clips (`<OffthreadVideo muted={media.muted}>`) in either full-bleed backdrop with contrast scrim or safe-zone inset frame (`COMP-001`, `COMP-004`).
7. **Automated Tests (`tests/`):**
   - `tests/brands.test.ts`: Validates all registered Brand Packs (`editorial-paper`, `studio-slate`), WCAG AA contrast ratios, zero em dashes, and `getBrandPack` lookup behavior.
   - `tests/motion.test.ts`: Validates `SPRING_PROFILES`, deterministic `seededRandom`, `staggerFrame`, and `SAFE_ZONE` coordinate invariants (no sub-band escapes `x: 64..920`, `y: 240..1440`).
   - `tests/watermark.test.ts`: Validates `getWatermarkAnchor` for `corner-safe`, `scene-shift` (rotates across distinct safe negative-space slots without overlapping Main Stage or Caption Band), and `off` mode.

### Out of Scope (Deferred to Phase 3 `BUNDLE-003`)
- Audio mixer (`AudioMixer`), base SFX library, `DynamicCaptions`, and pluggable `TtsAdapter` (`AUDIO-001`..`AUDIO-003`).
- Full narrative archetypes (`ExplainerHook`, `VsComparison`, `SpecBreakdown`) and Remotion `Root.tsx` `calculateMetadata` dispatcher (`ARCH-001`..`ARCH-003`).
- Episode scaffolding & render CLI (`new:episode`, `validate:episode`, `render`, `verify:stills`) and sample episodes (`CLI-001`, `CLI-002`, `QA-001`, `QA-002`).
- Creator Mode workflow file `.agents/workflows/create-episode.md` (`OPS-001` scheduled for Phase 3 once render CLI exists).

## 5. Allowed & Protected Paths

- **Allowed Paths (Create/Modify):**
  - Spec amendments (human-approved): `DESIGN.md`, `docs/01-requirements/REQUIREMENT_BASELINE.md`, `docs/01-requirements/TRACEABILITY_MATRIX.md`, `docs/02-domain/PLATFORM_COMPLIANCE_RULES.md`, `docs/05-motion-system/BANGMOTION_REMOTION_SPEC.md`, `docs/10-planning/ROADMAP.md`, `docs/10-planning/BACKLOG.md`
  - Code & scripts: `package.json`, `src/schema/brand.schema.ts`, `src/brands/**`, `src/motion/**`, `src/components/**`, `scripts/validate-brands.ts`, `tests/**`
  - State reconciliation: `docs/10-planning/tasks/BUNDLE-002.md`, `docs/10-planning/tasks/README.md`, `PROJECT_STATE.md`, `SESSION_HANDOFF.md`
- **Protected Paths:**
  - `AGENTS.md`, `docs/00-product/**`, `docs/08-decisions/**`, `docs/09-ai/**`, `.agents/**`, `src/compliance/manifest.ts`

## 6. Dependencies, Assumptions & Trade-offs

- **Dependencies:** Zero new npm packages required! Everything uses already-installed Tier A dependencies (`remotion`, `react`, `zod`, `vitest`, `tsx`). Font loading uses system-safe fallback stacks paired with named Brand Pack families (`Fraunces`, `Plus Jakarta Sans`, `Space Grotesk`, `Inter`, `JetBrains Mono`); optional `@remotion/google-fonts` bundling will be evaluated in Phase 3 when full MP4 rendering is wired.
- **Anti-Slop Guarantee:** No CSS `@keyframes` or CSS `transition` properties anywhere inside `src/motion/` or `src/components/`; all motion runs deterministically off `useCurrentFrame()`, `spring()`, and `interpolate()`. No hardcoded brand hex literals inside `src/components/` or `src/motion/` (except universal `SafeZoneOverlay` crimson guide).
- **Watermark Placement Strategy:** `scene-shift` rotates deterministically across 3 negative-space slots strictly inside `SAFE_ZONE` (`top-left` Header edge, `top-right` Header edge, and `above-caption` right margin) based on `sceneIndex`, preventing both content obstruction and trivial static crop/blur theft.

## 7. Acceptance Criteria

- [x] Phase 0 spec amendments (`FR-023`, `COMP-005` clarification, `CreatorWatermark` spec, and Phase 3 `OPS-001` Creator Mode backlog entry) are recorded cleanly with zero em dashes.
- [x] `BrandPackSchema` includes `watermark` configuration (`scene-shift` default, `corner-safe`, `off`) and remains 100% compliant with existing tests.
- [x] `editorial-paper` and `studio-slate` Brand Packs register in `src/brands/index.ts`, pass WCAG AA `>= 4.5:1` contrast checks, and inject cleanly via `BrandContext`.
- [x] `npm run validate:brands` passes and is wired into `npm run verify`.
- [x] `src/motion/safe-zone.ts`, `springs.ts`, `seeded-random.ts`, and `CameraStage.tsx` implement deterministic Remotion motion with zero CSS `@keyframes`, zero `Math.random()`, and zero hardcoded brand hex colors.
- [x] `SafeZoneOverlay` renders only when `visible === true` and accurately marks TikTok/Reels/Shorts/Shopee unsafe zones.
- [x] `CreatorWatermark` renders first-party handle marks strictly inside `SAFE_ZONE`, supports `scene-shift` (default), `corner-safe`, and `off`, and includes zero rival platform logos.
- [x] `KineticHeadline`, `AnimatedBarCompare`, `VerdictBadge`, `CtaEndCard`, `ProductFrame`, and `HybridMediaLayer` compile strictly under TypeScript and consume tokens exclusively from `useBrand()`.
- [x] All unit tests (`tests/brands.test.ts`, `tests/motion.test.ts`, `tests/watermark.test.ts` plus existing Phase 1 tests) pass via `npm run test`.
- [x] One fresh, uninterrupted run of `npm run verify` and `git diff --check` exits `0`.
- [x] State reconciliation completed (`BACKLOG.md`, `tasks/README.md`, `PROJECT_STATE.md`, `SESSION_HANDOFF.md`) and clean modular signed commits created locally without pushing.

## 8. Verification Commands

```bash
npm run verify
# Executes sequentially:
# 1. npm run typecheck       (tsc --noEmit)
# 2. npm run lint            (eslint .)
# 3. npm run validate:brands (tsx scripts/validate-brands.ts)
# 4. npm run test            (vitest run)
# 5. npm run verify:hygiene  (tsx scripts/verify-hygiene.ts)

git diff --check
```

## 9. Rollback Considerations

All Phase 2 additions live in isolated new directories (`src/brands/`, `src/motion/`, `src/components/`) plus additive `watermark` schema config and documented spec amendments. Clean rollback is possible via `git revert` without breaking Phase 1 contracts.
