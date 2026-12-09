# Reelcraft Project State

**Document Type:** Operational Snapshot
**Authority:** Non-authoritative
**Snapshot Phase:** Phase 4.2 - Two-Band L-Shaped Safe Zone, Linear Serial EndCard & Complete 3-Part Arc ("Notifikasi dari Nomor Sendiri"): BUNDLE-007 VERIFIED DONE
**Repository Branch:** main
**Remote Origin:** `https://github.com/garinarka/reelcraft.git` (Private)
**Canonical Working Tree:** `/home/garin/projects/reelcraft`

> This document is an operational checkpoint only.
> It MUST NOT override authoritative project documentation, accepted ADRs,
> approved requirements, domain compliance rules, or AI governance.

---

## Current Status

Reelcraft has completed its entire **MVP (`v0.1.0`) delivery lifecycle** across Phase 0 (`DOC-001`..`DOC-006`), Phase 1 (`BUNDLE-001`), Phase 2 (`BUNDLE-002`), and Phase 3 (`BUNDLE-003`).

The local programmatic short-form video engine is fully operational: two WCAG AA multi-niche Brand Packs (`editorial-paper`, `studio-slate`), anti-repost `CreatorWatermark` (`scene-shift` default), three narrative archetypes (`ExplainerHook`, `VsComparison`, `SpecBreakdown`), multi-track `AudioMixer` with speech ducking and 4 original WAV SFX stems, word-highlighted `DynamicCaptions`, pluggable TTS adapter CLI (`edge-tts` / `elevenlabs`), local `new:episode` / `validate:episode` / `render` / `verify:stills` CLIs, 2 Indonesian reference sample episodes, full 6-stage `npm run verify`, and Creator Mode (`.agents/workflows/create-episode.md`).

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
7. `ADR-0007`: Orthogonal Visual Style Presets (`neo-window`, `clean-showcase`, `punchy-kinetic`) independent of `BrandPack`.

## Completed Execution Lifecycles

- **Phase 0 (`DOC-001` through `DOC-006`):** Complete specification and governance baseline authored and signed.
- **Phase 1 (`BUNDLE-001`: `FOUND-001`, `FOUND-002`, `SCHEMA-001`, `SCHEMA-002`, `SCHEMA-003`):** TypeScript/Remotion workspace, canonical Zod schemas, WCAG AA contrast check, path-traversal asset validator, compliance manifest generator, and `npm run verify` pipeline verified done.
- **Phase 2 (`BUNDLE-002`: `BRAND-001`..`BRAND-003`, `MOTION-001`..`MOTION-004`):** Spec amendments for `FR-023` Creator Watermark & `OPS-001` Creator Mode, `editorial-paper` & `studio-slate` Brand Packs, Universal 9:16 Safe Zones, `CreatorWatermark` (`scene-shift` default), `CameraStage`, kinetic/data/CTA/hybrid media components, and `validate:brands` verified done.
- **Phase 3 (`BUNDLE-003`: `AUDIO-001`..`AUDIO-003`, `ARCH-001`..`ARCH-003`, `CLI-001`, `CLI-002`, `QA-001`, `QA-002`, `OPS-001`):** Full MVP `v0.1.0` completed with `AudioMixer` + base WAV SFX, `DynamicCaptions`, pluggable TTS adapters, 3 archetypes + Remotion `Root.tsx`, local CLI tooling, 2 Indonesian reference samples, real PNG still-frame smoke test + 1080x1920 MP4 smoke render, 6-stage `npm run verify`, and Creator Mode (`/create-episode`).
- **Phase 3.5 (`BUNDLE-004`: `STYLE-001`..`STYLE-004`, `ADR-0007`):** Zero-overflow `CameraStage` HUD/stage separation, 3 orthogonal `visualStyle` presets (`neo-window`, `clean-showcase`, `punchy-kinetic`), `TopWindowBar`, `TactileCard`, `StepIndicator`, `DiagonalWipe`, interactive style recommendation in `/create-episode`, 3 full reference samples, and 12 still frames visually verified with zero Safe Zone bleed.
- **Phase 3.6 (`BUNDLE-005`: `POLISH-001`..`POLISH-003`, `v0.3.0`):** Authentic Google Fonts (`Fraunces`, `Plus Jakarta Sans`, `Space Grotesk`, `Inter`, `JetBrains Mono`) via `@remotion/google-fonts@4.0.548` wired cleanly into Brand Packs and `BrandProvider`, auto-audio duration sync in `buildEpisodeTimeline` + `src/Root.tsx` (`getAudioDurationInSeconds`), `.srt`/`.vtt` parser (`src/schema/subtitle-parser.ts`) + `npm run captions:sync` CLI + automatic `captions.json` generation in `edge-tts`, and `zod@4.6.7` alignment eliminating all Remotion CLI version-mismatch warnings.
- **Phase 4.1 (`BUNDLE-006`: `SERIAL-001`..`SERIAL-003`):** Added vertical 9:16 serial chat-thriller schema (`src/schema/serial-chat.schema.ts`), reusable Remotion components under `src/serial-chat/` (`ChatBubble`, `TypingIndicator`, `GlitchOverlay`, `PhoneShakeStage`, `ClockHud`, `WordSubtitle`, `RoomBackdrop`, `SerialChatAudio`, and scene renderers), registered `SerialChatPart` in `src/Root.tsx`, authored Part 1 ("Dua Aku") of *Notifikasi dari Nomor Sendiri* (`part-1.json`, `part-1-audio-cues.md`, 8 procedural thriller WAV stems + 3 Indonesian preview TTS voice clips), and added `npm run sfx:serial` + `npm run render:serial`.
- **Phase 4.2 (`BUNDLE-007`: `SERIAL-004`..`SERIAL-006`):** Implemented Two-Band L-Shaped Safe Zone (`SAFE_BANDS` in `src/motion/safe-zone.ts`, `SafeZoneOverlay mode="l-shaped"`, `COMP-006` clarification) with symmetric `56px` upper HUD, full-bleed (`0..1080`) chat chrome, and `x = 540` true-center overlays; replaced audience-voting EndCard with evergreen linear continuation; built `VoiceNoteScene`, `OperatorAppScene`, `VideoCallScene`, dynamic `clockSteps`, 4 new noir `RoomBackdrop` states, and 14 procedural thriller WAV stems; revised Part 1 (`PART 1/3`) and completed Part 2 ("Celah Pintu") & Part 3 ("Pukul 22.00" Finale) with verified Full HD MP4 renders.

## Current Execution Boundary

- **Active READY Tasks:** None (all MVP `P0`/`P1` backlog items are `COMPLETE`).
- **Operational Mode:** Ready for daily Creator Mode (`/create-episode`) production; Phase 4 (`V1-001`..`V1-003`) remains deferred until live channel performance data justifies V1 expansion.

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

### Checkpoint 003 - Phase 3 MVP `v0.1.0` Release & Creator Mode (`BUNDLE-003`, 2026-12-07)
- **Scope:** Implemented `timeline.ts`, `AudioMixer` (VO + ducked BGM + beat SFX), 4 original WAV micro-SFX stems (`public/sfx/`), `DynamicCaptions` (half-open word-highlight intervals), pluggable `TtsAdapter` (`edge-tts` + `.env` `elevenlabs`), 3 archetypes (`ExplainerHook`, `VsComparison`, `SpecBreakdown`), `ReelcraftEpisode`, `src/Root.tsx` (`calculateMetadata`), webpack ESM alias override, local CLIs (`new:episode`, `validate:episode`, `render`, `verify:stills`, `tts`), 2 Indonesian sample episodes (`editorial-paper` & `studio-slate`), and Creator Mode workflow (`.agents/workflows/create-episode.md`).
- **Verification:** Full 6-stage `npm run verify` passed (`tsc --noEmit`, `eslint .`, `validate:all` 2/2 packs + 2/2 samples, 10 Vitest files / 35 tests passing, `verify:stills` 6/6 PNG stills rendered & visually inspected, `verify:hygiene` passing), end-to-end MP4 smoke render produced clean 2.43 MB `1080x1920` H.264/AAC `.mp4` + `publish-manifest.json` in 34s, and `git diff --check` clean.
- **Next Gate:** Human push to `origin/main`; engine is now ready for daily Creator Mode (`/create-episode`) production.

### Checkpoint 004 - Phase 3.5 Visual Engine Overhaul & Multi-Style Presets (`BUNDLE-004`, 2026-12-07)
- **Scope:** Added `ADR-0007` (*Orthogonal Visual Style Presets*) and `src/styles/` (`neo-window`, `clean-showcase`, `punchy-kinetic`); fixed Safe Zone overflow via clipped `CameraStage` + `STAGE_INNER` + static `hudOverlay`; built `TopWindowBar`, `TactileCard`, `StepIndicator`, `DiagonalWipe`; upgraded `DynamicCaptions`, `CtaEndCard`, `CreatorWatermark`, and all 3 archetypes; added interactive style recommendation to `.agents/workflows/create-episode.md`; added 3rd sample (`2026-12-stand-laptop-review`) and `tests/styles.test.ts`.
- **Verification:** Full 6-stage `npm run verify` passed (11 Vitest files / 39 tests passing, 3/3 samples validated, 12/12 PNG stills rendered & inspected including `SafeZoneOverlay` zero-bleed check, zero em dashes), upgraded `dana-darurat` MP4 rendered cleanly (2.43 MB), and `git diff --check` clean.
- **Next Gate:** Human push to `origin/main`; ready for daily multi-style Creator Mode (`/create-episode`) production.

### Checkpoint 005 - Phase 3.6 Production Readiness Polish (`BUNDLE-005`, 2026-12-07)
- **Scope:** Installed `@remotion/google-fonts@4.0.548` and implemented offline-safe variable Google Fonts loading (`Fraunces`, `Plus Jakarta Sans`, `Space Grotesk`, `Inter`, `JetBrains Mono`) in `src/brands/fonts.ts` wired into `editorial-paper`, `studio-slate`, and `BrandProvider`; extended `buildEpisodeTimeline(episode, audioDurationSec?)` + `src/Root.tsx` (`getAudioDurationInSeconds`) so longer VO tracks auto-extend the final content scene (+ `0.3s` breathing room); built `src/schema/subtitle-parser.ts` (`.srt`/`.vtt` -> 2 to 4 word mobile `CaptionCue[]` with word timings and em-dash normalization), `scripts/sync-captions.ts` (`npm run captions:sync`), and auto-`captions.json` output in `edge-tts.adapter.ts` + `tts-generate.ts`; pinned `zod@4.6.7` and migrated Zod v4 schema APIs; updated `.agents/workflows/create-episode.md`; bumped package version to `0.3.0`.
- **Verification:** Full 6-stage `npm run verify` passed uninterrupted (12 Vitest files / 48 tests passing, 3/3 samples validated, 12/12 PNG stills rendered & visually inspected confirming real Google Fonts active across both Brand Packs, zero em dashes), `npx remotion still` emitted zero version-mismatch warnings, and `git diff --check` clean.
- **Next Gate:** Human push to `origin/main`; Reelcraft `v0.3.0` is production-ready for daily multi-style Creator Mode (`/create-episode`) publishing.

### Checkpoint 006 - Phase 4.1 Serial Chat Thriller Engine & Part 1 ("Dua Aku") (`BUNDLE-006`, 2026-12-07)
- **Scope:** Built canonical `SerialPartSchema` (`src/schema/serial-chat.schema.ts`), reusable `src/serial-chat/` Remotion components (`ChatBubble`, `TypingIndicator`, `GlitchOverlay` with Remotion `random(seed)`, `PhoneShakeStage`, `ClockHud`, `WordSubtitle`, `RoomBackdrop` with dark noir kos bedroom & exact 12-frame `"22.00"` window reflection at `0:41`, `SerialChatAudio`, and per-scene renderers), registered `SerialChatPart` in `src/Root.tsx`, authored Part 1 ("Dua Aku") JSON (`content/serials/notifikasi-nomor-sendiri/part-1.json`) and cue sheet (`part-1-audio-cues.md`), synthesized 8 original procedural thriller WAV stems (`npm run sfx:serial`), synced 3 Indonesian ElevenLabs VO clips (with muffled behind-door acoustic filter on `vo-p1-door-voice.mp3`), added `npm run tts:serial` + `npm run render:serial` + RAM-safe fast render profile (`scripts/lib/render-profile.ts`, `--draft`, `jpeg` q90, `concurrency=2`) across `remotion.config.ts`, `render-serial.ts`, and `render-episode.ts`, plus `tests/serial-chat.test.ts`.
- **Verification:** Full 6-stage `npm run verify` passed uninterrupted (13 Vitest files / 53 tests passing, 3/3 samples validated, 12/12 existing QA stills passed, zero em dashes); 8 Part 1 PNG stills visually verified (confirming crisp Inter/JetBrains Mono typography, zero Safe Zone overflow, chiaroscuro noir room, and frame 1235 `"22.00"` reflection); benchmarked Part 1 MP4 renders cleanly (`54.1s` draft `540x960` / `88.4s` Full HD `1080x1920` `4.79 MB`) with honest `publish-manifest.json` (`shopeeAiToggleRequired: true`); `git diff --check` clean.
- **Next Gate:** Human signed commit + push to `origin/main`, then go-ahead for Part 2 ("Yang di Lorong").

### Checkpoint 007 - Phase 4.2 Two-Band Safe Zone, Linear EndCard & Complete 3-Part Arc (`BUNDLE-007`, 2026-12-09)
- **Scope:** Added `SAFE_BANDS` Two-Band L-Shaped Safe Zone (`src/motion/safe-zone.ts`, `SafeZoneOverlay mode="l-shaped"`, `COMP-006` clarification) fixing the asymmetric TikTok upper-screen gap while keeping legacy `SAFE_ZONE` untouched; refactored serial chrome (`ClockHud` symmetric `56px` margins, full-bleed `0..1080` contact header, left-aligned `reactionNote`, `x = 540` true-center overlays); replaced hardcoded voting `EndCardScene` with linear evergreen continuation; built `VoiceNoteScene`, `OperatorAppScene`, `VideoCallScene`, dynamic `resolveSerialClock()`, and 4 new noir `RoomBackdrop` states (`door-crack`, `hallway-silhouette`, `camera-behind`, `sent-folder-twist`); expanded `generate-serial-sfx.ts` to 14 procedural thriller WAV stems and dynamic per-part still checkpoints in `render-serial.ts`; revised Part 1 (`PART 1/3`, preserving ElevenLabs VO & `0:41` `"22.00"` clue) and authored complete Part 2 ("Celah Pintu", 53s) and Part 3 ("Pukul 22.00" Finale, 55s) with audio cue sheets (`part-1..3-audio-cues.md`).
- **Verification:** Full 6-stage `npm run verify` passed uninterrupted (13 Vitest files / 54 tests passing, including Two-Band geometry, all 3 parts, and WCAG AA palette contrast; zero em dashes); visually inspected PNG stills across all 3 parts confirming symmetric upper HUD, full-bleed chat header, right-rail clearance, and new scene layouts; rendered all 3 Full HD `1080x1920` MP4s (`part-1`: `4.76 MB`, `part-2`: `4.59 MB`, `part-3`: `6.46 MB`) + honest `publish-manifest.json`; `git diff --check` clean.
- **Next Gate:** Human optional drop-in of ElevenLabs Web / human VO clips for Parts 2 & 3 (per `part-2-audio-cues.md` & `part-3-audio-cues.md`) and `git push` to `origin/main`.
