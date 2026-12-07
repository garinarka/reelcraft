# Reelcraft Engine Architecture

**Status:** APPROVED (Phase 0 Baseline)
**Authority Level:** 5

---

## 1. Architectural Overview

Reelcraft is a **local-first, modular programmatic video engine** built with TypeScript, React, Remotion, and Zod. It strictly decouples three architectural planes so that new niches, visual styles, and daily affiliate episodes scale without touching core rendering code:

```text
+-------------------------------------------------------------------+
|                      1. CONTENT PLANE (content/)                  |
|  content/episodes/<episode-id>/                                   |
|    - episode.json          (Zod-validated narrative & metadata)   |
|    - captions.json         (Optional word/phrase timing cues)     |
|    - assets/vo.wav         (Human VO or generated TTS audio)      |
|    - assets/broll-*.mp4    (Optional real hands-on footage)       |
|    - assets/product-*.png  (Clean product visuals / screenshots)  |
+---------------------------------+---------------------------------+
                                  |
                                  v  Validated via Zod + Asset Check
+-------------------------------------------------------------------+
|                     2. BRAND PLANE (src/brands/)                  |
|  - BrandPack Registry (editorial-paper, studio-slate, ...)        |
|  - Semantic colors, typography, motion dials, atmosphere tokens   |
|  - Contrast validator (WCAG AA enforcement)                       |
+---------------------------------+---------------------------------+
                                  |
                                  v  Injected via BrandContext
+-------------------------------------------------------------------+
|                     3. ENGINE PLANE (src/)                        |
|  - Remotion Root & Dynamic Composition Loader (calculateMetadata) |
|  - Archetypes: ExplainerHook, VsComparison, SpecBreakdown         |
|  - BangMotion Primitives: CameraStage, Springs, KineticText,      |
|    AnimatedCharts, HybridMediaLayer, DynamicCaptions, SafeZone    |
|  - Audio Mixer: VO + BGM Speech-Ducking + Frame-Accurate SFX      |
+---------------------------------+---------------------------------+
                                  |
                                  v  Local CLI (scripts/)
+-------------------------------------------------------------------+
|                    4. OUTPUT ARTIFACTS (out/)                     |
|  - out/<episode-id>/<episode-id>.mp4  (Clean 1080x1920 H.264/AAC) |
|  - out/<episode-id>/publish-manifest.json (AI & Affiliate flags)  |
|  - out/<episode-id>/stills/*.png      (Optional visual QA stills) |
+-------------------------------------------------------------------+
```

---

## 2. Target Repository Layout (Phase 1+ Implementation Blueprint)

This directory map governs where code will live once Phase 1 implementation is authorized:

```text
/home/garin/projects/reelcraft/
├── AGENTS.md
├── DESIGN.md
├── README.md
├── PROJECT_STATE.md
├── SESSION_HANDOFF.md
├── .agents/
├── docs/
├── src/
│   ├── index.ts                 # Remotion entry point
│   ├── Root.tsx                 # Dynamic composition registration & calculateMetadata
│   ├── schema/
│   │   ├── brand.schema.ts      # Zod schema & contrast check for BrandPack
│   │   ├── episode.schema.ts    # Canonical Zod Episode & Provenance contracts
│   │   └── caption.schema.ts    # Caption cue & word-timestamp schemas
│   ├── brands/
│   │   ├── index.ts             # BrandPack registry & resolver
│   │   ├── editorial-paper.ts   # Reference Pack 1 (Education/Finance/Books)
│   │   └── studio-slate.ts      # Reference Pack 2 (Tech/Gadgets/SaaS)
│   ├── motion/
│   │   ├── springs.ts           # Deterministic spring presets (snappy/editorial/kinetic)
│   │   ├── safe-zone.ts         # Universal 9:16 coordinate constants & guards
│   │   ├── seeded-random.ts     # Deterministic PRNG wrapper (zero Math.random)
│   │   └── CameraStage.tsx      # Continuous camera movement & beat transitions
│   ├── components/
│   │   ├── SafeZoneOverlay.tsx  # Preview-only platform HUD guide
│   │   ├── KineticHeadline.tsx  # Staggered word/line kinetic typography
│   │   ├── DynamicCaptions.tsx  # Word-highlighted spoken subtitle bar
│   │   ├── HybridMediaLayer.tsx # Authentic B-roll / product / screen-record framing
│   │   ├── AnimatedBarCompare.tsx
│   │   ├── VerdictBadge.tsx
│   │   ├── CtaEndCard.tsx       # Safe-zone affiliate CTA + disclosure tag
│   │   └── AudioMixer.tsx       # VO + ducked BGM + beat-aligned SFX
│   ├── archetypes/
│   │   ├── ExplainerHook.tsx
│   │   ├── VsComparison.tsx
│   │   └── SpecBreakdown.tsx
│   └── compliance/
│       └── manifest.ts          # Pure function computing PublishManifest & AI flags
├── content/
│   ├── episodes/                # One self-contained directory per episode
│   └── samples/                 # Committed reference sample episodes for QA
├── public/
│   ├── fonts/                   # Bundled or @remotion/google-fonts assets
│   ├── sfx/                     # Royalty-free local SFX library (whoosh, pop, tick, riser)
│   └── bgm/                     # Optional royalty-free local BGM stems
├── scripts/
│   ├── validate-episode.ts      # Schema + asset + em-dash validator CLI
│   ├── new-episode.ts           # Starter episode scaffolder CLI
│   ├── render-episode.ts        # Local Remotion render + PublishManifest emitter
│   ├── tts-generate.ts          # Optional pluggable TTS helper CLI
│   └── verify-docs.ts           # Documentation & zero-em-dash check
├── tests/                       # Vitest unit, schema, contrast, and compliance tests
└── out/                         # Git-ignored rendered .mp4, stills, and manifests
```

---

## 3. Key Technical Contracts

### 3.1 Dynamic Composition Loading & `calculateMetadata`
- Remotion's `Root.tsx` registers a master composition per archetype (or a unified `ReelcraftEpisode` composition dispatching by `episode.archetype`).
- `calculateMetadata` resolves the episode JSON, reads audio duration if provided (or sums scene beat durations plus intro/outro padding), and returns exact `durationInFrames`, `fps`, `width: 1080`, and `height: 1920`.
- `showSafeZone` is accepted strictly as an optional Studio input prop defaulting to `false`, and the CLI render script forcibly injects `showSafeZone: false` so HUD guides can never leak into final `.mp4` outputs.

### 3.2 Deterministic Rendering Guarantee (`NFR-003`)
- All Remotion components MUST be pure functions of `useCurrentFrame()`, `useVideoConfig()`, and validated `inputProps`.
- `Math.random()`, `Date.now()`, and live network fetches during frame rendering are strictly forbidden. Any procedural micro-variation (such as subtle paper grain offset or camera drift angle) must use Remotion's deterministic `random(seed)` seeded by `episode.id` and `scene.id`.

### 3.3 Asset Resolution Boundary
- Episode assets reside inside `content/episodes/<episode-id>/assets/` (or shared `public/sfx/` and `public/bgm/`).
- The CLI render wrapper bundles or symlinks/serves the target episode's asset directory cleanly into Remotion's static asset loader (`staticFile`), verified before rendering begins so broken paths fail fast in `< 1 second` instead of halfway through an MP4 encode.

### 3.4 Audio Ducking Architecture
- `AudioMixer` reads active caption cue ranges (or voiceover active window) and interpolates BGM volume smoothly between `bgmVolume` (ambient level) and `duckedVolume` (under speech) using short 6 to 10 frame ramps so speech always cuts through cleanly on phone speakers.

### 3.5 Extension Points (Future-Proofing Without Premature Complexity)
- **Adding a Brand Pack:** Add one file under `src/brands/` and export it in `src/brands/index.ts`. Zero changes to `src/archetypes/` or `src/motion/`.
- **Adding a TTS Provider:** Implement the `TtsAdapter` interface (`synthesize(text, voiceConfig) -> { audioPath, wordTimings }`) inside `scripts/tts/`.
- **Adding a New Archetype:** Add its payload schema variant to `episode.schema.ts`, implement the composition in `src/archetypes/`, and register it in the archetype dispatcher.
