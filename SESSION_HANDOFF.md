# Reelcraft Session Handoff

**Document Type:** AI Session Recovery Guide
**Authority:** Non-authoritative
**Current Phase:** Phase 4.2 - Two-Band L-Shaped Safe Zone, Linear Serial EndCard & Complete 3-Part Arc (`BUNDLE-007` VERIFIED DONE)

> This file exists so any new human or AI session can recover exact project state
> from the repository instead of relying on chat history.
> Repository authority always takes precedence over this handoff document.

---

## Start Here

A new AI session must begin by reading:

1. `AGENTS.md`
2. `PROJECT_STATE.md`
3. `DESIGN.md`
4. `docs/00-product/PRODUCT_CONSTITUTION.md`
5. `docs/00-product/PRD.md` and `docs/00-product/SCOPE.md`
6. `docs/01-requirements/REQUIREMENT_BASELINE.md`
7. `docs/02-domain/DOMAIN_MODEL.md`, `docs/02-domain/PLATFORM_COMPLIANCE_RULES.md`, and `docs/02-domain/AFFILIATE_FUNNEL_RULES.md`
8. `docs/09-ai/AI_CONSTITUTION.md` and `docs/09-ai/TASK_PROTOCOL.md`
9. Applicable accepted ADRs in `docs/08-decisions/`
10. `docs/10-planning/BACKLOG.md` and any active `READY` task specification in `docs/10-planning/tasks/`

Do not reconstruct requirements from memory or chat transcripts when repository documentation exists.

## Current Project Position

- Phase 0 (`DOC-001`..`DOC-006`), Phase 1 (`BUNDLE-001`), Phase 2 (`BUNDLE-002`), Phase 3 (`BUNDLE-003`), Phase 3.5 (`BUNDLE-004`), and Phase 3.6 (`BUNDLE-005`) are ALL COMPLETE. Reelcraft `v0.3.0` is production-ready end-to-end.
- Full 6-stage `npm run verify` (typecheck, lint, validate:all, 48 unit tests across 12 test files, 12-still Remotion visual smoke test with authentic Google Fonts, hygiene) passes cleanly with zero Remotion CLI warnings.
- Dual-mode agent routing is live: daily content creation ("bikin konten...") routes automatically to Creator Mode (`.agents/workflows/create-episode.md`), while engine/code upgrades route to Engineering Mode (`.agents/workflows/full-chat-workflow.md`).

## Immediate Next Steps

1. User pushes `BUNDLE-005` (`v0.3.0`) signed commits to `origin/main`.
2. Start creating real social media & affiliate videos immediately using Creator Mode (`/create-episode`) by sharing raw topic ideas ("unek-unek"), using either Human VO + `npm run captions:sync` or `npm run tts -- <id> --provider=edge-tts`.
3. After publishing initial test episodes, use real retention and click data to prioritize V1 enhancements (`V1-001` Whisper alignment, `V1-002` new Brand Packs/archetypes, `V1-003` batch render queue).

## Recent Lifecycle Checkpoints

### Checkpoint 000 - Phase 0 Baseline Established (2026-12-07)
- **Outcome:** Full Phase 0 specification suite created in `/home/garin/projects/reelcraft`.
- **Blocked / Waiting On:** Human review of Phase 0 documents and authorization to begin Phase 1 (`BUNDLE-001`).

### Checkpoint 001 - BUNDLE-001 Verified Done (2026-12-07)
- **Outcome:** Phase 1 Foundation & Canonical Contracts (`FOUND-001`, `FOUND-002`, `SCHEMA-001`..`SCHEMA-003`) implemented and verified with `npm run verify` (20/20 tests passing, zero lint/type/hygiene errors).
- **Blocked / Waiting On:** Human push to `origin/main` and authorization to draft `BUNDLE-002` (Phase 2: Brand Packs & BangMotion Core Primitives).

### Checkpoint 002 - BUNDLE-002 Verified Done (2026-12-07)
- **Outcome:** Phase 2 Brand Packs, Creator Watermark (`scene-shift` anti-repost default), and BangMotion x Remotion core primitives (`BRAND-001`..`BRAND-003`, `MOTION-001`..`MOTION-004`) implemented and verified with 5-stage `npm run verify` (2/2 Brand Packs WCAG AA verified, 29/29 tests passing, zero lint/type/hygiene errors).
- **Blocked / Waiting On:** Human push to `origin/main` and authorization to draft `BUNDLE-003` (Phase 3 MVP Release + Creator Mode `/create-episode`).

### Checkpoint 003 - BUNDLE-003 MVP `v0.1.0` Verified Done (2026-12-07)
- **Outcome:** Reelcraft MVP `v0.1.0` completed end-to-end (`AUDIO-001`..`003`, `ARCH-001`..`003`, `CLI-001`..`002`, `QA-001`..`002`, `OPS-001`). Full 6-stage `npm run verify` passed (35/35 tests, 6/6 PNG stills rendered & inspected, zero em dashes) and local MP4 render verified in 34s.
- **Blocked / Waiting On:** Human push to `origin/main`; ready for daily Creator Mode (`/create-episode`) production.

### Checkpoint 004 - BUNDLE-004 Visual Overhaul & Multi-Style Presets Verified Done (2026-12-07)
- **Outcome:** Fixed Safe Zone overflow with clipped `CameraStage` + static `hudOverlay`, implemented 3 orthogonal visual styles (`neo-window`, `clean-showcase`, `punchy-kinetic`), upgraded all 3 archetypes + captions + CTA + interactive `/create-episode` style recommender, and verified 39/39 unit tests + 12/12 PNG stills + zero Safe Zone bleed.
- **Blocked / Waiting On:** Human push to `origin/main`; ready for daily multi-style Creator Mode production.

### Checkpoint 005 - BUNDLE-005 Production Readiness Polish `v0.3.0` Verified Done (2026-12-07)
- **Outcome:** Loaded authentic Google Fonts (`Fraunces`, `Plus Jakarta Sans`, `Space Grotesk`, `Inter`, `JetBrains Mono`) via `@remotion/google-fonts@4.0.548`, added auto-audio duration sync (`buildEpisodeTimeline` + `getAudioDurationInSeconds` in `src/Root.tsx`), built `.srt`/`.vtt` parser (`src/schema/subtitle-parser.ts`) + `npm run captions:sync` + auto-`captions.json` in `edge-tts`, pinned `zod@4.6.7` eliminating Remotion CLI version-mismatch warnings, bumped package version to `0.3.0`, and verified 48/48 unit tests + 12/12 PNG stills with real Google Fonts + zero CLI warnings.
- **Blocked / Waiting On:** Human push to `origin/main`; Reelcraft `v0.3.0` is ready for daily Creator Mode publishing.

### Checkpoint 006 - BUNDLE-006 Serial Chat Thriller Engine & Part 1 ("Dua Aku") Verified Done (2026-12-07)
- **Outcome:** Implemented vertical 9:16 serial chat-thriller module (`src/schema/serial-chat.schema.ts`, `src/serial-chat/**`, `SerialChatPart` in `src/Root.tsx`, `scripts/generate-serial-sfx.ts`, `scripts/tts-serial.ts`, `scripts/render-serial.ts`, `scripts/lib/render-profile.ts`) and executed Part 1 ("Dua Aku") of *Notifikasi dari Nomor Sendiri* (`content/serials/notifikasi-nomor-sendiri/part-1.json`, `part-1-audio-cues.md`, 8 procedural thriller WAV stems + 3 synced Indonesian ElevenLabs VO clips with behind-door acoustic filter). Verified 53/53 unit tests, 12/12 existing stills + 8/8 Part 1 stills visually inspected (including exact 12-frame `"22.00"` window reflection at frames `1230..1241`), fast RAM-safe MP4 render (`54.1s` draft / `88.4s` Full HD `4.79 MB`) + `publish-manifest.json`, and zero em dashes.
- **Blocked / Waiting On:** Human SSH-signed local commit (and optional push) + go-ahead for Part 2 ("Yang di Lorong").

### Checkpoint 007 - BUNDLE-007 Two-Band Safe Zone, Linear EndCard & Complete 3-Part Arc Verified Done (2026-12-09)
- **Outcome:** Implemented Two-Band L-Shaped Safe Zone (`SAFE_BANDS`, `SafeZoneOverlay mode="l-shaped"`, `COMP-006` clarification), full-bleed mobile chat chrome, true-center overlays, evergreen linear `EndCardScene` (zero voting UI), 3 new thriller scene renderers (`VoiceNoteScene`, `OperatorAppScene`, `VideoCallScene`), dynamic `resolveSerialClock()`, 4 noir `RoomBackdrop` states, and 14 procedural thriller WAV stems. Revised Part 1 (`PART 1/3`) and delivered complete Part 2 ("Celah Pintu") and Part 3 ("Pukul 22.00" Finale) with audio cue sheets, visual PNG still QA across all 3 parts, Full HD MP4 renders (`4.76 MB`, `4.59 MB`, `6.46 MB`), and uninterrupted 6-stage `npm run verify` (54/54 tests).
- **Blocked / Waiting On:** Optional human drop-in of ElevenLabs Web / human VO clips for Parts 2 & 3 (7 lines documented in `part-2-audio-cues.md` & `part-3-audio-cues.md`) and `git push` to `origin/main`.
