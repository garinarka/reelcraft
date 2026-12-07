---
task_id: BUNDLE-003
status: DONE
priority: P0
phase: Phase 3 - MVP Release (Archetypes, Audio/Captions, CLI, Samples & Creator Mode)
included_backlog_ids:
  - AUDIO-001
  - AUDIO-002
  - AUDIO-003
  - ARCH-001
  - ARCH-002
  - ARCH-003
  - CLI-001
  - CLI-002
  - QA-001
  - QA-002
  - OPS-001
---

# Task BUNDLE-003

## 1. Objective

Complete the **Reelcraft MVP (`v0.1.0`)**: connect the Phase 1 schemas and Phase 2 Brand Packs & BangMotion primitives into a fully executable, end-to-end local programmatic video engine with multi-track audio mixing, synchronized word-highlighted captions, pluggable TTS hooks, all three narrative archetypes, local CLI scaffolding/validation/rendering, real Remotion still-frame visual QA, two Indonesian reference sample episodes, and the **Creator Mode (`/create-episode`)** daily production workflow.

Upon completion of `BUNDLE-003`, the creator can immediately produce and render real 9:16 short-form affiliate `.mp4` videos from raw topic ideas ("unek-unek") at Rp 0 render cost.

## 2. Authoritative References

- **Requirements:** `FR-001`..`FR-023`, `NFR-001`..`NFR-007` (completes 100% of MVP baseline)
- **Domain & Compliance Rules:** `COMP-001`..`COMP-007`, `FUN-001`..`FUN-006`
- **Accepted ADRs:** `ADR-0001` through `ADR-0006`
- **Specs:** `DESIGN.md`, `docs/03-architecture/ENGINE_ARCHITECTURE.md`, `docs/04-content-schema/EPISODE_CONTRACT.md`, `docs/05-motion-system/BANGMOTION_REMOTION_SPEC.md`, `docs/06-quality/RENDER_AND_QA_BASELINE.md`, `docs/07-operations/LOCAL_PRODUCTION_WORKFLOW.md`, `docs/10-planning/MVP.md`

## 3. Selected Skills

- `antislop` + `antislop-ui` + `antislop-copywriting` + `antislop-code` (`~/.gemini/config/skills/`): Authentic Indonesian sample scripts (zero AI slop hooks, zero em dashes), clean editorial archetype layouts without card fatigue, WCAG AA caption legibility, and domain-only code comments.
- `security-audit` (`~/.gemini/config/skills/`): Safe temporary public-dir bundling without mutating tracked `public/`, safe path containment in CLI scripts, and `.env`-only secret isolation for optional ElevenLabs TTS adapter.

## 4. Scope & Exclusions

### In Scope
1. **Multi-Track Audio, Base SFX & Dynamic Captions (`AUDIO-001`, `AUDIO-002`):**
   - Generate and commit 4 original, zero-copyright, crisp PCM WAV micro-SFX stems inside `public/sfx/` (`whoosh.wav`, `pop.wav`, `tick.wav`, `riser.wav`) via a deterministic Node WAV generator (`scripts/generate-base-sfx.ts`).
   - `src/components/AudioMixer.tsx`: Mixes primary Voiceover track, optional BGM track with smooth speech-ducking volume envelope over active caption cues (6-frame ramps between `bgmVolume` and `bgmDuckedVolume`), and frame-accurate transition SFX triggers (`whoosh`, `pop`, `tick`, `riser`).
   - `src/components/DynamicCaptions.tsx`: Renders synchronized word-highlighted captions strictly inside `STAGE_BANDS.caption` (`y: 1190..1390`, `x: 64..920`) with high-contrast backing and active spoken word emphasis using `accentPrimary`.
   - `src/motion/timeline.ts`: Pure timeline helper computing exact scene frame windows, active scene index (driving `CreatorWatermark` `scene-shift` rotation), beat SFX frame offsets, and total `durationInFrames`.
2. **Optional Pluggable TTS Adapter CLI (`AUDIO-003`):**
   - `scripts/tts/types.ts`: Canonical `TtsAdapter` interface (`synthesize(input) -> { audioFile, cues }`).
   - `scripts/tts/edge-tts.adapter.ts`: Zero-cost local CLI adapter wrapping Python `edge-tts` (fails gracefully with clear install hint if `edge-tts` is not installed on host).
   - `scripts/tts/elevenlabs.adapter.ts`: `.env`-driven adapter (`ELEVENLABS_API_KEY`, `ELEVENLABS_DEFAULT_VOICE_ID`) with zero hardcoded secrets.
   - `scripts/tts-generate.ts` (`npm run tts -- <episode-id> --provider=edge-tts|elevenlabs`).
3. **Three Narrative Archetypes & Remotion Root (`ARCH-001`, `ARCH-002`, `ARCH-003`):**
   - `src/archetypes/ExplainerHook.tsx`: Hook beat -> `concept-beat`, `stat-callout`, `bridge-solution` scenes -> `CtaEndCard`.
   - `src/archetypes/VsComparison.tsx`: Split-framing hook -> `comparison-row` dual bars & `verdict-split` -> `CtaEndCard`.
   - `src/archetypes/SpecBreakdown.tsx`: Product/tool hook -> `feature-spotlight` (with optional `HybridMediaLayer` / `ProductFrame`) & `pros-cons` (including honest `whoShouldSkip`) -> `CtaEndCard`.
   - `src/archetypes/ReelcraftEpisode.tsx`: Unified composition wrapping `BrandProvider`, `CameraStage` (with live `sceneIndex` for `CreatorWatermark` `scene-shift` + episode progress bar), active archetype, `DynamicCaptions`, and `AudioMixer`.
   - `src/Root.tsx` & `src/index.ts`: Remotion entry registering `ReelcraftEpisode` with dynamic `calculateMetadata` (`1080x1920`, episode `fps`, exact `durationInFrames`) plus Studio preview props (`episode`, `showSafeZone` default `true` in Studio preview, forcibly `false` in CLI renders).
4. **Local CLI Production Tooling (`CLI-001`, `CLI-002`):**
   - `scripts/lib/episode-loader.ts`: Resolves an episode by ID across `content/episodes/` and `content/samples/`, validates Zod schema + registered Brand Pack + safe asset paths, loads external `captions.json` when `captions.source === 'file'`, and prepares an ephemeral temp `publicDir` containing `public/` + target episode assets for Remotion bundling (cleaned up in `finally`).
   - `scripts/new-episode.ts` (`npm run new:episode -- <episode-id> --brand=<brand-id> --archetype=<archetype>`): Scaffolds a clean episode folder with valid starter `episode.json` and `assets/` directory.
   - `scripts/validate-episode.ts`: Supports single-episode (`npm run validate:episode -- <id>`) and repository-wide (`npm run validate:all`) validation covering all Brand Packs, all sample/episode JSONs, assets, and zero em dashes.
   - `scripts/render-episode.ts` (`npm run render -- <episode-id>`): Pre-flight validates episode, bundles locally via `@remotion/bundler` + `@remotion/renderer`, forces `showSafeZone: false`, writes clean H.264/AAC `.mp4` to `out/<id>/<id>.mp4`, writes `out/<id>/publish-manifest.json`, and prints compliance checklist (highlighting `shopeeAiToggleRequired`).
   - `npm run studio`: Launches Remotion Studio (`remotion studio src/index.ts`) preloaded with a reference sample episode.
5. **Reference Sample Episodes, Visual Smoke QA & 6-Stage `npm run verify` (`QA-001`, `QA-002`):**
   - Sample 1: `content/samples/2026-12-dana-darurat-dasar/` (`editorial-paper` + `explainer-hook`, natural Indonesian personal finance explainer leading to curated Link Bio).
   - Sample 2: `content/samples/2026-12-tws-200k-compare/` (`studio-slate` + `vs-comparison`, natural Indonesian TWS comparison with honest caveat + clean local SVG product graphic).
   - `scripts/verify-stills.ts` (`npm run verify:stills`): Bundles Remotion once and renders real PNG still frames (Hook, Mid-Scene, CTA) for both reference samples into git-ignored `out/qa-stills/` (confirming zero runtime crashes, non-empty PNG files, and both Brand Packs rendering cleanly).
   - Upgrade `package.json` `verify` to the complete 6-stage pipeline from `RENDER_AND_QA_BASELINE.md`:
     1. `npm run typecheck`
     2. `npm run lint`
     3. `npm run validate:all`
     4. `npm run test`
     5. `npm run verify:stills`
     6. `npm run verify:hygiene`
   - Unit tests (`tests/timeline.test.ts`, `tests/audio-ducking.test.ts`, `tests/episode-loader.test.ts`).
6. **Creator Mode Daily Workflow (`OPS-001`):**
   - `.agents/workflows/create-episode.md`: Clear autopilot workflow for daily content creation (`/create-episode`: Brain-Dump -> Fact-Check & Script -> `new:episode` + `episode.json` -> Human VO or TTS -> `validate:episode` -> Preview Stills -> `render` MP4 + Upload Caption Draft) distinct from Engineering Mode (`/full-chat-workflow`).
   - Update `.agents/rules/autonomous-skill-orchestration.md` to route content-creation requests automatically to `/create-episode` while keeping code/engine changes governed by `/full-chat-workflow`.

### Out of Scope (Deferred to Phase 4 / V1)
- Local Whisper forced-alignment CLI (`V1-001`).
- Additional Brand Packs (`clean-botanical`) and archetypes (`myth-vs-fact`, `top-3-curated`) (`V1-002`).
- Sequential overnight batch render queue (`V1-003`).
- Any cloud rendering (`@remotion/lambda`) or social auto-posting bots.

## 5. Allowed & Protected Paths

- **Allowed Paths (Create/Modify):**
  - `package.json`
  - `src/index.ts`, `src/Root.tsx`, `src/motion/timeline.ts`, `src/motion/index.ts`, `src/components/AudioMixer.tsx`, `src/components/DynamicCaptions.tsx`, `src/components/index.ts`, `src/archetypes/**`
  - `public/sfx/**`
  - `content/samples/**`
  - `scripts/**`
  - `tests/**`
  - `.agents/workflows/create-episode.md`, `.agents/rules/autonomous-skill-orchestration.md`
  - `docs/10-planning/tasks/BUNDLE-003.md`, `docs/10-planning/tasks/README.md`, `docs/10-planning/BACKLOG.md`, `PROJECT_STATE.md`, `SESSION_HANDOFF.md`, `README.md`
- **Protected Paths:**
  - `AGENTS.md`, `DESIGN.md`, `docs/00-product/**`, `docs/01-requirements/**`, `docs/02-domain/**`, `docs/08-decisions/**`, `docs/09-ai/**`

## 6. Dependencies, Assumptions & Trade-offs

- **Dependencies:** Zero new npm packages required (uses already-installed `remotion`, `@remotion/cli`, `@remotion/bundler`, `@remotion/renderer`, `react`, `zod`, `vitest`, `tsx`).
- **Remotion Headless Browser Note:** On first run of `verify:stills` / `render`, Remotion downloads or uses its local headless Chrome binary if not cached yet; we verify cleanly on this Linux workstation during `npm run verify`.
- **Clean Temp Asset Bundling:** Rather than mutating tracked `public/` when rendering an episode from `content/episodes/<id>/` or `content/samples/<id>/`, `episode-loader.ts` copies/links `public/` and the episode's `assets/` into a temporary staging directory passed to Remotion's `bundle({ publicDir })` and removes it cleanly in `finally`.
- **Sample Episode Audio:** Committed sample episodes keep Git lightweight by using `voiceoverFile: null` paired with committed tiny PCM WAV SFX stems (`public/sfx/*.wav`) and rich inline word-level `captions`, exercising both visual transitions and multi-track Remotion audio rendering without bloating Git with multi-megabyte MP3 binaries.

## 7. Acceptance Criteria

- [x] Four original, crisp WAV SFX files exist in `public/sfx/` (`whoosh.wav`, `pop.wav`, `tick.wav`, `riser.wav`).
- [x] `AudioMixer` mixes VO, speech-ducked BGM, and beat-aligned SFX cleanly; `DynamicCaptions` renders word-highlighted captions strictly inside `STAGE_BANDS.caption`.
- [x] Pluggable `TtsAdapter` interface + `edge-tts` and `.env`-driven `elevenlabs` adapters + `npm run tts` CLI exist with zero hardcoded secrets.
- [x] All three archetypes (`ExplainerHook`, `VsComparison`, `SpecBreakdown`), `ReelcraftEpisode`, `src/Root.tsx` (`calculateMetadata`), and `src/index.ts` compile cleanly and render inside `SAFE_ZONE` with `CreatorWatermark`.
- [x] `npm run new:episode`, `npm run validate:episode`, `npm run validate:all`, `npm run render`, `npm run studio`, and `npm run verify:stills` work cleanly.
- [x] Two Indonesian reference sample episodes (`editorial-paper` + `explainer-hook`, `studio-slate` + `vs-comparison`) pass `validate:all` and render real non-empty PNG still frames via `npm run verify:stills`.
- [x] End-to-end local `.mp4` render smoke check on a sample episode produces a clean H.264 `.mp4` (with `showSafeZone: false`) plus valid `publish-manifest.json` inside git-ignored `out/`.
- [x] `.agents/workflows/create-episode.md` (Creator Mode) is authored and wired into `.agents/rules/autonomous-skill-orchestration.md`.
- [x] Full 6-stage `npm run verify` (`typecheck`, `lint`, `validate:all`, `test`, `verify:stills`, `verify:hygiene`) and `git diff --check` pass uninterrupted with exit code `0`.
- [x] State reconciliation completed (`BUNDLE-003.md` -> `DONE`, `BACKLOG.md`, `tasks/README.md`, `PROJECT_STATE.md`, `SESSION_HANDOFF.md`, `README.md`) and clean modular signed commits created locally without pushing.

## 8. Verification Commands

```bash
npm run verify
# Executes all 6 canonical stages:
# 1. npm run typecheck       (tsc --noEmit)
# 2. npm run lint            (eslint .)
# 3. npm run validate:all    (Brand Packs + all sample/episode JSONs + assets)
# 4. npm run test            (vitest run)
# 5. npm run verify:stills   (Remotion bundle + still-frame PNG smoke test for both Brand Packs)
# 6. npm run verify:hygiene  (zero em dashes + zero tracked .env)

# Plus one end-to-end MP4 render smoke check into git-ignored out/:
npm run render -- 2026-12-dana-darurat-dasar

git diff --check
```

## 9. Rollback Considerations

All Phase 3 work adds new modules (`src/archetypes/`, `scripts/`, `public/sfx/`, `content/samples/`, `.agents/workflows/create-episode.md`) without breaking Phase 1 or Phase 2 contracts, allowing clean rollback via `git revert` if needed.
