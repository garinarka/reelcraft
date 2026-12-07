---
description: "Creator Mode daily production workflow: turns raw topic ideas (unek-unek) into a validated, compliance-checked, watermarked 9:16 short-form MP4 video and upload caption draft without engineering BUNDLE overhead."
---

# Creator Mode: Daily Episode Production Workflow (`/create-episode`)

Use this workflow whenever the USER wants to **create a new social media / affiliate video episode** from a raw idea, product comparison, or educational note (instead of modifying the Reelcraft engine code).

Do NOT create a `BUNDLE-NNN.md` engineering task spec or modify `src/` engine files during Creator Mode.

---

## Step 1: Parse Brain-Dump & Interactive Style Recommendation
From the user's raw idea ("unek-unek"), analyze the best creative fit and **present an interactive choice** (using multiple-choice options when available, always marking one `(Recommended)` option with a 1-sentence reason tailored to the user's topic):

1. **Visual Style (`visualStyle`):**
   - `neo-window`: Tactile Neo-Editorial Motion UI (top window bar with `@handle`, crisp bordered cards, steppers, diagonal slash wipe, interactive checklist CTA). Best for tutorials, step-by-step explainers, financial/AI concepts, and SaaS workflows.
   - `clean-showcase`: Centered Editorial Showcase (symmetric clean layout, progress dots, compact floating pill captions, comment-reply CTA). Best for product comparisons, curated gadget/skincare recommendations, and Link Bio showcases.
   - `punchy-kinetic`: High-Energy Kinetic & Pop-Out (accent-striped cards, bouncing step badges, bold 1 to 3 word captions, snappy cuts). Best for fast 15 to 25 second hooks, myth-busting, and ToFu reach growth.
2. **Brand Pack (`brandId`):** Recommend matching registered pack from `src/brands/` (`editorial-paper`, `studio-slate`, etc.).
3. **Narrative Archetype (`archetype`):** Recommend `explainer-hook`, `vs-comparison`, or `spec-breakdown`.
4. **Audio Mode:** Human VO (recommended for Shopee/TikTok AI compliance safety) vs TTS (`edge-tts` / `elevenlabs`).
5. **Fact Check & Honesty:** Verify product specs/prices against official sources or explicitly mark `productClaimsVerified: false` until the user confirms against the live PDP (`COMP-004`).

Wait for the user's quick pick (unless they explicitly specified style, brand, and audio mode upfront in their prompt).

## Step 2: Draft Indonesian Hook, Script & Scene Plan
Write a crisp 25 to 45 second Indonesian script following `DESIGN.md` and `antislop-copywriting`:
- Zero em dashes (`\u2014`).
- Zero banned AI-slop hooks ("Di era digital saat ini...", "Tahukah kamu...", "Game changer!").
- Sharp 3-second opening friction/comparison hook (`<= 65` chars).
- Balanced pros/cons or honest caveat (`FUN-005`) on product episodes.

## Step 3: Scaffold & Populate `episode.json`
1. Run:
   ```bash
   npm run new:episode -- <YYYY-MM-topic-slug> --brand=<brand-id> --archetype=<archetype> --style=<visual-style>
   ```
2. Fill `content/episodes/<episode-id>/episode.json` with tight scene timing, varied `cameraMove` directions, beat-aligned `sfxOnEnter`, short mobile-friendly caption cues (`<= 42` chars per cue, targeting 2 to 4 words for compact pills), and accurate `provenance`.

## Step 4: Audio, Caption Sync & Visual Assets (Hybrid Support)
- **Human Voiceover (Recommended Default):** Share the clean narration script for the user to record (25 to 45 sec) into `content/episodes/<episode-id>/assets/vo.mp3` and set `provenance.voiceoverSource = "human"`.
  - If you have an `.srt` or `.vtt` transcript (from CapCut, Premiere, or Whisper), sync it cleanly into word-timed mobile chunks (`captions.json`) with:
    ```bash
    npm run captions:sync -- <episode-id> --from=<path.srt|path.vtt>
    ```
    Then point `episode.json` `"captions"` to `{ "source": "file", "file": "captions.json" }`.
- **Optional TTS Mode:** If the user asks for TTS, run:
  ```bash
  npm run tts -- <episode-id> --provider=edge-tts
  ```
  (or `--provider=elevenlabs` when `.env` is configured). With `edge-tts`, Reelcraft automatically generates both `assets/vo.mp3` and synced `captions.json` in one pass. Set `provenance.voiceoverSource = "tts"`, `provenance.ttsProvider`, and `"captions": { "source": "file", "file": "captions.json" }`.
- **Auto-Audio Duration Sync:** During `npm run studio` and `npm run render`, `calculateMetadata` automatically probes the real duration of `assets/vo.mp3` and extends the final content scene (+ `0.3s` breathing room) whenever the recording runs longer than planned scene durations, so voiceover audio is never cut off mid-sentence.
- **Hybrid Real Media:** If the user provides product photos, screenshots, or short hands-on B-roll clips in `assets/`, wire them into scene `media` slots (`fit: "contain"` for product cutouts, `muted: true` for B-roll).

## Step 5: Validate Before Rendering
Run:
```bash
npm run validate:episode -- <episode-id>
```
Resolve any schema, missing-asset, caption overlap, or em-dash errors before continuing.

## Step 6: Render Clean MP4 & Publish Manifest
Run:
```bash
npm run render -- <episode-id>
```
This outputs:
- `out/<episode-id>/<episode-id>.mp4` (clean 9:16 H.264/AAC, `SafeZoneOverlay` forced off, first-party `CreatorWatermark` enabled per Brand Pack)
- `out/<episode-id>/publish-manifest.json`

## Step 7: Deliver Ready-to-Post Package to User
Present to the user:
1. Direct file paths to the rendered `.mp4` and `publish-manifest.json`.
2. Clear compliance status from `publish-manifest.json`:
   - Whether **Shopee Video AI-Generated Inform** toggle MUST be switched ON (`shopeeAiToggleRequired`).
   - Whether any unverified product claim warning remains.
3. A ready-to-copy natural Indonesian social post caption (TikTok / IG Reels / YouTube Shorts / Shopee Video) with honest affiliate disclosure (`#afiliasi`) and zero em dashes.
4. Optional reminder that the user can preview/tweak visually via `npm run studio`.
