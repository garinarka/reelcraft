# Reelcraft Domain Model

**Status:** APPROVED (Phase 0 Baseline)
**Authority Level:** 3

---

## 1. Purpose

This document defines the canonical domain entities and relationships in Reelcraft. Every TypeScript interface, Zod schema, CLI command, and composition prop contract must use these exact concepts and terminology.

---

## 2. Core Entities

### 2.1 `BrandPack` (`DOM-BrandPack`)
Represents a single channel or niche visual identity. One Reelcraft repository may host many Brand Packs simultaneously.

Key attributes:
- `id`: Stable kebab-case identifier (e.g., `editorial-paper`, `studio-slate`).
- `displayName`: Human-readable name.
- `niche`: Target content vertical description.
- `channelHandle`: Optional handle tag rendered subtly in header or end-card (e.g., `@catatanfinansial`).
- `designDials`: Explicit `designVariance`, `motionIntensity`, and `visualDensity` integers.
- `colors`: Semantic palette (`canvas`, `surface`, `inkPrimary`, `inkSecondary`, `accentPrimary`, `accentSecondary`, `positive`, `danger`).
- `typography`: Font families (`displayFont`, `bodyFont`, `monoFont`).
- `motion`: Spring personality profile (`snappy`, `editorial`, `kinetic`) and default transition style.
- `atmosphere`: Background treatment (`matte`, `paper-grain`, `subtle-grid`, `editorial-gradient`).
- `defaultDisclosureLabel`: Default affiliate disclaimer string (e.g., `Tautan afiliasi`).

### 2.2 `Episode` (`DOM-Episode`)
The canonical unit of video production, stored as `content/episodes/<episode-id>/episode.json` alongside its local media assets.

Key attributes:
- `id`: Unique kebab-case slug (e.g., `2026-12-tws-200k-compare`).
- `brandId`: Foreign reference to an existing `BrandPack.id`.
- `archetype`: Selected composition archetype (`explainer-hook`, `vs-comparison`, `spec-breakdown`).
- `canvas`: Resolution (`1080x1920`), `fps` (`30` or `60`).
- `provenance`: Mandatory `ProvenanceRecord` declaring human vs AI sources.
- `hook`: Opening 0 to 3 second hook payload (headline, sub-label, optional accent visual).
- `scenes`: Ordered array of archetype-specific `SceneBeat` objects.
- `audio`: `AudioPlan` (voiceover track, optional BGM, SFX triggers).
- `captions`: Array of `CaptionCue` objects (or reference to local `captions.json`).
- `affiliateOffer`: `AffiliateOffer` metadata for CTA and disclosure rendering.

### 2.3 `SceneBeat` (`DOM-SceneBeat`)
A timed narrative unit inside an `Episode`. Beats are sequenced continuously inside a `CameraStage` rather than shown as isolated PowerPoint slides.

Key attributes:
- `id`: Local scene identifier.
- `durationSec`: Explicit beat duration (or derived from linked caption/audio cue timestamps).
- `cameraMove`: Spatial continuity directive (`push-in`, `pan-left`, `pan-right`, `pull-back`, `steady-drift`).
- `sfxOnEnter`: Optional sound effect cue (`whoosh`, `pop`, `tick`, `riser`, `none`).
- `media`: Optional `MediaSlot` referencing authentic local product image, screen recording, or B-roll clip.
- `payload`: Archetype-specific structured content (e.g., metric bar, comparison row, key takeaway, pros/cons list).

### 2.4 `AudioPlan` & `CaptionCue` (`DOM-Audio`)
- **`AudioPlan`**:
  - `voiceoverFile`: Relative path to local `.wav`/`.mp3`/`.m4a` voiceover file.
  - `voiceoverVolume`: Normalized gain (default `1.0`).
  - `bgmFile`: Optional relative path to royalty-free background music.
  - `bgmVolume`: Base volume (default `0.14`) and `duckedVolume` (default `0.06`) when speech is active.
- **`CaptionCue`**:
  - `startSec`, `endSec`: Precision timestamps in seconds.
  - `text`: Short display chunk (3 to 5 words max per beat).
  - `words`: Optional array of `{ word, startSec, endSec }` enabling word-level active highlight.

### 2.5 `ProvenanceRecord` (`DOM-Provenance`)
Compliance-critical audit metadata embedded inside every `Episode`.

Key attributes:
- `voiceoverSource`: `'human' | 'tts' | 'hybrid'`.
- `ttsProvider`: Optional string (e.g., `'edge-tts'`, `'elevenlabs'`) required when `voiceoverSource !== 'human'`.
- `visualSource`: `'code-motion' | 'hybrid-real-footage' | 'ai-assisted'`.
- `productClaimsVerified`: Boolean confirming human verification of specs, prices, and claims against official product listings.
- `notes`: Optional compliance note for the creator.

### 2.6 `AffiliateOffer` (`DOM-AffiliateOffer`)
Metadata governing how an episode bridges education to conversion without violating platform rules.

Key attributes:
- `funnelStage`: `'tofu-education' | 'mofu-comparison' | 'bofu-recommendation'`.
- `ctaType`: `'link-bio' | 'keranjang-kuning' | 'comment-keyword' | 'showcase' | 'none'`.
- `ctaHeadline`: Short actionable closing prompt (e.g., `Cek daftar rekomendasi di Link Bio`).
- `ctaSubtext`: Supporting clarity (e.g., `Kategori: TWS & Audio Pilihan`).
- `disclosureText`: Explicit affiliate transparency label (default inherited from Brand Pack).
- `referenceProductName`: Name of the discussed product/category (never raw unverified tracking URLs baked onto video frames).

### 2.7 `PublishManifest` (`DOM-PublishManifest`)
Generated alongside every rendered `.mp4` inside `out/<episode-id>/publish-manifest.json`.

Key attributes:
- `episodeId`, `brandId`, `archetype`, `renderedAt`.
- `videoPath`, `durationSec`, `resolution`, `fps`, `fileSizeBytes`.
- `provenance`: Snapshot of the episode's `ProvenanceRecord`.
- `complianceChecklist`: Derived platform action flags:
  - `shopeeAiToggleRequired`: Boolean (`true` if TTS or AI-assisted visuals used).
  - `tiktokSyntheticMediaNote`: Guidance string based on provenance.
  - `watermarkCheck`: `'clean-local-render'`.
  - `affiliateDisclosureIncluded`: Boolean.

---

## 3. Entity Relationships

```text
BrandPack (1) <--- references --- (N) Episode
                                      |
                                      +--- (1) ProvenanceRecord
                                      +--- (1) AudioPlan
                                      +--- (N) SceneBeat ---> (0..1) MediaSlot
                                      +--- (N) CaptionCue
                                      +--- (1) AffiliateOffer
                                      |
                                  [CLI Render]
                                      |
                                      v
                           Rendered .mp4 + PublishManifest
```
