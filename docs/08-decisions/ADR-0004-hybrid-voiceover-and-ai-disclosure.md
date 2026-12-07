# ADR-0004: Hybrid Voiceover Pipeline and Mandatory AI Disclosure Provenance

**Status:** ACCEPTED
**Authority Level:** 4
**Decision Type:** Architecture Decision Record
**Baseline:** Phase 0

---

## 1. Context

Voiceover quality and provenance are critical both for viewer retention and for platform compliance. Shopee Video imposes up to 12 penalty points and content takedowns for failing to enable the **AI-Generated Inform** toggle on synthetic AI voiceovers, and certain affiliate campaigns restrict commissions on AI-labeled videos. At the same time, creators sometimes need fast TTS workflows for faceless testing or multi-account scaling.

## 2. Decision Drivers

- Human-confirmed requirement for a **Hybrid & Flexible VO** baseline (`FR-015`);
- Strict compliance with Shopee Video, TikTok, and YouTube AI disclosure rules (`COMP-003`);
- Rp 0 fixed cost baseline (supporting local human audio recordings and zero-cost local/CLI TTS before optional paid ElevenLabs);
- Clean, audible voiceover mixing with BGM ducking and synchronized dynamic captions (`FR-016`, `FR-017`).

## 3. Considered Options

### Option A: Hybrid Audio Architecture With Explicit Provenance Record
Treat local audio files (`.wav`/`.mp3`/`.m4a`) as the canonical input to Remotion regardless of origin, prioritize Human VO as the default compliance-safe workflow, provide a clean pluggable `TtsAdapter` CLI hook for optional TTS generation, and enforce a mandatory `provenance` block in `episode.json` that automatically computes `shopeeAiToggleRequired` in `publish-manifest.json`.
- **Advantages:** Zero vendor lock-in; Rp 0 baseline; protects account health via automated disclosure reminders; supports seamless upgrade to ElevenLabs or local TTS later.
- **Disadvantages:** Requires the creator to declare provenance truthfully in `episode.json`.

### Option B: Hardwired Cloud TTS Pipeline (ElevenLabs Only)
- **Advantages:** Fast automated voice synthesis.
- **Disadvantages:** Ongoing monthly cost, forces AI-generated status on every video (hurting Shopee Affiliate flexibility), and blocks creators who prefer natural human narration.

## 4. Decision

Adopt **Option A**: a **Hybrid Audio Pipeline** treating local audio files as canonical Remotion inputs, supporting Human VO first plus an optional pluggable CLI `TtsAdapter` interface, backed by mandatory `provenance` metadata and automated `PublishManifest` disclosure flags.

## 5. Rationale

Decoupling audio generation from the Remotion render engine keeps rendering 100% offline, deterministic, and free of API failures during encoding, while mandatory provenance tracking turns platform compliance from easy-to-forget tribal knowledge into an enforced pipeline output.

## 6. Consequences

### Positive
- Creators can record natural human VO on day one at Rp 0 with zero AI disclosure penalty risk.
- Faceless TTS workflows remain one CLI adapter away without changing any Remotion composition.
- Every rendered `.mp4` comes with a clear `publish-manifest.json` stating exact platform disclosure obligations.

### Negative / Trade-offs
- Word-level caption timing for Human VO requires either structured cue authoring or a future local forced-alignment/Whisper helper (planned in V1).

## 7. Constraints and Guardrails

- Remotion render components MUST NEVER call live TTS APIs during frame rendering. Audio synthesis happens strictly as a pre-render CLI step writing local audio files into `content/episodes/<id>/assets/`.
- API keys for optional cloud TTS providers MUST be loaded exclusively from git-ignored `.env` files (`NFR-005`).
- `provenance.voiceoverSource` is a mandatory schema field with no silent default hiding TTS usage.

## 8. Verification

- Unit tests in `tests/` verify `manifest.ts` correctly sets `shopeeAiToggleRequired = true` for `tts`, `hybrid`, and `ai-assisted` visual episodes, and `false` only when `voiceoverSource === 'human'` and `visualSource !== 'ai-assisted'`.
