# Reelcraft Traceability Matrix

**Status:** APPROVED (Phase 0 Baseline)
**Authority Level:** 2

---

## 1. Purpose

This matrix maps every MVP requirement (`FR-*` and `NFR-*`) to governing domain rules, accepted ADRs, architectural specifications, and rolling-wave backlog workstreams.

---

## 2. Requirements Traceability Table

| Req ID | Summary | Domain / Compliance Rules | Governing ADRs | Primary Spec | Backlog IDs |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `FR-001` | 9:16 1080x1920 H.264/AAC canvas | `COMP-001` | `ADR-0001`, `ADR-0006` | `ENGINE_ARCHITECTURE.md` | `FOUND-001`, `CLI-002` |
| `FR-002` | Dynamic frame duration from audio/beats | `COMP-002` | `ADR-0001`, `ADR-0005` | `ENGINE_ARCHITECTURE.md` | `SCHEMA-001`, `AUDIO-001` |
| `FR-003` | Clean watermark-free `.mp4` output | `COMP-005` | `ADR-0001`, `ADR-0006` | `RENDER_AND_QA_BASELINE.md` | `CLI-002`, `QA-002` |
| `FR-004` | Swappable Brand Packs via `brandId` | `DOM-BrandPack` | `ADR-0003` | `DESIGN.md`, `ENGINE_ARCHITECTURE.md` | `BRAND-001` |
| `FR-005` | Reference `editorial-paper` & `studio-slate` packs | `DOM-BrandPack` | `ADR-0003` | `DESIGN.md` | `BRAND-002`, `BRAND-003` |
| `FR-006` | WCAG AA brand contrast validation | `COMP-006` | `ADR-0003`, `ADR-0005` | `DESIGN.md`, `RENDER_AND_QA_BASELINE.md` | `BRAND-001`, `QA-001` |
| `FR-007` | Canonical Zod Episode JSON schema | `DOM-Episode` | `ADR-0005` | `EPISODE_CONTRACT.md` | `SCHEMA-001` |
| `FR-008` | Local asset existence pre-render check | `COMP-004` | `ADR-0005`, `ADR-0006` | `EPISODE_CONTRACT.md` | `SCHEMA-002`, `CLI-001` |
| `FR-009` | Zero-em-dash copy guard | `COMP-007` | `ADR-0005` | `DESIGN.md`, `EPISODE_CONTRACT.md` | `SCHEMA-002`, `QA-001` |
| `FR-010` | Universal 9:16 Safe Zone bounds | `COMP-006` | `ADR-0002` | `DESIGN.md`, `BANGMOTION_REMOTION_SPEC.md` | `MOTION-001` |
| `FR-011` | Preview-only `SafeZoneOverlay` | `COMP-006` | `ADR-0001`, `ADR-0002` | `BANGMOTION_REMOTION_SPEC.md` | `MOTION-001`, `QA-002` |
| `FR-012` | Continuous motion & anti-still-frame primitives | `COMP-001`, `COMP-002` | `ADR-0002` | `BANGMOTION_REMOTION_SPEC.md` | `MOTION-002`, `MOTION-003` |
| `FR-013` | 3 MVP Archetypes (`explainer-hook`, `vs-comparison`, `spec-breakdown`) | `COMP-002`, `FUN-001` | `ADR-0002`, `ADR-0003` | `BANGMOTION_REMOTION_SPEC.md` | `ARCH-001`, `ARCH-002`, `ARCH-003` |
| `FR-014` | Hybrid real B-roll & product media layer | `COMP-001`, `COMP-004`, `FUN-003` | `ADR-0001`, `ADR-0002` | `BANGMOTION_REMOTION_SPEC.md` | `MOTION-004` |
| `FR-015` | Human-first VO + optional pluggable TTS | `COMP-003` | `ADR-0004` | `ENGINE_ARCHITECTURE.md` | `AUDIO-001`, `AUDIO-003` |
| `FR-016` | Multi-track audio mixing, BGM ducking, SFX | `COMP-002` | `ADR-0001`, `ADR-0004` | `ENGINE_ARCHITECTURE.md` | `AUDIO-001` |
| `FR-017` | Synchronized word-highlighted `DynamicCaptions` | `COMP-006`, `FUN-002` | `ADR-0002`, `ADR-0004` | `BANGMOTION_REMOTION_SPEC.md` | `AUDIO-002` |
| `FR-018` | Mandatory `provenance` AI disclosure metadata | `COMP-003` | `ADR-0004`, `ADR-0005` | `PLATFORM_COMPLIANCE_RULES.md`, `EPISODE_CONTRACT.md` | `SCHEMA-001` |
| `FR-019` | Post-render `publish-manifest.json` | `COMP-003`, `FUN-004` | `ADR-0004`, `ADR-0006` | `LOCAL_PRODUCTION_WORKFLOW.md` | `CLI-002` |
| `FR-020` | Safe-zone CTA end-beat & affiliate disclosure | `FUN-002`, `FUN-004` | `ADR-0002`, `ADR-0005` | `AFFILIATE_FUNNEL_RULES.md` | `MOTION-003`, `ARCH-001..003` |
| `FR-021` | Episode scaffolding CLI (`new:episode`) | `DOM-Episode` | `ADR-0005`, `ADR-0006` | `LOCAL_PRODUCTION_WORKFLOW.md` | `CLI-001` |
| `FR-022` | Episode validate, still, and render CLI | `COMP-003`, `COMP-005` | `ADR-0006` | `ENGINE_ARCHITECTURE.md`, `LOCAL_PRODUCTION_WORKFLOW.md` | `CLI-001`, `CLI-002` |
| `FR-023` | First-party `CreatorWatermark` (`scene-shift` / `corner-safe`) | `COMP-005`, `COMP-006` | `ADR-0002`, `ADR-0003` | `DESIGN.md`, `BANGMOTION_REMOTION_SPEC.md` | `BRAND-001`, `MOTION-001` |
| `NFR-001` | Zero fixed local render cost | - | `ADR-0006` | `ENGINE_ARCHITECTURE.md` | `FOUND-001`, `CLI-002` |
| `NFR-002` | Free solo/small-team commercial license | - | `ADR-0001` | `PRODUCT_CONSTITUTION.md` | `FOUND-001` |
| `NFR-003` | Deterministic frame rendering (seeded only) | - | `ADR-0001`, `ADR-0002` | `RENDER_AND_QA_BASELINE.md` | `MOTION-002`, `QA-001` |
| `NFR-004` | Strict TypeScript & ESLint verification | - | `ADR-0001` | `RENDER_AND_QA_BASELINE.md` | `FOUND-002` |
| `NFR-005` | Zero committed secrets (`.env` only) | - | `ADR-0004` | `AGENTS.md`, `LOCAL_PRODUCTION_WORKFLOW.md` | `FOUND-001`, `AUDIO-003` |
| `NFR-006` | Zero engine edits to add Brand Packs | `DOM-BrandPack` | `ADR-0003` | `ENGINE_ARCHITECTURE.md` | `BRAND-001` |
| `NFR-007` | Fast local still-frame visual QA | - | `ADR-0006` | `RENDER_AND_QA_BASELINE.md` | `QA-002` |
