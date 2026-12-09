# Reelcraft Implementation Backlog

**Status:** APPROVED (Phase 0 Baseline)
**Authority Level:** 5 - Implementation Planning
**Planning Model:** Controlled rolling-wave backlog
**Execution Authority:** None (requires an explicitly approved `READY` task specification in `docs/10-planning/tasks/`)

---

## 1. Workstream Prefixes

- `DOC`: Phase 0 governance and specification baseline
- `FOUND`: Repository, TypeScript, Remotion, lint, and test foundation
- `SCHEMA`: Zod contracts, validation, contrast, and compliance manifest logic
- `BRAND`: Multi-niche Brand Pack registry and reference packs
- `MOTION`: BangMotion x Remotion primitives and Safe Zone system
- `ARCH`: Narrative composition archetypes
- `AUDIO`: Hybrid voiceover mixing, BGM ducking, SFX, dynamic captions, and optional TTS adapter
- `CLI`: Local episode scaffolding, validation, still-frame QA, and MP4 rendering scripts
- `QA`: Sample episodes, visual smoke checks, and MVP readiness verification
- `STYLE`: Orthogonal visual style presets and zero-overflow containment
- `POLISH`: Production-readiness polish (real typography, audio/subtitle sync, CLI hygiene)
- `SERIAL`: Vertical 9:16 serialized chat-thriller Remotion compositions and procedural audio stems

## 2. Backlog States

- `PLANNED`: Identified in roadmap, not yet elaborated into a task spec
- `ELABORATING`: Currently being detailed into a task spec
- `TASKED`: Included in a `DRAFT` or `READY` task specification
- `COMPLETE`: Verified done and reconciled
- `DEFERRED`: Intentionally postponed to V1 or later

## 3. Priority Classes

- `P0`: Foundational or release-blocking MVP work
- `P1`: Core MVP capability
- `P2`: Early V1 enhancement (post-MVP)

---

## 4. Ordered Backlog Index

| ID | Phase | Priority | Status | Title | Primary Refs |
| :--- | :--- | :---: | :---: | :--- | :--- |
| `DOC-001` | Phase 0 | P0 | `COMPLETE` | Root governance, design soul, project state, and handoff | `AGENTS.md`, `DESIGN.md` |
| `DOC-002` | Phase 0 | P0 | `COMPLETE` | Product constitution, PRD, scope, and requirement baseline | `FR-001..022`, `NFR-001..007` |
| `DOC-003` | Phase 0 | P0 | `COMPLETE` | Domain model, platform compliance, and affiliate funnel rules | `COMP-001..007`, `FUN-001..006` |
| `DOC-004` | Phase 0 | P0 | `COMPLETE` | Engine architecture, episode contract, motion spec, QA, and workflow | `ADR-0001..0006` |
| `DOC-005` | Phase 0 | P0 | `COMPLETE` | Architecture Decision Records (`ADR-0001` through `ADR-0006`) | `ADR-0001..0006` |
| `DOC-006` | Phase 0 | P0 | `COMPLETE` | AI constitution, task protocol, MVP, roadmap, backlog, and `.agents/` | `TASK_PROTOCOL.md` |
| `FOUND-001` | Phase 1 | P0 | `COMPLETE` | Git init, `.gitignore`, `.env.example`, Node/TS/Remotion package bootstrap | `FR-001`, `NFR-001`, `NFR-002`, `ADR-0001` |
| `FOUND-002` | Phase 1 | P0 | `COMPLETE` | Strict TypeScript, ESLint, Vitest, and `npm run verify` skeleton | `NFR-004`, `NFR-005` |
| `SCHEMA-001` | Phase 1 | P0 | `COMPLETE` | Canonical Zod schemas (`brand.schema.ts`, `episode.schema.ts`, `caption.schema.ts`) | `FR-002`, `FR-007`, `FR-018`, `ADR-0005` |
| `SCHEMA-002` | Phase 1 | P0 | `COMPLETE` | Asset existence check, path-traversal guard, em-dash guard, and WCAG contrast checker | `FR-006`, `FR-008`, `FR-009`, `COMP-006`, `COMP-007` |
| `SCHEMA-003` | Phase 1 | P0 | `COMPLETE` | Pure `PublishManifest` compliance generator (`shopeeAiToggleRequired`, disclosure flags) + unit tests | `FR-018`, `FR-019`, `COMP-003`, `ADR-0004` |
| `BRAND-001` | Phase 2 | P0 | `COMPLETE` | `BrandPack` registry, `BrandContext`, and contrast test suite | `FR-004`, `FR-006`, `NFR-006`, `ADR-0003` |
| `BRAND-002` | Phase 2 | P1 | `COMPLETE` | Reference Brand Pack 1: `editorial-paper` (Edukasi, Keuangan, Buku) | `FR-005`, `DESIGN.md` |
| `BRAND-003` | Phase 2 | P1 | `COMPLETE` | Reference Brand Pack 2: `studio-slate` (Tech, Gadget, SaaS) | `FR-005`, `DESIGN.md` |
| `MOTION-001` | Phase 2 | P0 | `COMPLETE` | Universal 9:16 Safe Zone constants (`safe-zone.ts`) and preview-only `SafeZoneOverlay` | `FR-010`, `FR-011`, `COMP-006` |
| `MOTION-002` | Phase 2 | P0 | `COMPLETE` | BangMotion core: `CameraStage`, spring presets, seeded PRNG, and staggered beat helpers | `FR-012`, `NFR-003`, `ADR-0002` |
| `MOTION-003` | Phase 2 | P1 | `COMPLETE` | Kinetic & data primitives (`KineticHeadline`, `AnimatedBarCompare`, `VerdictBadge`, `CtaEndCard`) | `FR-012`, `FR-020`, `FUN-002`, `FUN-004` |
| `MOTION-004` | Phase 2 | P1 | `COMPLETE` | `HybridMediaLayer` and `ProductFrame` (aspect-safe real B-roll & product framing) | `FR-014`, `COMP-001`, `COMP-004`, `FUN-003` |
| `AUDIO-001` | Phase 3 | P0 | `COMPLETE` | Multi-track `AudioMixer` (Human VO priority, BGM speech ducking, beat-synced SFX) + base SFX pack | `FR-002`, `FR-015`, `FR-016`, `ADR-0004` |
| `AUDIO-002` | Phase 3 | P0 | `COMPLETE` | Synchronized word-highlighted `DynamicCaptions` inside Safe Zone | `FR-017`, `COMP-006` |
| `AUDIO-003` | Phase 3 | P1 | `COMPLETE` | Pluggable `TtsAdapter` interface + zero-cost CLI adapter hook and `.env` ElevenLabs extension | `FR-015`, `NFR-005`, `ADR-0004` |
| `ARCH-001` | Phase 3 | P0 | `COMPLETE` | Archetype 1: `explainer-hook` + Remotion `Root.tsx` dynamic `calculateMetadata` dispatcher | `FR-002`, `FR-013`, `FUN-001` |
| `ARCH-002` | Phase 3 | P1 | `COMPLETE` | Archetype 2: `vs-comparison` (dual-metric showdown + honest verdict split) | `FR-013`, `FUN-001`, `FUN-005` |
| `ARCH-003` | Phase 3 | P1 | `COMPLETE` | Archetype 3: `spec-breakdown` (product/tool spotlight + pros/cons + hybrid media) | `FR-013`, `FR-014`, `FUN-001`, `FUN-005` |
| `CLI-001` | Phase 3 | P0 | `COMPLETE` | `new:episode` scaffolder and `validate:episode` / `validate:all` CLI commands | `FR-008`, `FR-021`, `FR-022`, `ADR-0005` |
| `CLI-002` | Phase 3 | P0 | `COMPLETE` | Local `render` CLI (forces `showSafeZone: false`, outputs clean `.mp4` + `publish-manifest.json`) | `FR-001`, `FR-003`, `FR-019`, `FR-022`, `ADR-0006` |
| `QA-001` | Phase 3 | P0 | `COMPLETE` | Hygiene verification script (`verify:hygiene`) and full `npm run verify` integration | `FR-009`, `NFR-003`, `NFR-004` |
| `QA-002` | Phase 3 | P0 | `COMPLETE` | 2 Indonesian reference sample episodes (`editorial-paper` + `studio-slate`) and `verify:stills` visual smoke test | `FR-003`, `FR-005`, `FR-011`, `NFR-007` |
| `OPS-001` | Phase 3 | P1 | `COMPLETE` | Creator Mode workflow (`.agents/workflows/create-episode.md`) for daily brain-dump-to-MP4 production | `LOCAL_PRODUCTION_WORKFLOW.md` |
| `STYLE-001` | Phase 3.5 | P0 | `COMPLETE` | `ADR-0007`, `VisualStyleIdSchema`, style registry (`neo-window`, `clean-showcase`, `punchy-kinetic`), and interactive Creator Mode style picker | `ADR-0007`, `DESIGN.md` |
| `STYLE-002` | Phase 3.5 | P0 | `COMPLETE` | Zero-overflow `CameraStage` HUD/stage separation, `STAGE_INNER` bleed containment, and `border-box` caption fix | `FR-010`, `FR-011`, `COMP-006` |
| `STYLE-003` | Phase 3.5 | P0 | `COMPLETE` | Pro visual components (`TopWindowBar`, `TactileCard`, `StepIndicator`, `DiagonalWipe`) and multi-style upgrade across captions, CTA, and all 3 archetypes | `FR-012`, `FR-013`, `FR-017`, `FR-020` |
| `STYLE-004` | Phase 3.5 | P0 | `COMPLETE` | CLI `--style` flag, 3 reference samples covering all 3 styles & archetypes, expanded `verify:stills`, and `tests/styles.test.ts` | `FR-005`, `NFR-007` |
| `POLISH-001` | Phase 3.6 | P1 | `COMPLETE` | Real Google Fonts bundling & loading (`Fraunces`, `Plus Jakarta Sans`, `Space Grotesk`, `Inter`, `JetBrains Mono`) via `@remotion/google-fonts@4.0.548` | `FR-004`, `DESIGN.md` |
| `POLISH-002` | Phase 3.6 | P1 | `COMPLETE` | Auto-audio duration sync (`buildEpisodeTimeline` + `getAudioDurationInSeconds`), `.srt`/`.vtt` parser (`npm run captions:sync`), and auto-captions in `edge-tts` | `FR-002`, `FR-015`, `FR-017`, `FR-022` |
| `POLISH-003` | Phase 3.6 | P1 | `COMPLETE` | Pin `zod@4.6.7`, migrate Zod v4 schema APIs, eliminate Remotion CLI version-mismatch warnings, and add parser/timeline unit tests | `NFR-003`, `NFR-004`, `ADR-0005` |
| `SERIAL-001` | Phase 4.1 | P1 | `COMPLETE` | Canonical `SerialPartSchema` Zod contract (`src/schema/serial-chat.schema.ts`) and Part 1 ("Dua Aku") validated scene JSON (`part-1.json`) | `FR-002`, `FR-008`, `FR-009`, `ADR-0005` |
| `SERIAL-002` | Phase 4.1 | P1 | `COMPLETE` | Reusable `src/serial-chat/` Remotion components (`ChatBubble`, `TypingIndicator`, `GlitchOverlay`, `PhoneShakeStage`, `ClockHud`, `WordSubtitle`, `RoomBackdrop`), `SerialChatPart` in `src/Root.tsx`, and `render:serial` CLI | `FR-001`, `FR-010`, `FR-012`, `ADR-0001`, `ADR-0002` |
| `SERIAL-003` | Phase 4.1 | P1 | `COMPLETE` | Part 1 SFX & drone cue sheet (`part-1-audio-cues.md`), procedural thriller WAV generator (`sfx:serial`), Indonesian preview TTS clips, and `tests/serial-chat.test.ts` | `FR-015`, `FR-018`, `FR-019`, `COMP-003`, `ADR-0004` |
| `SERIAL-004` | Phase 4.2 | P1 | `COMPLETE` | Two-Band L-Shaped Safe Zone (`SAFE_BANDS`), `SafeZoneOverlay mode="l-shaped"`, full-bleed chat chrome separation, and `COMP-006` clarification | `FR-010`, `FR-011`, `COMP-006` |
| `SERIAL-005` | Phase 4.2 | P1 | `COMPLETE` | Linear evergreen `EndCardScene`, `VoiceNoteScene`, `OperatorAppScene`, `VideoCallScene`, dynamic `clockSteps`, new noir `RoomBackdrop` states, and 14 procedural SFX stems | `FR-001`, `FR-012`, `ADR-0001`, `ADR-0002` |
| `SERIAL-006` | Phase 4.2 | P1 | `COMPLETE` | Complete 3-part linear arc (*Notifikasi dari Nomor Sendiri* Part 1 revision + Part 2 "Celah Pintu" + Part 3 "Pukul 22.00"), audio cue sheets, stills visual QA, and Full HD MP4 renders | `FR-002`, `FR-008`, `FR-009`, `FR-019`, `COMP-003` |
| `V1-001` | Phase 4 | P2 | `DEFERRED` | Local Whisper / forced-alignment CLI for automatic Human VO word timestamps | `ADR-0004`, `SCOPE.md` |
| `V1-002` | Phase 4 | P2 | `DEFERRED` | Additional Brand Packs (`clean-botanical` skincare/wellness) & archetypes (`myth-vs-fact`, `top-3-curated`) | `ADR-0003`, `SCOPE.md` |
| `V1-003` | Phase 4 | P2 | `DEFERRED` | Sequential local batch render queue (`render:batch`) | `ADR-0006`, `SCOPE.md` |
