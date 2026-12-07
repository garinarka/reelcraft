# ADR-0001: Remotion Programmatic Video Engine

**Status:** ACCEPTED
**Authority Level:** 4
**Decision Type:** Architecture Decision Record
**Baseline:** Phase 0

---

## 1. Context

Reelcraft requires a code-driven video rendering engine capable of producing crisp `1080x1920` (9:16) vertical short-form videos with synchronized multi-track audio, word-level dynamic captions, real B-roll/image compositing, and deterministic MP4 exports suitable for commercial affiliate marketing.

## 2. Decision Drivers

- Commercial licensing clarity for a solo creator or small team (`<= 3` people) (`NFR-002`);
- Full React + TypeScript ecosystem for modular UI/motion primitives and strict type safety (`NFR-004`);
- First-class audio/video compositing, frame-exact `spring()` physics, and dynamic duration calculation (`FR-001`, `FR-002`, `FR-016`);
- Interactive local visual preview (`Remotion Studio`) with safe-zone guides (`FR-011`);
- Clean watermark-free local H.264/AAC MP4 export (`FR-003`, `NFR-001`).

## 3. Considered Options

### Option A: Remotion (React + TypeScript)
- **Advantages:** Native TypeScript/React component model, deterministic frame rendering, interactive Studio preview, built-in audio/video primitives and bundled FFmpeg, Free Commercial License for individuals and teams up to 3 people with unlimited revenue.
- **Disadvantages:** Requires paid Company License if organization grows to 4+ people; Chromium headless rendering uses moderate local CPU/RAM.

### Option B: Standalone HTML/CSS/GSAP + Headless Puppeteer Screen Capture
- **Advantages:** Zero framework licensing boundary, directly matches raw browser motion prototypes.
- **Disadvantages:** Fragile frame-rate timing and audio sync (requires complex manual FFmpeg stitching for VO + ducked BGM + SFX), no native timeline scrubbing studio, brittle multi-track media compositing.

### Option C: Python MoviePy / Manim
- **Advantages:** Strong for mathematical animations (Manim).
- **Disadvantages:** Poor typography/CSS layout ergonomics for mobile UI mockups, product cards, and dynamic word-highlight captions; slower iteration without a visual browser preview studio.

## 4. Decision

Adopt **Remotion (React + TypeScript)** as the canonical programmatic video rendering engine for Reelcraft.

## 5. Rationale

Remotion delivers the strongest balance of typographic layout precision (HTML/CSS/SVG), deterministic frame-exact audio/video compositing, interactive preview ergonomics (`Remotion Studio`), and zero licensing cost for solo creators and teams up to 3 people.

## 6. Consequences

### Positive
- Reusable React components cleanly separate motion primitives, Brand Packs, and narrative archetypes.
- Audio mixing, B-roll video embedding, and dynamic captions work natively in one unified timeline.
- Clean local `.mp4` exports require zero manual post-editing in CapCut or Premiere.

### Negative / Trade-offs
- Team headcount growth to 4 or more people requires evaluating and purchasing a Remotion Company License (`https://www.remotion.dev/license`).

## 7. Constraints and Guardrails

- All compositions MUST remain deterministic functions of frame, config, and props (zero unseeded `Math.random()`).
- Do not introduce rival rendering engines (e.g., Puppeteer capture pipelines or Manim) alongside Remotion without a new ADR.
- Keep Remotion usage strictly within the Free License eligibility boundary (solo / `<= 3` team members) unless explicitly upgraded by human decision.

## 8. Verification

- `package.json` declares Remotion packages as Tier A dependencies.
- `npm run typecheck`, `npm run test`, and `npm run verify:stills` prove clean bundling and deterministic still-frame rendering.
