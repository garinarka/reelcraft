# ADR-0007: Orthogonal Visual Style Presets

**Status:** ACCEPTED
**Authority Level:** 4
**Decision Type:** Architecture Decision Record
**Baseline:** Phase 3.5 (`BUNDLE-004`)

---

## 1. Context

In MVP `v0.1.0`, every episode rendered through one uniform minimalist text layout regardless of topic or creative tone. Field review against high-performing Indonesian social media references (`@dmvtkn`, `@sazporto`, `Highflow_agency`) showed that creators need the freedom to vary visual presentation style from episode to episode (e.g., a tactile browser-window tutorial today, a centered clean product showcase tomorrow, and a high-energy punchy kinetic hook the next day) without forking Brand Packs or duplicating engine code.

## 2. Decision Drivers

- Prevent feed monotony and algorithmic repetition flags (`COMP-002`);
- Keep Brand Pack ownership clean (`ADR-0003`: colors, typography, handle, watermark) while letting visual chrome, card framing, captions, transitions, and CTA design vary per episode;
- Enable Creator Mode (`/create-episode`) to recommend the optimal visual style interactively based on each day's topic idea;
- Preserve strict backward compatibility with existing `episode.json` files.

## 3. Considered Options

### Option A: Orthogonal `visualStyle` Preset Field on `Episode`
Introduce a typed `VisualStyleId` (`'neo-window' | 'clean-showcase' | 'punchy-kinetic'`) on `EpisodeSchema` (defaulting to `'neo-window'`) resolved via `src/styles/index.ts`, completely independent from `brandId` and `archetype`.
- **Advantages:** Any Brand Pack can render in any Visual Style across any Archetype; adding a future style requires one preset entry and component style branch without breaking existing episodes or Brand Packs.
- **Disadvantages:** Core UI components (`TactileCard`, `StepIndicator`, `DynamicCaptions`, `CtaEndCard`, `CameraStage`) must read the active `VisualStyleId`.

### Option B: Hardcode One Visual Style Per Brand Pack
- **Advantages:** Fewer component branches.
- **Disadvantages:** Locks each channel account into a single repetitive visual template, forcing Brand Pack duplication just to vary episode look.

## 4. Decision

Adopt **Option A**: an orthogonal **`visualStyle` preset system** (`neo-window`, `clean-showcase`, `punchy-kinetic`) declared per episode in `episode.json` and interactively recommended by Creator Mode (`/create-episode`).

## 5. Rationale

Decoupling Brand Identity (`brandId`), Narrative Structure (`archetype`), and Visual Presentation (`visualStyle`) gives solo creators maximum creative variety across daily posts while preserving strict type safety, WCAG AA contrast, and Universal 9:16 Safe Zone containment.

## 6. Consequences

### Positive
- One channel account can alternate between tactile motion-UI tutorials, clean centered showcases, and snappy kinetic tips seamlessly.
- Creator Mode can present structured style recommendations tailored to each user brain-dump.

### Negative / Trade-offs
- Visual QA (`verify:stills`) must cover all three style presets across reference samples.

## 7. Constraints and Guardrails

- All Visual Style Presets MUST consume colors and fonts exclusively from `BrandPack` (`useBrand()`), never hardcoding competing brand palettes.
- All Visual Style Presets MUST obey Universal 9:16 Safe Zone containment (`STAGE_INNER` + static `hudOverlay`).

## 8. Verification

- `tests/styles.test.ts` validates all 3 presets and `EpisodeSchema` backward-compatible defaults.
- `npm run verify:stills` renders real PNG stills for all 3 styles across 3 committed Indonesian reference sample episodes.
