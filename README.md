# Reelcraft

**Multi-Niche Programmatic Short-Form Video & Affiliate Content Engine**

**Current Phase:** Phase 0 - Specification & Governance Baseline (Pre-Code)

---

## 1. What Is Reelcraft?

Reelcraft is a specification-driven, code-to-video production engine built on **Remotion (React + TypeScript)** and guided by **BangMotion choreography principles**. It enables a solo creator or small team (up to 3 people, 100% free under the Remotion Free Commercial License) to produce studio-grade, vertical 9:16 short-form videos (`1080x1920`) for **TikTok, Instagram Reels, YouTube Shorts, and Shopee Video** aimed at sustainable affiliate marketing.

Instead of manually keyframing repetitive timelines in CapCut or After Effects, Reelcraft separates video production into three clean layers:

1. **The Motion Engine:** Reusable, high-craft Remotion compositions, spring physics presets, camera transitions, safe-zone guards, dynamic captions, and audio mixing.
2. **Multi-Niche Brand Packs:** Swappable visual identity modules (colors, fonts, motion personality, niche tone) so one engine can power multiple social media accounts across different niches.
3. **Structured Episode Contracts:** Strict Zod-validated JSON files paired with local assets (human voiceover or optional TTS audio, product imagery, optional hands-on B-roll or screen recordings) that render directly into clean, watermark-free `.mp4` videos.

## 2. Core Principles

- **Compliance First:** Designed from day one to pass TikTok Shop, Shopee Video, Instagram Reels, and YouTube Shorts originality, anti-still-frame, and AI disclosure policies.
- **Craft Over AI Slop:** Continuous camera choreography, kinetic typography, and varied visual archetypes rather than repetitive slideshow templates.
- **Hybrid Audio Honesty:** Prioritizes natural human voiceover while supporting pluggable TTS adapters, with explicit provenance tracking for platform AI disclosure compliance.
- **Local-First, Zero Fixed Render Cost:** Renders locally via CLI at Rp 0 compute cost before any optional cloud scaling is ever considered.

## 3. Repository Documentation Map

All development is governed by specification-driven engineering. Start with [AGENTS.md](AGENTS.md).

- [AGENTS.md](AGENTS.md): Mandatory entry point, reading order, authority hierarchy, and engineering rules.
- [DESIGN.md](DESIGN.md): Visual and motion design soul, multi-niche Brand Packs, typography, and 9:16 Safe Zones.
- [PROJECT_STATE.md](PROJECT_STATE.md): Operational snapshot of current phase and completed milestones.
- [SESSION_HANDOFF.md](SESSION_HANDOFF.md): Recovery guide for starting any new human or AI session.
- `docs/00-product/`: [Product Constitution](docs/00-product/PRODUCT_CONSTITUTION.md), [PRD](docs/00-product/PRD.md), and [Scope](docs/00-product/SCOPE.md).
- `docs/01-requirements/`: [Requirement Baseline](docs/01-requirements/REQUIREMENT_BASELINE.md) and [Traceability Matrix](docs/01-requirements/TRACEABILITY_MATRIX.md).
- `docs/02-domain/`: [Domain Model](docs/02-domain/DOMAIN_MODEL.md), [Platform Compliance Rules](docs/02-domain/PLATFORM_COMPLIANCE_RULES.md), and [Affiliate Funnel Rules](docs/02-domain/AFFILIATE_FUNNEL_RULES.md).
- `docs/03-architecture/`: [Engine Architecture](docs/03-architecture/ENGINE_ARCHITECTURE.md).
- `docs/04-content-schema/`: [Episode Contract](docs/04-content-schema/EPISODE_CONTRACT.md).
- `docs/05-motion-system/`: [BangMotion x Remotion Spec](docs/05-motion-system/BANGMOTION_REMOTION_SPEC.md).
- `docs/06-quality/`: [Render & QA Baseline](docs/06-quality/RENDER_AND_QA_BASELINE.md).
- `docs/07-operations/`: [Local Production Workflow](docs/07-operations/LOCAL_PRODUCTION_WORKFLOW.md).
- `docs/08-decisions/`: Architecture Decision Records (`ADR-0001` through `ADR-0006`).
- `docs/09-ai/`: [AI Constitution](docs/09-ai/AI_CONSTITUTION.md) and [Task Protocol](docs/09-ai/TASK_PROTOCOL.md).
- `docs/10-planning/`: [MVP](docs/10-planning/MVP.md), [Roadmap](docs/10-planning/ROADMAP.md), [Backlog](docs/10-planning/BACKLOG.md), and task specifications.

## 4. Current Status

Phase 0 (Specification & Governance Baseline) is complete and awaiting human review before authorizing the first Phase 1 implementation bundle (`FOUND-001`). No runtime code or dependencies have been installed yet.
