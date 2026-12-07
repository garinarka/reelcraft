---
task_id: BUNDLE-006
status: DONE
priority: P1
phase: Phase 4.1 - Serial Chat Thriller Engine & Part 1 ("Dua Aku")
included_backlog_ids:
  - SERIAL-001
  - SERIAL-002
  - SERIAL-003
---

# Task BUNDLE-006

## 1. Objective

Build a reusable vertical 9:16 (`1080x1920`, `30fps`) Remotion serial chat-thriller module inside Reelcraft and execute **Part 1/5 ("Dua Aku")** of *"Notifikasi dari Nomor Sendiri"* cleanly, delivering:

1. **Canonical Serial Chat Schema & Part 1 Scene JSON (`SERIAL-001`):**
   - Zod contract (`src/schema/serial-chat.schema.ts`) supporting the exact Section 5 scene JSON structure (`part`, `fps`, `width`, `height`, `clock`, `scenes` covering `notification`, `chat`, `blackout`, `voicenote`, `videocall`, `operator_app`, `countdown`, `endcard`) plus optional narration/subtitle cues, visual cues, door-voice overlays, and provenance metadata.
   - Validated Part 1 data file at `content/serials/notifikasi-nomor-sendiri/part-1.json` preserving every dialogue line, message sequence, clock value (`21.47`), and the exact 12-frame `"22.00"` window reflection clue at `0:41`.
2. **Remotion Serial Chat Components & Composition (`SERIAL-002`):**
   - Reusable, deterministic Remotion primitives under `src/serial-chat/`: `ChatBubble`, `TypingIndicator`, `GlitchOverlay` (using Remotion `random(seed)`), `PhoneShakeStage`, `ClockHud` (monospace `JetBrains Mono`), `WordSubtitle` (word-by-word highlight), `RoomBackdrop` (stylized dark noir vector kos bedroom + grey striped shirt + night window 12-frame `"22.00"` reflection), plus per-scene renderers and `SerialChatComposition`.
   - Registered `<Composition id="SerialChatPart" />` in `src/Root.tsx` alongside existing `ReelcraftEpisode` (zero regression on existing archetypes).
   - Dedicated local render CLI `scripts/render-serial.ts` (`npm run render:serial`) outputting clean `.mp4` (SafeZoneOverlay forced `false`) and honest `publish-manifest.json`.
3. **SFX, Drone Music Cue Sheet & Procedural Audio Stems (`SERIAL-003`):**
   - Complete timestamped SFX and music cue sheet at `content/serials/notifikasi-nomor-sendiri/part-1-audio-cues.md`.
   - Deterministic procedural WAV generator `scripts/generate-serial-sfx.ts` (`npm run sfx:serial`) creating original thriller audio stems (`vibrate.wav`, `notif.wav`, `lamp-off.wav`, `glitch.wav`, `knock.wav`, `breath.wav`, `drone-p1.wav`) under `public/sfx/serial/` wired directly into `SerialChatAudio` so Studio previews and MP4 renders have timed sound design out of the box (while remaining swappable for custom audio/human VO).

## 2. Authoritative References

- **Requirements:** `FR-001`, `FR-002`, `FR-008`, `FR-009`, `FR-010`, `FR-011`, `FR-012`, `FR-015`, `FR-017`, `FR-018`, `FR-019`, `NFR-003`, `NFR-004`
- **Compliance Rules:** `COMP-001`, `COMP-003`, `COMP-005`, `COMP-006`, `COMP-007`
- **Accepted ADRs:** `ADR-0001`, `ADR-0002`, `ADR-0004`, `ADR-0005`, `ADR-0006`
- **Design & Governance:** `DESIGN.md`, `docs/05-motion-system/BANGMOTION_REMOTION_SPEC.md`, `docs/06-quality/RENDER_AND_QA_BASELINE.md`

## 3. Selected Skills

- `antislop` (Mode: **DURING** - user confirmed), `antislop-ui`, `antislop-human`, `antislop-code` (`~/.gemini/config/skills/`):
  - Exact script palette (`#0B0D12`, `#1E2330`, `#2B6CFF`, `#22D3EE`, `#FF3B4E`, `#F5F7FA`) verified via WCAG AA contrast math (outgoing `#F5F7FA` on `#2B6CFF` = `4.17:1`, enforced strictly at large display/bubble sizes `>= 36px` bold to pass AA large `>= 3.0:1`; all body/labels on `#0B0D12` or `#1E2330` pass `>= 7.0:1`).
  - Zero decorative AI glow-everywhere, zero generic emoji, purposeful thriller motion choreography, zero em dashes (`\u2014`), and concise domain-only code comments.

## 4. Scope & Exclusions

### In Scope
1. `src/schema/serial-chat.schema.ts` + export in `src/schema/index.ts`.
2. `content/serials/notifikasi-nomor-sendiri/part-1.json` (55 seconds, 30 fps, 1650 frames, clock `21.47`, exact Part 1 dialogue and message ordering, exact 12-frame `"22.00"` window reflection at `0:41` / frames `1230..1241`).
3. `content/serials/notifikasi-nomor-sendiri/part-1-audio-cues.md` (full SFX + non-melodic drone cue table with seconds and frame indices, plus caption/distribution metadata from script Section 6 without em dashes).
4. `src/serial-chat/` modular Remotion components:
   - `theme.ts` (palette constants, typography stacks via `BRAND_FONT_STACKS.inter` and `BRAND_FONT_STACKS.jetBrainsMono`, Safe Zone coordinates inside Reelcraft Universal Safe Zone `x: 64..920, y: 240..1440` which strictly satisfies the script's 150px top / 320px bottom minimum).
   - `components/ChatBubble.tsx`
   - `components/TypingIndicator.tsx`
   - `components/GlitchOverlay.tsx` (deterministic `random(seed)` RGB cyan/red split)
   - `components/PhoneShakeStage.tsx` (vibration + slow drift + progressive vignette)
   - `components/ClockHud.tsx` (monospace `tabular-nums` clock `21.47`)
   - `components/WordSubtitle.tsx` (word-by-word highlighted subtitle above bottom Safe Zone)
   - `components/RoomBackdrop.tsx` (dark noir kos bedroom SVG with grey striped shirt, bedside lamp toggle, window reflection `"22.00"` 12-frame Easter egg, and optional image/video override slot)
   - `components/SerialChatAudio.tsx` (synchronized drone + SFX + optional VO track)
   - `scenes/NotificationScene.tsx`, `scenes/ChatScene.tsx`, `scenes/CountdownScene.tsx`, `scenes/BlackoutScene.tsx`, `scenes/WindowClueScene.tsx`, `scenes/EndCardScene.tsx`
   - `SerialChatComposition.tsx`
5. `src/Root.tsx` registration of `SerialChatPart` alongside `ReelcraftEpisode`.
6. `scripts/generate-serial-sfx.ts` + generated original WAV stems in `public/sfx/serial/`.
7. `scripts/render-serial.ts` + `package.json` scripts (`sfx:serial`, `render:serial`).
8. `tests/serial-chat.test.ts` covering schema validation, Part 1 continuity invariants (clock `21.47`, dialogue order, 12-frame `"22.00"` window clue at frames `1230..1241`), deterministic glitch math, and zero em dashes.
9. Still-frame visual verification of all 6 Part 1 moments (hook, chat, countdown, blackout/glitch, `0:41` window clue frame 1235, cliffhanger/CTA) + clean 1080x1920 MP4 render smoke check.

### Out of Scope
- Parts 2, 3, 4, and 5 JSON scripts and bespoke Part 2-5 scenes (deferred to future requests; schema and reusable components are designed so Parts 2-5 drop in cleanly later).
- Changes to existing `ReelcraftEpisode` archetypes (`explainer-hook`, `vs-comparison`, `spec-breakdown`) or existing Brand Packs.
- Adding new external npm dependencies (uses existing Remotion `4.0.548`, `@remotion/google-fonts`, React 19, Zod `4.6.7`).

## 5. Allowed & Protected Paths

- **Allowed Paths (Create/Modify):**
  - `src/schema/serial-chat.schema.ts`, `src/schema/index.ts`
  - `src/serial-chat/**`
  - `src/Root.tsx`
  - `content/serials/notifikasi-nomor-sendiri/**`
  - `public/sfx/serial/**`
  - `scripts/generate-serial-sfx.ts`, `scripts/render-serial.ts`, `scripts/verify-stills.ts` (optional Part 1 still hook or standalone check)
  - `package.json`
  - `tests/serial-chat.test.ts`
  - `docs/10-planning/BACKLOG.md`, `docs/10-planning/tasks/BUNDLE-006.md`, `docs/10-planning/tasks/README.md`, `PROJECT_STATE.md`, `SESSION_HANDOFF.md`
- **Protected Paths:**
  - `AGENTS.md`, `DESIGN.md`, `docs/00-product/**`, `docs/02-domain/**`, `docs/08-decisions/**`, `docs/09-ai/**`
  - `src/archetypes/**`, `src/brands/editorial-paper.ts`, `src/brands/studio-slate.ts`

## 6. Dependencies, Assumptions & Trade-offs

- **Dependencies:** Zero new npm packages required. Reuses bundled `Inter` and `JetBrains Mono` from `src/brands/fonts.ts` and Remotion `4.0.548`.
- **Safe Zone Alignment:** Reelcraft Universal Safe Zone (`y: 240..1440`, `x: 64..920`) is stricter than the script minimum (`150px` top, `320px` bottom), guaranteeing zero UI overlap on TikTok, IG Reels, YouTube Shorts, and Shopee Video.
- **Bedroom & Character Visuals (R-23 Honesty):** For scenes featuring Rani in her kos room and frozen close-up (`p1-s2`, `p1-s5`), original dark noir geometric/SVG illustrations render deterministically in Remotion without unverified stock assets, and scenes support an optional `backgroundMedia` path if custom illustrations or live-action clips are supplied later.
- **Audio & Provenance:** Procedural WAV SFX and low drone provide complete offline-reproducible audio immediately. Voiceover narration/door voice is optional (user can drop recorded human VO or opt into `edge-tts` preview); `publish-manifest.json` accurately flags `shopeeAiToggleRequired` whenever synthetic VO or visuals are used.

## 7. Acceptance Criteria

- [x] `src/schema/serial-chat.schema.ts` validates Part 1 JSON cleanly and supports all 8 serial scene types from Section 5 (`notification`, `chat`, `blackout`, `voicenote`, `videocall`, `operator_app`, `countdown`, `endcard`).
- [x] `content/serials/notifikasi-nomor-sendiri/part-1.json` preserves exact Part 1 dialogues, message order, clock `21.47`, duration `55s` (`1650` frames at 30fps), and exact 12-frame `"22.00"` window reflection at `0:41` (`frames 1230..1241`).
- [x] Reusable components (`ChatBubble`, `TypingIndicator`, `GlitchOverlay` with `random(seed)`, `PhoneShakeStage`, `ClockHud`, `WordSubtitle`, `RoomBackdrop`) and all Part 1 scene components render cleanly inside Universal Safe Zone with verified WCAG AA contrast.
- [x] `content/serials/notifikasi-nomor-sendiri/part-1-audio-cues.md` documents every SFX and low-drone music cue with exact entry timestamps, and `public/sfx/serial/*.wav` stems generate deterministically via `npm run sfx:serial`.
- [x] `SerialChatPart` composition registers cleanly in `src/Root.tsx` with zero regression to `ReelcraftEpisode`, and `npm run render:serial -- part-1` renders a clean 1080x1920 30fps `.mp4` + `publish-manifest.json`.
- [x] Visual inspection of rendered Part 1 still frames confirms crisp typography, zero Safe Zone bleed, visible glitch effect, and subtle 12-frame `"22.00"` reflection at frame 1235.
- [x] `tests/serial-chat.test.ts` and full 6-stage `npm run verify` + `git diff --check` exit `0` uninterrupted with zero em dashes (`\u2014`).
- [x] State reconciliation completed (`BUNDLE-006.md` -> `DONE`, `BACKLOG.md`, `tasks/README.md`, `PROJECT_STATE.md`, `SESSION_HANDOFF.md`) and clean local commit created without pushing.

## 8. Verification Commands

```bash
npm run sfx:serial
npm run verify
npm run render:serial -- part-1
git diff --check
```

## 9. Rollback Considerations

All serial chat engine code is strictly isolated under `src/serial-chat/`, `src/schema/serial-chat.schema.ts`, `content/serials/`, and `public/sfx/serial/`, with a single `<Composition>` addition in `src/Root.tsx`. Full rollback requires only reverting the bundle commit.
