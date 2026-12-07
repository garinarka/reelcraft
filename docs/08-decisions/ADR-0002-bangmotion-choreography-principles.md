# ADR-0002: BangMotion Choreography Principles Inside Remotion

**Status:** ACCEPTED
**Authority Level:** 4
**Decision Type:** Architecture Decision Record
**Baseline:** Phase 0

---

## 1. Context

Programmatic videos built naively in React often look like flat PowerPoint decks: static text fading in and out inside identical bordered cards. That visual signature causes immediate viewer swipe-aways and triggers TikTok Shop / Shopee still-frame and YouTube inauthentic-content suppression (`COMP-001`, `COMP-002`).

`bangtutorial/bang-motion` popularized a disciplined set of motion-graphics principles for AI agents (continuous world, camera continuity, spring physics, kinetic typography, anti-PPT transitions). Reelcraft needs to encode these exact principles natively into reusable Remotion primitives.

## 2. Decision Drivers

- Compliance with anti-still-frame and originality guidelines (`COMP-001`, `COMP-002`);
- High 3-second hook retention and visual craft (`DESIGN.md`);
- Deterministic execution inside Remotion (React frame-based rendering, no imperative GSAP timeline drift);
- Clear, reusable guardrails for AI coding agents authoring new compositions.

## 3. Considered Options

### Option A: Encode BangMotion Principles Directly as Native Remotion Primitives
Build a dedicated `src/motion/` layer (`CameraStage`, spring presets, staggered 3-layer beats, kinetic typography, masked transitions, safe-zone constants) implementing BangMotion aesthetics strictly through Remotion's deterministic `spring()` and `interpolate()` APIs.
- **Advantages:** 100% deterministic frame scrubbing and MP4 rendering; reusable across all Brand Packs and archetypes; zero GSAP/DOM timing desync.
- **Disadvantages:** Requires disciplined upfront design of the `src/motion/` primitives in Phase 2.

### Option B: Embed Imperative GSAP Timelines Inside Remotion
- **Advantages:** Direct copy-paste of standalone HTML/GSAP snippets.
- **Disadvantages:** Imperative DOM animation libraries frequently desync during Remotion's multi-threaded frame-seeking headless render unless manually wrapped per frame, increasing fragility.

## 4. Decision

Adopt **Option A**: codify BangMotion's cinematic choreography principles natively as deterministic **Remotion primitives** in `src/motion/` and enforce them via `DESIGN.md` and `docs/05-motion-system/BANGMOTION_REMOTION_SPEC.md`.

## 5. Rationale

Native Remotion `spring()` and `interpolate()` primitives guarantee pixel-exact frame determinism during multi-worker CLI renders while delivering the exact continuous camera flow, kinetic typography, and anti-PPT polish that make BangMotion compelling on social media.

## 6. Consequences

### Positive
- Every archetype automatically inherits continuous camera motion, safe-zone protection, and spring physics.
- AI agents have explicit, inspectable motion primitives instead of inventing ad-hoc CSS animations.

### Negative / Trade-offs
- Authors must compose scenes through `CameraStage` and typed motion primitives rather than pasting arbitrary external CSS keyframe snippets.

## 7. Constraints and Guardrails

- CSS `@keyframes` and CSS `transition` animations are forbidden inside Remotion render components (Remotion renders frame-by-frame; CSS time-based animations break determinism).
- Every scene beat must animate via `useCurrentFrame()`, `spring()`, or `interpolate()`.
- Flat fade-to-black slide transitions are forbidden as default archetype transitions.

## 8. Verification

- Code review and ESLint/test checks confirm zero imperative CSS transition animations or unseeded randomness in `src/motion/`, `src/components/`, and `src/archetypes/`.
- Still-frame smoke renders verify active visual progression across frames.
