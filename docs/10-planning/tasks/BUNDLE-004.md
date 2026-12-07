---
task_id: BUNDLE-004
status: DONE
priority: P0
phase: Phase 3.5 - Visual Engine Overhaul & Multi-Style Presets
included_backlog_ids:
  - STYLE-001
  - STYLE-002
  - STYLE-003
  - STYLE-004
---

# Task BUNDLE-004

## 1. Objective

Resolve the MVP `v0.1.0` layout overflow and proportion defects discovered during visual review, elevate Reelcraft's visual craft to production-ready social media quality inspired by the user's three reference videos (`@dmvtkn`, `@sazporto`, `Highflow_agency`), and introduce **Orthogonal Visual Style Presets (`visualStyle`)** so any Brand Pack can switch visual styles per episode while Creator Mode (`/create-episode`) interactively recommends and asks the user which style to use.

## 2. Authoritative References

- **Requirements:** `FR-004`, `FR-010`, `FR-011`, `FR-012`, `FR-013`, `FR-017`, `FR-020`, `FR-023`, `NFR-003`, `NFR-006`, `NFR-007`
- **Domain & Compliance Rules:** `COMP-001`, `COMP-002`, `COMP-005`, `COMP-006`, `COMP-007`, `FUN-002`, `FUN-004`
- **ADRs:** `ADR-0002`, `ADR-0003`, `ADR-0005`, plus new `ADR-0007` (*Orthogonal Visual Style Presets*)
- **Specs:** `DESIGN.md`, `docs/04-content-schema/EPISODE_CONTRACT.md`, `docs/05-motion-system/BANGMOTION_REMOTION_SPEC.md`, `.agents/workflows/create-episode.md`

## 3. Selected Skills

- `antislop` + `antislop-ui` + `antislop-copywriting` + `antislop-code` (`~/.gemini/config/skills/`): Zero em dashes, balanced visual hierarchy, deliberate borders/shadows per style preset (never generic neon blur/glassmorphism), crisp mobile typography, and domain-only code comments.

## 4. Scope & Exclusions

### In Scope
1. **Architecture Decision & Spec Updates (`STYLE-001`):**
   - Author `docs/08-decisions/ADR-0007-orthogonal-visual-style-presets.md` separating `brandId` (channel identity) from `visualStyle` (`neo-window`, `clean-showcase`, `punchy-kinetic`).
   - Update `DESIGN.md`, `docs/04-content-schema/EPISODE_CONTRACT.md`, `docs/05-motion-system/BANGMOTION_REMOTION_SPEC.md`, and `docs/10-planning/BACKLOG.md` (`STYLE-001`..`STYLE-004`).
   - Update `.agents/workflows/create-episode.md` with a mandatory **Interactive Style Recommendation Step**: before generating `episode.json`, the AI analyzes the user's raw brain-dump ("unek-unek") and asks the user to choose `visualStyle` (with an explicit `(Recommended)` pick + 1-sentence rationale), `brandId`, and VO mode.
2. **Visual Style Schema & Registry (`STYLE-001`):**
   - `src/schema/style.schema.ts`: `VisualStyleIdSchema` (`'neo-window' | 'clean-showcase' | 'punchy-kinetic'`) and typed `VisualStylePreset` contract.
   - `src/styles/index.ts`: Canonical presets for all 3 styles with descriptions and best-fit niche/content guidance.
   - Extend `src/schema/episode.schema.ts` with `visualStyle: VisualStyleIdSchema.default('neo-window')` (100% backward-compatible with existing episodes).
3. **Zero-Overflow Containment & Balanced Proportions (`STYLE-002`):**
   - Refine `src/motion/safe-zone.ts`:
     - Add `STAGE_INSET = 24` and `STAGE_INNER` (`left: 88`, `right: 896`, `width: 808`) so camera motion inside the stage NEVER pushes a single pixel over the dashed `SAFE_ZONE` boundaries (`x: 64..920`, `y: 240..1440`).
     - Define balanced top-chrome coordinates (`TOP_CHROME_BAND`) inside `SAFE_ZONE` so layouts feel centered and intentional rather than awkwardly shifted left.
   - Refactor `src/motion/CameraStage.tsx`:
     - Add `hudOverlay?: React.ReactNode` rendered OUTSIDE the camera transform (`scale` capped at `1.00..1.02`, `pan` capped at `±8px` within an inset clipped viewport).
     - Mount `DynamicCaptions`, `TopWindowBar` (when `neo-window`), `CreatorWatermark`, and `SafeZoneOverlay` strictly inside the static HUD layer so zero HUD elements ever drift or overflow.
4. **Pro-Grade Multi-Style Motion Components (`STYLE-003`):**
   - `src/components/TopWindowBar.tsx`: Persistent macOS-style browser/folder bar (`● ● ● | < > | Topik | @handle`) for `neo-window` style, integrating the first-party creator handle cleanly at the top without colliding with `CreatorWatermark` (`scene-shift` adapts cleanly to avoid double handles on the same corner).
   - `src/components/TactileCard.tsx`: Style-aware card container:
     - `neo-window`: Crisp `2.5px` ink border + `6px 6px 0` hard offset shadow (`@dmvtkn` feel).
     - `clean-showcase`: Refined centered frame with soft subtle shadow and clean hairline border (`@sazporto` feel).
     - `punchy-kinetic`: High-contrast bold accent-striped container (`Highflow` energy).
   - `src/components/StepIndicator.tsx`: Style-aware scene progress tracker (numbered stepper pills `✓ 1 -> 2 -> 3` in `neo-window`; `1/3 • • •` dots in `clean-showcase`; bouncing numbered badge `01` in `punchy-kinetic`).
   - `src/components/DiagonalWipe.tsx`: Fast 2-tone diagonal slash wipe transition (`10` frames) triggered cleanly on scene entries in `neo-window`, with subtle snap/slide transitions in `clean-showcase` and `punchy-kinetic`.
   - Upgrade `src/components/DynamicCaptions.tsx`:
     - Enforce `boxSizing: 'border-box'` and `maxWidth: SAFE_ZONE.width - 32` inside static `hudOverlay` (zero overflow guaranteed).
     - Style-aware rendering: crisp tactile pill (`neo-window`), compact floating pill with soft shadow & accent word color (`clean-showcase`), and bold high-impact 1-3 word pop pill (`punchy-kinetic`).
   - Upgrade `src/components/CtaEndCard.tsx`:
     - `neo-window`: Interactive 3-step checklist card (`@handle [✓ following]`, action prompt, `[Link di Bio / Keranjang Kuning]`).
     - `clean-showcase`: Interactive comment-reply mockup card (`@kamu -> @handle`) + clean CTA.
     - `punchy-kinetic`: Bold tilted stamp badge + punchy centered CTA block.
   - Upgrade `ExplainerHook`, `VsComparison`, `SpecBreakdown`, and `ReelcraftEpisode`:
     - Replace bare floating text scenes with tactile framed compositions, animated flow connectors (`01 -> 02 -> 03`), clean stat meter cards, balanced vertical rhythm, and style-aware transitions.
5. **CLI `--style` Support, 3 Sample Episodes & Full Visual Verification (`STYLE-004`):**
   - Update `scripts/new-episode.ts` to support `--style=<neo-window|clean-showcase|punchy-kinetic>`.
   - Update `content/samples/2026-12-dana-darurat-dasar/episode.json` (`editorial-paper` + `explainer-hook` + `visualStyle: "neo-window"`).
   - Update `content/samples/2026-12-tws-200k-compare/episode.json` (`studio-slate` + `vs-comparison` + `visualStyle: "clean-showcase"`).
   - Add 3rd sample `content/samples/2026-12-stand-laptop-review/episode.json` (`studio-slate` + `spec-breakdown` + `visualStyle: "punchy-kinetic"`) so all 3 archetypes and all 3 visual styles are covered end-to-end by `npm run verify`.
   - Upgrade `scripts/verify-stills.ts` to render stills across all 3 samples (including `hook`, `scene1`, `scene2`, `cta`) and inspect the rendered PNGs directly with `SafeZoneOverlay` verification.
   - Add `tests/styles.test.ts` validating all 3 `VisualStylePreset` definitions, `EpisodeSchema` `visualStyle` default & parsing, and strict `STAGE_INNER` safe containment bounds.

### Out of Scope
- Custom full-body cartoon character rigging or 3D clay/Minecraft generative clips (those remain optional external `HybridMediaLayer` assets supplied by the user when desired).
- Upgrading Zod v3 -> v4 (deferred unless required; Remotion renders cleanly on current pinned dependencies).

## 5. Allowed & Protected Paths

- **Allowed Paths (Create/Modify):**
  - Docs & ADR: `DESIGN.md`, `docs/04-content-schema/EPISODE_CONTRACT.md`, `docs/05-motion-system/BANGMOTION_REMOTION_SPEC.md`, `docs/08-decisions/ADR-0007-orthogonal-visual-style-presets.md`, `docs/10-planning/BACKLOG.md`, `docs/10-planning/tasks/BUNDLE-004.md`, `docs/10-planning/tasks/README.md`, `PROJECT_STATE.md`, `SESSION_HANDOFF.md`
  - Agent Workflow: `.agents/workflows/create-episode.md`
  - Code: `src/schema/style.schema.ts`, `src/schema/episode.schema.ts`, `src/schema/index.ts`, `src/styles/**`, `src/motion/**`, `src/components/**`, `src/archetypes/**`, `scripts/new-episode.ts`, `scripts/verify-stills.ts`, `content/samples/**`, `tests/**`
- **Protected Paths:**
  - `AGENTS.md`, `docs/00-product/**`, `docs/02-domain/**`, `docs/09-ai/**`, `src/compliance/manifest.ts`

## 6. Dependencies, Assumptions & Trade-offs

- **Dependencies:** Zero new npm packages required.
- **Safe Zone Containment Guarantee:** Every scene container uses `boxSizing: 'border-box'` inside `STAGE_INNER` (`width: 808`, centered horizontally inside `SAFE_ZONE`), and `CameraStage` caps scale to `1.02` and pan to `±8px` with `overflow: hidden` inside the stage, mathematically guaranteeing zero pixels cross `SAFE_ZONE` boundaries (`x: 64..920`, `y: 240..1440`).
- **Watermark De-Duplication:** In `neo-window` mode, `TopWindowBar` already embeds the creator handle at the top-right bar; `CreatorWatermark` therefore uses the lower negative-space rail in `scene-shift` when `TopWindowBar` is active so the handle never appears twice stacked on top of itself.

## 7. Acceptance Criteria

- [x] `ADR-0007` and spec updates (`DESIGN.md`, `EPISODE_CONTRACT.md`, `BANGMOTION_REMOTION_SPEC.md`, `BACKLOG.md`, `.agents/workflows/create-episode.md`) are written cleanly with zero em dashes.
- [x] `VisualStyleIdSchema` and `src/styles/index.ts` define all 3 presets (`neo-window`, `clean-showcase`, `punchy-kinetic`) and `EpisodeSchema` supports `visualStyle` with backward-compatible default `'neo-window'`.
- [x] `CameraStage` separates camera-transformed stage from static `hudOverlay` (`DynamicCaptions`, `TopWindowBar`, `CreatorWatermark`, `SafeZoneOverlay`); zero text, bars, or caption boxes overflow `SAFE_ZONE` on any inspected still frame with `showSafeZone: true`.
- [x] New visual components (`TopWindowBar`, `TactileCard`, `StepIndicator`, `DiagonalWipe`) and upgraded `DynamicCaptions` + `CtaEndCard` visibly differentiate all 3 styles across all 3 archetypes.
- [x] All 3 sample episodes (`dana-darurat` -> `neo-window`, `tws-200k` -> `clean-showcase`, `stand-laptop` -> `punchy-kinetic`) validate cleanly, render PNG stills via `npm run verify:stills`, and pass visual inspection.
- [x] End-to-end MP4 smoke render on the upgraded `2026-12-dana-darurat-dasar` (`neo-window`) succeeds cleanly.
- [x] Full 6-stage `npm run verify` and `git diff --check` exit `0` uninterrupted.
- [x] State reconciliation completed (`BUNDLE-004.md` -> `DONE`, `BACKLOG.md`, `tasks/README.md`, `PROJECT_STATE.md`, `SESSION_HANDOFF.md`) and clean modular signed commits created locally without pushing.

## 8. Verification Commands

```bash
npm run verify
npm run render -- 2026-12-dana-darurat-dasar
git diff --check
```

## 9. Rollback Considerations

All new style primitives live in additive modules (`src/styles/`, `TopWindowBar`, `TactileCard`, `StepIndicator`, `DiagonalWipe`), and `episode.visualStyle` has a backward-compatible default so existing episodes remain valid.
