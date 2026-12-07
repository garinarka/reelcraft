---
task_id: BUNDLE-005
status: DONE
priority: P1
phase: Phase 3.6 - Production Readiness Polish (Google Fonts, Auto-Audio/Subtitle Sync & Clean CLI)
included_backlog_ids:
  - POLISH-001
  - POLISH-002
  - POLISH-003
---

# Task BUNDLE-005

## 1. Objective

Close the final three production-readiness gaps before real daily content publishing (`v0.3.0`):

1. **Real Brand Typography (`POLISH-001`):** Bundle and load authentic Google Fonts (`Fraunces`, `Plus Jakarta Sans`, `Space Grotesk`, `Inter`, `JetBrains Mono`) via `@remotion/google-fonts@4.0.548` so Remotion renders true `DESIGN.md` typography instead of Linux system fallback fonts.
2. **Auto-Audio Duration & SRT/VTT Caption Sync (`POLISH-002`):** Automatically read real voiceover file duration in `calculateMetadata` so recorded or synthesized speech is never cut off mid-sentence, build a pure `.srt`/`.vtt` -> `CaptionCue[]` word-chunk parser (`npm run captions:sync`), and upgrade `edge-tts` adapter to auto-generate synced `captions.json` alongside `assets/vo.mp3`.
3. **Zero Remotion CLI Warnings (`POLISH-003`):** Pin `zod` to exact `4.6.7` (matching Remotion `4.0.548`) so `remotion studio`, `remotion still`, and CLI renders run with zero version-mismatch banners.

## 2. Authoritative References

- **Requirements:** `FR-002`, `FR-004`, `FR-015`, `FR-017`, `FR-022`, `NFR-003`, `NFR-004`
- **Accepted ADRs:** `ADR-0001`, `ADR-0003`, `ADR-0004`, `ADR-0005`, `ADR-0007`
- **Specs:** `DESIGN.md`, `docs/03-architecture/ENGINE_ARCHITECTURE.md`, `docs/04-content-schema/EPISODE_CONTRACT.md`, `.agents/workflows/create-episode.md`

## 3. Selected Skills

- `antislop` + `antislop-ui` + `antislop-code` (`~/.gemini/config/skills/`): Authentic editorial typography loading, zero em dashes (including automatic sanitization/rejection in subtitle parser), and domain-only code comments.
- `security-audit` (`~/.gemini/config/skills/`): Safe path validation in `scripts/sync-captions.ts`.

## 4. Scope & Exclusions

### In Scope
1. **Real Brand Fonts (`POLISH-001`):**
   - Add Tier A `@remotion/google-fonts` pinned to exact `4.0.548` (approved in `AI_CONSTITUTION.md` Section 7).
   - Create `src/brands/fonts.ts` loading `Fraunces`, `Plus Jakarta Sans`, `Space Grotesk`, `Inter`, and `JetBrains Mono` cleanly inside browser/Remotion runtime (guarded cleanly for Node Vitest tests) and exporting canonical loaded `fontFamily` strings.
   - Wire loaded families cleanly into `editorial-paper.ts`, `studio-slate.ts`, and `BrandContext.tsx`.
2. **Auto-Audio Duration & SRT/VTT Caption Sync (`POLISH-002`):**
   - Extend `buildEpisodeTimeline(episode, audioDurationSec?)` in `src/motion/timeline.ts` so when real `audioDurationSec` exceeds planned scene durations, the final content scene automatically absorbs the extra duration (+ `0.3s` breathing room) so VO audio is never truncated.
   - Update `src/Root.tsx` `calculateMetadata` to measure real duration of `episode.audio.voiceoverFile` via `@remotion/media-utils` (`getAudioDurationInSeconds`) when present and pass `audioDurationSec` cleanly to `ReelcraftEpisode`.
   - Implement `src/schema/subtitle-parser.ts`: pure `.srt` and `.vtt` parser splitting phrases into crisp 2 to 4 word mobile caption chunks (`<= 42` chars), computing smooth word-level `words[]` timings, normalizing em dashes (`\u2014` -> ` - `), and guaranteeing monotonic non-overlapping `CaptionCue[]` validated by `CaptionCueListSchema`.
   - Upgrade `scripts/tts/edge-tts.adapter.ts` to generate `--write-subtitles` `.vtt` alongside `.mp3` and parse synced `CaptionCue[]` automatically; update `scripts/tts-generate.ts` to write `captions.json` directly into the episode folder when cues are returned.
   - Add `scripts/sync-captions.ts` (`npm run captions:sync -- <episode-id> --from=<path.srt|path.vtt>`) to convert any Human VO `.srt`/`.vtt` file into validated `content/episodes/<id>/captions.json`.
   - Update `.agents/workflows/create-episode.md` to document `npm run captions:sync` and automatic `edge-tts` `captions.json` generation.
3. **Zod `4.6.7` Alignment & Clean CLI (`POLISH-003`):**
   - Pin `"zod": "4.6.7"` in `package.json` and update any Zod v3-only API calls cleanly (`code: 'custom'`, `z.iso.datetime()`).
   - Add `tests/subtitle-parser.test.ts` and extend `tests/timeline.test.ts` for `audioDurationSec` auto-extension.
   - Verify `npx remotion still` emits zero version-mismatch warnings and visually inspect rendered PNG stills to confirm real Google Fonts (`Fraunces`, `Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono`) render cleanly!

### Out of Scope
- Local Whisper binary installation / model downloads (remains V1 `V1-001`; `npm run captions:sync` already accepts Whisper `.srt`/`.vtt` outputs cleanly!).
- Bundling third-party copyrighted BGM tracks into Git.

## 5. Allowed & Protected Paths

- **Allowed Paths (Create/Modify):**
  - `package.json`, `package-lock.json`
  - `src/brands/fonts.ts`, `src/brands/editorial-paper.ts`, `src/brands/studio-slate.ts`, `src/brands/BrandContext.tsx`
  - `src/schema/**`, `src/compliance/manifest.ts`, `src/motion/timeline.ts`, `src/archetypes/ReelcraftEpisode.tsx`, `src/Root.tsx`
  - `scripts/tts/edge-tts.adapter.ts`, `scripts/tts-generate.ts`, `scripts/sync-captions.ts`
  - `tests/**`
  - `.agents/workflows/create-episode.md`, `docs/10-planning/BACKLOG.md`, `docs/10-planning/tasks/BUNDLE-005.md`, `docs/10-planning/tasks/README.md`, `PROJECT_STATE.md`, `SESSION_HANDOFF.md`
- **Protected Paths:**
  - `AGENTS.md`, `DESIGN.md`, `docs/00-product/**`, `docs/02-domain/**`, `docs/08-decisions/**`, `docs/09-ai/**`

## 6. Dependencies, Assumptions & Trade-offs

- **Dependencies:** Adds Tier A `@remotion/google-fonts@4.0.548` (approved in `AI_CONSTITUTION.md` Section 7) and aligns existing Tier A `zod` to exact `4.6.7`.
- **Network Requirement for Google Fonts:** `@remotion/google-fonts` fetches WOFF2 subsets cleanly during Chromium render (local workstation has internet access). Node Vitest unit tests guard browser font loading so `npm run test` remains 100% offline and instant.

## 7. Acceptance Criteria

- [x] `@remotion/google-fonts@4.0.548` and `zod@4.6.7` install cleanly with zero peer conflicts.
- [x] `src/brands/fonts.ts` loads `Fraunces`, `Plus Jakarta Sans`, `Space Grotesk`, `Inter`, and `JetBrains Mono`; visually inspected PNG stills confirm real fonts render cleanly without fallback.
- [x] `buildEpisodeTimeline` extends duration cleanly when `audioDurationSec` exceeds planned duration so VO is never truncated; `src/Root.tsx` probes real VO duration via `getAudioDurationInSeconds`.
- [x] `src/schema/subtitle-parser.ts` parses both `.srt` and `.vtt` into valid 2 to 4 word `CaptionCue[]` with word timings and zero em dashes, covered by `tests/subtitle-parser.test.ts`.
- [x] `scripts/sync-captions.ts` (`npm run captions:sync`) and upgraded `edge-tts.adapter.ts` + `tts-generate.ts` work cleanly and are documented in `.agents/workflows/create-episode.md`.
- [x] `npx remotion still` runs with ZERO version-mismatch warnings.
- [x] Full 6-stage `npm run verify` and `git diff --check` exit `0` uninterrupted.
- [x] State reconciliation completed (`BUNDLE-005.md` -> `DONE`, `BACKLOG.md`, `tasks/README.md`, `PROJECT_STATE.md`, `SESSION_HANDOFF.md`) and clean modular signed commits created locally without pushing.

## 8. Verification Commands

```bash
npm run verify
npx remotion still src/index.ts ReelcraftEpisode out/qa-inspect/font-check.png --frame=24
git diff --check
```

## 9. Rollback Considerations

Font loading, subtitle parsing, and `audioDurationSec` extension are cleanly isolated modules; rollback is straightforward via `git revert`.
