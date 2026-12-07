---
description: "Creator Mode daily production workflow: turns raw topic ideas (unek-unek) into a validated, compliance-checked, watermarked 9:16 short-form MP4 video and upload caption draft without engineering BUNDLE overhead."
---

# Creator Mode: Daily Episode Production Workflow (`/create-episode`)

Use this workflow whenever the USER wants to **create a new social media / affiliate video episode** from a raw idea, product comparison, or educational note (instead of modifying the Reelcraft engine code).

Do NOT create a `BUNDLE-NNN.md` engineering task spec or modify `src/` engine files during Creator Mode.

---

## Step 1: Parse Brain-Dump & Lock Editorial Plan
From the user's raw idea ("unek-unek"), determine:
1. **Target Brand Pack (`brandId`):** Choose the matching registered pack from `src/brands/` (`editorial-paper`, `studio-slate`, etc.).
2. **Narrative Archetype:** Pick the best fit (`explainer-hook`, `vs-comparison`, or `spec-breakdown`) to prevent channel monotony.
3. **Funnel Stage & CTA:** Assign `tofu-education`, `mofu-comparison`, or `bofu-recommendation` plus a single clear CTA (`link-bio`, `keranjang-kuning`, `comment-keyword`, or `showcase`).
4. **Fact Check & Honesty:** If product specs, prices, or claims are mentioned, verify them against official sources or explicitly mark `productClaimsVerified: false` until the user confirms against the live PDP. Never invent prices, ratings, or exaggerated outcomes (`COMP-004`).

## Step 2: Draft Indonesian Hook, Script & Scene Plan
Write a crisp 25 to 45 second Indonesian script following `DESIGN.md` and `antislop-copywriting`:
- Zero em dashes (`\u2014`).
- Zero banned AI-slop hooks ("Di era digital saat ini...", "Tahukah kamu...", "Game changer!").
- Sharp 3-second opening friction/comparison hook (`<= 65` chars).
- Balanced pros/cons or honest caveat (`FUN-005`) on product episodes.
- Confirm the script and factual details briefly with the user (or proceed directly if the user asked for full autopilot draft).

## Step 3: Scaffold & Populate `episode.json`
1. Run:
   ```bash
   npm run new:episode -- <YYYY-MM-topic-slug> --brand=<brand-id> --archetype=<archetype>
   ```
2. Fill `content/episodes/<episode-id>/episode.json` with tight scene timing, varied `cameraMove` directions, beat-aligned `sfxOnEnter`, short mobile-friendly caption cues (`<= 42` chars per cue), and accurate `provenance`.

## Step 4: Audio & Visual Assets (Hybrid Support)
- **Human Voiceover (Recommended Default):** Share the clean narration script for the user to record (25 to 45 sec) into `content/episodes/<episode-id>/assets/vo.mp3` and set `provenance.voiceoverSource = "human"`.
- **Optional TTS Mode:** If the user asks for TTS, run:
  ```bash
  npm run tts -- <episode-id> --provider=edge-tts
  ```
  (or `--provider=elevenlabs` when `.env` is configured) and set `provenance.voiceoverSource = "tts"` and `provenance.ttsProvider`.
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
