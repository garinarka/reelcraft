---
task_id: BUNDLE-007
status: DONE
priority: P1
phase: Phase 4.2 - Two-Band Safe Zone, Linear Serial EndCard & Complete 3-Part Arc
included_backlog_ids:
  - SERIAL-004
  - SERIAL-005
  - SERIAL-006
---

# Task BUNDLE-007

## 1. Objective

Resolve the asymmetric upper-screen Safe Zone distortion observed in real TikTok preview playback, convert *Notifikasi dari Nomor Sendiri* from an audience-voting branch concept into a tight, evergreen **3-part linear narrative**, and implement the remaining serial thriller scene renderers and episodes end-to-end:

1. **Two-Band (L-Shaped) Safe Zone & Chrome Separation (`SERIAL-004`):**
   - Introduce `SAFE_BANDS` in `src/motion/safe-zone.ts` distinguishing the symmetric **Upper Band** (`y: 220..840`, `x: 56..1024`, center `540px`) above platform right-hand action icons from the **Lower Rail Band** (`y: 840..1440`, `x: 56..900`, reserving `180px` on the right) and **True Screen Center** (`x: 180..900`, width `720px`, centered at `540px`), while keeping legacy `SAFE_ZONE` exports intact for existing `ReelcraftEpisode` archetypes.
   - Update `SafeZoneOverlay` with an optional `'l-shaped'` preview mode matching real TikTok/Reels/Shorts UI geometry, and record the human-approved clarification in `docs/02-domain/PLATFORM_COMPLIANCE_RULES.md` (`COMP-006`).
   - Refactor `src/serial-chat/` layout so `ClockHud` spans symmetrically (`56px` margins), the `Rani (Aku)` chat header renders **full-bleed edge-to-edge (`0..1080`)** with `56px` inner padding, `reactionNote` stays clear of the TikTok profile avatar, and centered overlays (`NotificationScene`, `CountdownScene`, `WordSubtitle`, `EndCardScene`) align to true screen center (`x = 540`).

2. **Evergreen Linear EndCard & New Thriller Scene Renderers (`SERIAL-005`):**
   - Remove hardcoded `BUKA` / `JANGAN` voting boxes from `EndCardScene.tsx` and replace them with a clean, dark cinematic evergreen EndCard (cliffhanger question + monospace continuation badge such as `BERSAMBUNG KE PART 2/3` or `TAMAT (3/3)` + optional next-part title).
   - Extend `src/schema/serial-chat.schema.ts` with typed payloads for `voicenote`, `operator_app`, `videocall`, per-scene `clockOverride`, and new `roomState` visuals (`door-crack`, `hallway-silhouette`, `camera-behind`, `sent-folder-twist`).
   - Build reusable Remotion scene components: `VoiceNoteScene.tsx`, `OperatorAppScene.tsx`, and `VideoCallScene.tsx`, and wire them into `SerialChatComposition.tsx`.
   - Extend `scripts/generate-serial-sfx.ts` with additional original procedural thriller WAV stems (`door-chain.wav`, `door-slam.wav`, `ringtone.wav`, `call-connect.wav`, `drone-p2.wav`, `drone-p3.wav`), make `scripts/render-serial.ts` still checkpoints dynamic per part, and make `scripts/tts-serial.ts` provenance notes dynamic per part.

3. **Part 1 Revision + Complete Part 2 ("Celah Pintu") & Part 3 ("Pukul 22.00") (`SERIAL-006`):**
   - Revise `content/serials/notifikasi-nomor-sendiri/part-1.json` and `part-1-audio-cues.md` to `PART 1/3` with linear evergreen EndCard while preserving all existing Part 1 dialogues, ElevenLabs VO clips, and the exact 12-frame `"22.00"` window reflection at `0:41`.
   - Author `part-2.json` ("Celah Pintu", 53s, implementing Opsi B: Rani opens a chain crack, sees grey-striped silhouette at hallway end, receives panicked Voice Note, checks Operator Log revealing real time `21.58` vs frozen `21.47` and red duplicate at `0 meter. Di dalam kamar.`) + `part-2-audio-cues.md`.
   - Author `part-3.json` ("Pukul 22.00", 55s, implementing Finale: `21.59` auto-answering Video Call from behind Rani, cyan rescue warning, 3-2-1 countdown to `22.00` blackout, clock advancing `21.47 -> 22.00 -> 22.01`, Sent-folder time-loop twist + delayed screen reflection blink, `TAMAT (3/3)`) + `part-3-audio-cues.md`.
   - Generate preview Indonesian VO clips for Parts 2 & 3 (using configured ElevenLabs `.env` key if active, otherwise free `edge-tts` Indonesian preview clips, transparently flagged in `provenance` and easily swappable with ElevenLabs Web or human VO).
   - Expand `tests/serial-chat.test.ts` and `tests/motion.test.ts` to cover Two-Band Safe Zone math and all 3 serial parts, visually inspect rendered PNG stills for all 3 parts, and render clean Full HD MP4s + `publish-manifest.json`.

## 2. Authoritative References

- **Requirements:** `FR-001`, `FR-002`, `FR-008`, `FR-009`, `FR-010`, `FR-011`, `FR-012`, `FR-015`, `FR-017`, `FR-018`, `FR-019`, `NFR-003`, `NFR-004`
- **Compliance Rules:** `COMP-001`, `COMP-003`, `COMP-005`, `COMP-006` (with human-approved Two-Band L-Shaped clarification), `COMP-007`
- **Accepted ADRs:** `ADR-0001`, `ADR-0002`, `ADR-0004`, `ADR-0005`, `ADR-0006`
- **Design & Governance:** `DESIGN.md`, `docs/05-motion-system/BANGMOTION_REMOTION_SPEC.md`, `docs/06-quality/RENDER_AND_QA_BASELINE.md`

## 3. Selected Skills

- `antislop` (Mode: **DURING** - confirmed by user), `antislop-ui`, `antislop-layoutmobile`, `antislop-human`, `antislop-code` (`~/.gemini/config/skills/`):
  - Mobile-first L-shaped Safe Zone alignment matching real TikTok/Reels/Shorts viewport geometry (`R-03`, `R-35`).
  - Verified WCAG AA contrast across all new scenes (`VoiceNoteScene`, `OperatorAppScene`, `VideoCallScene`, `EndCardScene`) (`R-25`).
  - Zero decorative AI glow-everywhere, zero generic emoji, purposeful thriller motion choreography (`R-13`, `R-19`), zero em dashes (`R-02`), and concise domain-only code comments (`antislop-code`).

## 4. Scope & Exclusions

### In Scope
1. `src/motion/safe-zone.ts` (add `SAFE_BANDS` Two-Band / L-Shaped constants while preserving `SAFE_ZONE` backward compatibility) & `src/motion/index.ts`.
2. `src/components/SafeZoneOverlay.tsx` (add `mode?: 'box' | 'l-shaped'` support).
3. `docs/02-domain/PLATFORM_COMPLIANCE_RULES.md` (append human-approved Two-Band L-Shaped Safe Zone clarification under `COMP-006`).
4. `src/schema/serial-chat.schema.ts` (typed `voicenote`, `operatorApp`, `videoCall`, linear `endcard`, per-scene `clockOverride`, expanded `roomState`).
5. `src/serial-chat/theme.ts`, `ClockHud.tsx`, `ChatScene.tsx`, `ChatBubble.tsx`, `WordSubtitle.tsx`, `NotificationScene.tsx`, `CountdownScene.tsx`, `EndCardScene.tsx`, `RoomBackdrop.tsx`, `SerialChatComposition.tsx`.
6. New scene renderers: `src/serial-chat/scenes/VoiceNoteScene.tsx`, `OperatorAppScene.tsx`, `VideoCallScene.tsx`.
7. `scripts/generate-serial-sfx.ts`, `scripts/render-serial.ts`, `scripts/tts-serial.ts`, and procedural WAV stems + preview VO clips under `public/sfx/serial/`.
8. `content/serials/notifikasi-nomor-sendiri/part-1.json`, `part-1-audio-cues.md`, `part-2.json`, `part-2-audio-cues.md`, `part-3.json`, `part-3-audio-cues.md`.
9. `tests/motion.test.ts`, `tests/serial-chat.test.ts`, and state reconciliation (`BACKLOG.md`, `tasks/README.md`, `tasks/BUNDLE-007.md`, `PROJECT_STATE.md`, `SESSION_HANDOFF.md`).

### Out of Scope
- Modifying existing `ReelcraftEpisode` archetypes (`explainer-hook`, `vs-comparison`, `spec-breakdown`) or Brand Packs (`editorial-paper`, `studio-slate`).
- Adding new external npm dependencies.
- Automatic social media publishing or pushing commits to `origin/main`.

## 5. Allowed & Protected Paths

- **Allowed Paths (Create/Modify):**
  - `src/motion/safe-zone.ts`, `src/motion/index.ts`
  - `src/components/SafeZoneOverlay.tsx`
  - `src/schema/serial-chat.schema.ts`
  - `src/serial-chat/**`
  - `content/serials/notifikasi-nomor-sendiri/**`
  - `public/sfx/serial/**`
  - `scripts/generate-serial-sfx.ts`, `scripts/render-serial.ts`, `scripts/tts-serial.ts`
  - `tests/motion.test.ts`, `tests/serial-chat.test.ts`
  - `docs/02-domain/PLATFORM_COMPLIANCE_RULES.md` (strictly `COMP-006` clarification)
  - `docs/10-planning/BACKLOG.md`, `docs/10-planning/tasks/BUNDLE-007.md`, `docs/10-planning/tasks/README.md`, `PROJECT_STATE.md`, `SESSION_HANDOFF.md`
- **Protected Paths:**
  - `AGENTS.md`, `DESIGN.md`, `docs/00-product/**`, `docs/08-decisions/**`, `docs/09-ai/**`
  - `src/archetypes/**`, `src/brands/**`, `content/samples/**`

## 6. Dependencies, Assumptions & Trade-offs

- **Dependencies:** Zero new npm packages required. Reuses Remotion `4.0.548`, bundled `Inter` and `JetBrains Mono`, Zod `4.6.7`, and existing local TTS/FFmpeg tooling.
- **Voiceover Clips for Parts 2 & 3:** Part 1 keeps its existing ElevenLabs Web VO files untouched. ElevenLabs API free tier returned HTTP 402 for library voices and `edge-tts` CLI is not installed locally, so Parts 2 & 3 ship cleanly with 14 original procedural thriller SFX/drone WAV stems + word-highlighted subtitles (`voiceoverSource: "none"`, `ttsProvider: null` honestly declared in `provenance` and `publish-manifest.json`), and document exact target VO filenames and Indonesian lines in `part-2-audio-cues.md` & `part-3-audio-cues.md` for immediate drop-in of ElevenLabs Web or human recordings.
- **Backward Compatibility:** `SAFE_ZONE` remains unchanged so existing `ReelcraftEpisode` compositions and `verify:stills` sample QA continue passing with zero layout regression.

## 7. Acceptance Criteria

- [x] `src/motion/safe-zone.ts` exports `SAFE_BANDS` (Upper Band `x: 56..1024, y: 220..840`; Lower Rail Band `x: 56..900, y: 840..1440`; True Center `x: 180..900, centerX: 540`) while keeping legacy `SAFE_ZONE` intact, and `SafeZoneOverlay` supports `mode="l-shaped"`.
- [x] `COMP-006` in `docs/02-domain/PLATFORM_COMPLIANCE_RULES.md` documents the approved Two-Band L-Shaped rule and full-bleed chrome separation.
- [x] `ClockHud` aligns symmetrically (`56px` left/right), `ChatScene` contact header renders full-bleed (`0..1080`) with `56px` inner padding, `reactionNote` stays clear of the lower-right action rail, and centered serial overlays (`NotificationScene`, `CountdownScene`, `WordSubtitle`, `EndCardScene`) center cleanly at `x = 540`.
- [x] `EndCardScene.tsx` removes hardcoded `BUKA` / `JANGAN` boxes and renders clean evergreen linear continuation (`BERSAMBUNG KE PART 2/3`, `BERSAMBUNG KE PART 3/3`, `TAMAT (3/3)`).
- [x] `VoiceNoteScene.tsx`, `OperatorAppScene.tsx`, and `VideoCallScene.tsx` render deterministically inside the Two-Band Safe Zone with verified WCAG AA contrast and wire cleanly into `SerialChatComposition.tsx`.
- [x] `part-1.json` (`PART 1/3`, linear EndCard, preserved `0:41` 12-frame `"22.00"` clue and VO), `part-2.json` ("Celah Pintu", Opsi B), and `part-3.json` ("Pukul 22.00", Finale twist) validate cleanly with `SerialPartSchema`, accompanied by `part-1..3-audio-cues.md`, 14 procedural WAV stems (`npm run sfx:serial`), and honest VO provenance.
- [x] Rendered PNG stills across Part 1, Part 2, and Part 3 are visually inspected (including L-shaped Safe Zone alignment check on Part 1 header/chat and key moments in Parts 2 & 3), and Full HD MP4 + `publish-manifest.json` renders succeed via `npm run render:serial`.
- [x] Full 6-stage `npm run verify` and `git diff --check` exit `0` uninterrupted with zero em dashes (`\u2014`).
- [x] State reconciliation completed (`BUNDLE-007.md` -> `DONE`, `BACKLOG.md`, `tasks/README.md`, `PROJECT_STATE.md`, `SESSION_HANDOFF.md`) and clean local commit created without pushing.

## 8. Verification Commands

```bash
npm run sfx:serial
npm run verify
npm run render:serial -- part-1 --with-stills
npm run render:serial -- part-2 --with-stills
npm run render:serial -- part-3 --with-stills
git diff --check
```

## 9. Rollback Considerations

All new Safe Zone bands are additive (`SAFE_BANDS`), keeping legacy `SAFE_ZONE` untouched. All serial changes stay isolated within `src/serial-chat/`, `src/schema/serial-chat.schema.ts`, `content/serials/`, `public/sfx/serial/`, and serial CLI scripts. Full rollback requires only reverting the bundle commit.
