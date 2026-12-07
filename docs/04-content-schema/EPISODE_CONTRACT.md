# Reelcraft Canonical Episode & Brand Pack Contract

**Status:** APPROVED (Phase 0 Baseline)
**Authority Level:** 5

---

## 1. Purpose

This document defines the exact JSON data contract (`EPISODE_CONTRACT`) shared between human creators, AI scripting agents, validation scripts, and the Remotion rendering engine. All episode data must conform strictly to the Zod schemas specified here (`ADR-0005`).

---

## 2. Episode Folder Layout

Every episode is self-contained inside `content/episodes/<episode-id>/`:

```text
content/episodes/2026-12-tws-200k-compare/
├── episode.json            # Required: Canonical Episode contract
├── captions.json           # Optional: Externalized word-level caption cues
└── assets/
    ├── vo.mp3              # Required (unless audio.voiceoverFile is null for music-only)
    ├── product-a.png       # Optional: Clean product visual or screenshot
    ├── product-b.png       # Optional: Second product visual for comparison
    └── broll-unbox.mp4     # Optional: User-shot hands-on clip or screen recording
```

Naming convention for `<episode-id>`: lowercase kebab-case `YYYY-MM-<short-topic-slug>` (regex: `^[a-z0-9]+(?:-[a-z0-9]+)*$`).

---

## 3. Canonical `episode.json` Structure

```json
{
  "schemaVersion": "1.0",
  "id": "2026-12-tws-200k-compare",
  "brandId": "studio-slate",
  "archetype": "vs-comparison",
  "visualStyle": "clean-showcase",
  "canvas": {
    "width": 1080,
    "height": 1920,
    "fps": 30
  },
  "provenance": {
    "voiceoverSource": "human",
    "ttsProvider": null,
    "visualSource": "hybrid-real-footage",
    "productClaimsVerified": true,
    "notes": "Spek diverifikasi dari official store halaman PDP."
  },
  "hook": {
    "durationSec": 3.0,
    "kicker": "KOMPARASI TWS 200 RIBUAN",
    "headline": "Jangan salah pilih di 1 spek ini",
    "highlightWord": "1 spek",
    "sfxOnEnter": "riser"
  },
  "scenes": [
    {
      "id": "battery-compare",
      "kind": "comparison-row",
      "durationSec": 5.5,
      "cameraMove": "push-in",
      "sfxOnEnter": "whoosh",
      "payload": {
        "criterion": "Daya Tahan Baterai",
        "left": { "label": "TWS Alpha", "valueText": "28 Jam", "score": 70 },
        "right": { "label": "TWS Beta", "valueText": "40 Jam", "score": 95 },
        "winner": "right"
      }
    }
  ],
  "audio": {
    "voiceoverFile": "assets/vo.mp3",
    "voiceoverVolume": 1.0,
    "bgmFile": "public/bgm/clean-tech-pulse.mp3",
    "bgmVolume": 0.14,
    "bgmDuckedVolume": 0.05
  },
  "captions": {
    "source": "inline",
    "cues": [
      {
        "startSec": 0.0,
        "endSec": 1.6,
        "text": "Banyak orang beli TWS 200 ribuan",
        "words": [
          { "word": "Banyak", "startSec": 0.0, "endSec": 0.3 },
          { "word": "orang", "startSec": 0.3, "endSec": 0.55 },
          { "word": "beli", "startSec": 0.55, "endSec": 0.8 },
          { "word": "TWS", "startSec": 0.8, "endSec": 1.1 },
          { "word": "200", "startSec": 1.1, "endSec": 1.3 },
          { "word": "ribuan", "startSec": 1.3, "endSec": 1.6 }
        ]
      }
    ]
  },
  "affiliateOffer": {
    "funnelStage": "mofu-comparison",
    "ctaType": "link-bio",
    "ctaDurationSec": 3.5,
    "ctaHeadline": "Cek daftar TWS pilihan di Link Bio",
    "ctaSubtext": "Kategori: Audio & Gadget",
    "disclosureText": "Tautan afiliasi",
    "referenceProductName": "TWS Alpha vs TWS Beta"
  }
}
```

---

## 4. Strict Validation Invariants (Enforced by Zod & Validator CLI)

1. **Schema Version Lock:** `schemaVersion` must equal `"1.0"` (breaking contract updates require bumping schema version and documenting migration).
2. **Valid Brand Reference:** `brandId` must exist in the registered `BrandPack` registry.
3. **Provenance Consistency:**
   - If `provenance.voiceoverSource` is `'tts'` or `'hybrid'`, `provenance.ttsProvider` MUST be a non-empty string.
   - If `affiliateOffer.ctaType !== 'none'`, `provenance.productClaimsVerified` MUST be explicitly `true` before production render (validator warns or blocks unverified claims).
4. **Duration & Anti-Still-Frame Limits:**
   - `hook.durationSec` must be between `1.5` and `4.0` seconds (`FUN-002`).
   - Total episode duration must be between `10` and `90` seconds (short-form vertical guardrail; warnings issued above 60s).
   - No single scene may exceed `12.0` seconds without internal sub-beat progression.
5. **Copy Hygiene (`FR-009`, `COMP-007`):**
   - Recursive scan over all text fields (`hook`, `scenes`, `captions`, `affiliateOffer`) MUST reject any occurrence of the em dash character (`\u2014`).
   - `hook.headline` must be `<= 65` characters to protect mobile readability.
   - Each `CaptionCue.text` must be `<= 42` characters (targeting 3 to 5 words per beat).
6. **File Integrity (`FR-008`):**
   - Every referenced `voiceoverFile`, `bgmFile`, and `media.file` must exist on disk and resolve safely within the repository (rejecting path traversal `..` outside allowed roots).
7. **Caption Timing Monotonicity:**
   - For every caption cue, `endSec > startSec`, and consecutive cues must not overlap negatively (`cues[i].startSec >= cues[i-1].endSec - 0.05`).

---

## 5. Archetype Scene Payload Variants

To guarantee strict type safety per archetype, `scenes` uses a discriminated union on `kind`:

- **`explainer-hook` supports:**
  - `concept-beat`: `{ kicker, title, body, highlightStat?, icon? }`
  - `stat-callout`: `{ label, value, unit?, comparisonNote?, barPercent? }`
  - `bridge-solution`: `{ problemSummary, solutionLabel, keyPoints: string[] }`
- **`vs-comparison` supports:**
  - `comparison-row`: `{ criterion, left: { label, valueText, score }, right: { label, valueText, score }, winner: 'left' | 'right' | 'tie' }`
  - `verdict-split`: `{ leftBestFor, rightBestFor, honestCaveat }`
- **`spec-breakdown` supports:**
  - `feature-spotlight`: `{ featureTag, headline, metricText?, detail }`
  - `pros-cons`: `{ pros: string[], cons: string[], whoShouldSkip }`
- **All archetypes support optional `media` attachment on any scene:**
  - `media?: { type: 'image' | 'video', file: string, fit: 'contain' | 'cover', startFromSec?: number, muted?: boolean, captionLabel?: string }`
