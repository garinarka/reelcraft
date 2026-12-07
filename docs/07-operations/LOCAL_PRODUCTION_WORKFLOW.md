# Reelcraft Local Production Workflow

**Status:** APPROVED (Phase 0 Baseline)
**Authority Level:** 5

---

## 1. Purpose

This operational runbook describes the exact end-to-end workflow for a solo creator (optionally paired with an AI agent) to go from a content idea to a clean, compliance-verified `.mp4` ready for TikTok, Instagram Reels, YouTube Shorts, and Shopee Video.

---

## 2. Environment Prerequisites

- **Runtime:** Node.js `>= 20` (verified on workstation: `v24.21.0`) and `npm`.
- **Video Encoding:** Remotion's bundled FFmpeg/FFprobe (zero manual FFmpeg compilation required; optional system `ffmpeg` only if running standalone audio normalization helpers).
- **Optional TTS Credentials:** Only needed if using a paid cloud TTS adapter (e.g., ElevenLabs). Stored strictly in local git-ignored `.env` copied from `.env.example`.

---

## 3. Step-by-Step Episode Production Loop (Target: 20 to 45 Minutes)

### Step 1: Topic, Funnel Stage & Fact Verification (5 to 10 min)
1. Pick one target `BrandPack` (`editorial-paper`, `studio-slate`, etc.) and one `funnelStage` (`tofu-education`, `mofu-comparison`, or `bofu-recommendation`).
2. Verify all facts, specs, prices, and limitations directly from official sources or product detail pages (PDP). Never rely on unverified AI memory for product prices or specs.
3. Choose the matching archetype (`explainer-hook`, `vs-comparison`, or `spec-breakdown`).

### Step 2: Scaffold Episode Folder (1 min)
Run:
```bash
npm run new:episode -- <episode-id> --brand=<brand-id> --archetype=<archetype>
```
This creates `content/episodes/<episode-id>/episode.json` and `assets/`.

### Step 3: Voiceover & Real Media Prep (5 to 15 min)
- **Track A - Human Voiceover (Recommended Default):**
  - Record clean Indonesian narration on phone or USB mic in a quiet room (25 to 50 seconds).
  - Save as `content/episodes/<episode-id>/assets/vo.mp3` (or `.wav`).
  - Set `provenance.voiceoverSource = "human"`.
- **Track B - Optional TTS Adapter:**
  - Draft narration text and run the configured TTS helper script (`npm run tts -- <episode-id>`).
  - Set `provenance.voiceoverSource = "tts"` and declare `provenance.ttsProvider`.
- **Visual Assets:**
  - Drop clean product photos, screenshots, or short hands-on B-roll `.mp4` clips into `assets/`.

### Step 4: Author `episode.json` & Caption Cues (5 to 10 min)
- Populate `hook`, `scenes`, `captions`, and `affiliateOffer` in `episode.json` (solo or assisted by an AI agent reading `EPISODE_CONTRACT.md` and `DESIGN.md`).
- Confirm `provenance.productClaimsVerified = true` after human fact-check.

### Step 5: Validate Before Preview (< 5 sec)
```bash
npm run validate:episode -- <episode-id>
```
Fix any schema, contrast, missing-asset, caption-overlap, or em-dash errors immediately.

### Step 6: Visual Preview with Safe Zone Check (3 to 5 min)
```bash
npm run studio
```
1. Open the target episode composition in Remotion Studio.
2. Turn ON `SafeZoneOverlay` and scrub through Hook, Mid-Scenes, and CTA End-Card.
3. Confirm crisp readability, zero HUD overlap, smooth spring timing, and tight audio/caption sync.

### Step 7: Local Clean Render (1 to 3 min)
```bash
npm run render -- <episode-id>
```
Outputs:
- `out/<episode-id>/<episode-id>.mp4` (clean `1080x1920`, watermark-free, SafeZone stripped)
- `out/<episode-id>/publish-manifest.json` (compliance summary + AI toggle flag)

### Step 8: Human Cross-Platform Publishing
Review `publish-manifest.json`, transfer the clean `.mp4` to mobile or upload natively via official creator portals:
- **TikTok:** Upload clean `.mp4`, attach Showcase/Keranjang Kuning if eligible (`>= 600` followers + KTP verified), add honest disclosure.
- **Shopee Video:** Upload clean `.mp4`, check `shopeeAiToggleRequired` in manifest and enable **AI-Generated Inform** if `true`, tag verified product.
- **Instagram Reels & YouTube Shorts:** Upload clean `.mp4`, pin comment / direct to structured Link Bio (Lynk.id / Linktree / Involve Asia).
