# Reelcraft Engineering Governance

**Status:** APPROVED (Phase 0 Baseline)
**Authority:** Repository Entry Point

## 1. Purpose

This file is the mandatory entry point for every human or AI engineering and production session in Reelcraft.

Reelcraft is developed using specification-driven engineering. Code is not the primary source of product truth. Product constitution, requirements, platform compliance rules, affiliate funnel rules, visual motion baselines, accepted architectural decisions, and approved task specifications govern all implementation and video production work.

The objective is to build a durable, multi-niche programmatic short-form video engine for social media and affiliate marketing while preventing AI slop, template monotony, platform policy penalties, unverified claims, and architectural drift.

## 2. Mandatory Reading Order

Before modifying the repository or authoring production compositions, read applicable documentation in this order:

1. `AGENTS.md`
2. `docs/00-product/PRODUCT_CONSTITUTION.md`
3. `docs/00-product/PRD.md` and `docs/00-product/SCOPE.md`
4. `docs/01-requirements/REQUIREMENT_BASELINE.md`
5. `docs/02-domain/DOMAIN_MODEL.md`, `docs/02-domain/PLATFORM_COMPLIANCE_RULES.md`, and `docs/02-domain/AFFILIATE_FUNNEL_RULES.md`
6. `DESIGN.md` and `docs/05-motion-system/BANGMOTION_REMOTION_SPEC.md`
7. Accepted ADRs in `docs/08-decisions/`
8. Applicable architecture, content schema, quality, and operations specifications
9. `docs/09-ai/AI_CONSTITUTION.md` and `docs/09-ai/TASK_PROTOCOL.md`
10. The current `READY` task specification in `docs/10-planning/tasks/`

Never implement from a task title or chat summary alone.

## 3. Authority Hierarchy

When documents conflict, resolve strictly using this hierarchy:

### Level 0
Explicit human-approved change.

### Level 1
Product Constitution (`docs/00-product/PRODUCT_CONSTITUTION.md`).

### Level 2
PRD, Scope, and Requirement Baseline (`docs/00-product/PRD.md`, `docs/00-product/SCOPE.md`, `docs/01-requirements/REQUIREMENT_BASELINE.md`).

### Level 3
Domain Model, Platform Compliance Rules, and Affiliate Funnel Rules (`docs/02-domain/`).

### Level 4
Accepted Architecture Decision Records (`docs/08-decisions/ADR-*.md`).

### Level 5
Design System, Engine Architecture, Content Schema, Motion System, Quality Baseline, and Operations (`DESIGN.md`, `docs/03-architecture/` through `docs/07-operations/`).

### Level 6
Task Specification (`docs/10-planning/tasks/`).

### Level 7
Source code, episode JSON files, rendered media, and automated tests.

Higher authority always wins. An ADR may never override Product Constitution or Platform Compliance Rules. If two documents at the same authority level contradict each other, STOP and request human resolution.

## 4. Core Engineering & Production Rules

- **Engine, Brand, and Content Separation:** The rendering engine must remain niche-agnostic. Niche visuals belong strictly in Brand Packs; episode facts and scripts belong strictly in Episode JSON contracts.
- **Compliance Over Volume:** Never bypass TikTok Shop, Shopee Video, Instagram Reels, or YouTube Shorts originality, anti-still-frame, or AI disclosure rules to chase upload volume.
- **Truthful Representation:** Never use animation, synthetic visuals, or exaggerated copy to misrepresent a physical product's appearance, specs, price, or proven outcomes.
- **Anti-Slop Motion Craft:** Reject static PowerPoint-style slide fades, monotonous card grids, robotic cadence, and repetitive identical layouts. Apply continuous camera choreography, spring physics, visual variety, and purposeful pacing.
- **Safe Zone Integrity:** Every 9:16 composition (`1080x1920`) must keep essential titles, captions, product callouts, and CTAs strictly inside platform-safe boundaries so social UI overlays never obscure them.
- **Hybrid Audio Honesty:** Every episode must declare its voiceover provenance (`human` vs `tts` vs `hybrid`) in schema metadata so platform AI disclosure obligations are explicit and auditable.
- **Zero Watermark Contamination:** Rendered outputs must be clean `.mp4` files free of third-party editor or rival platform watermarks.
- **Zero Em Dashes (`\u2014`):** Forbidden in all Indonesian and English UI copy, video text overlays, scripts, documentation, and commit messages. Use colons, commas, periods, or standard hyphens instead.
- **Clean Code Comments:** Never narrate self-evident code. Keep comments strictly focused on motion timing rationale, compliance invariants, or non-obvious domain rules.
- **No Unapproved Architecture Drift:** Do not add cloud rendering platforms, databases, CMS backends, auto-posting bots, or Tier C dependencies without human approval and an accepted ADR.
- **No Secrets in Repository:** API keys (TTS, affiliate networks, analytics) must live strictly in ignored local `.env` files, never in source control, episode JSON, logs, or docs.

## 5. Architecture Baseline

Reelcraft uses:

- TypeScript (strict mode)
- React + Remotion (programmatic video engine, 9:16 `1080x1920` primary canvas at 30fps or 60fps)
- BangMotion Choreography Principles (continuous world, spring physics, kinetic typography, anti-PPT transitions)
- Zod (canonical Episode JSON and Brand Pack schema validation)
- Modular Multi-Niche Brand Packs (tokens for colors, typography, motion dials, and niche idioms)
- Hybrid Audio Pipeline (local human voiceover audio files + optional pluggable TTS adapters + word-level caption alignment)
- Local CLI Render Pipeline (`Node.js` + Remotion bundled FFmpeg)
- ESLint + TypeScript typecheck + Vitest + Visual Still-Frame Regression Verification

Exact versions and architecture-shaping choices must follow accepted ADRs (`ADR-0001` through `ADR-0006`).

## 6. AI Execution Boundary

AI acts as an **Engineering & Production Executor**.

AI is not the autonomous:

- Product Owner
- Legal or Platform Compliance Officer
- Affiliate Account Owner
- Software Architect

AI may implement approved tasks, scaffold validated templates, draft episode scripts/JSON for human review, and run verification checks. AI must never auto-publish to social media accounts, fabricate product claims or affiliate links, or silently expand approved scope.

## 7. Task Execution

Only an explicitly approved task specification with status `READY` in `docs/10-planning/tasks/` may enter implementation.

Required execution sequence:

`READ -> UNDERSTAND -> INSPECT -> PLAN LOCALLY -> IMPLEMENT -> VERIFY -> REPORT -> COMMIT -> STOP`

Governance rules in `.agents/rules/` and `.agents/workflows/full-chat-workflow.md` define pre-flight Git checks, approval gates, verification commands, and state reconciliation.

## 8. Verification

Before declaring any code task complete, run the full verification contract defined in `docs/06-quality/RENDER_AND_QA_BASELINE.md`:

- TypeScript strict typecheck
- ESLint and formatting checks
- Episode and Brand Pack Zod schema validation
- Automated unit tests
- Remotion sample still-frame / render smoke test
- Zero-em-dash and secret-leak check

Never weaken tests, schema checks, or safe-zone assertions merely to make verification pass.

## 9. Repository State and Handoff

Operational state is tracked in `PROJECT_STATE.md` and `SESSION_HANDOFF.md`. Both files are non-authoritative snapshots and must never override Level 1 to Level 5 specifications. Update them sequentially after each verified task completion.

<!-- antislop:start -->
## antislop
For UI, visual motion, copy, accessibility, layout, or code comments work, apply the installed global antislop suite at `~/.gemini/config/skills/`:
- Core filter: `antislop/SKILL.md`
- UI / visual: `antislop-ui/SKILL.md`
- Copy & text: `antislop-copywriting/SKILL.md`
- Human / contrast: `antislop-human/SKILL.md`
- Mobile layout / safe zones: `antislop-layoutmobile/SKILL.md`
- Code comments: `antislop-code/SKILL.md`
<!-- antislop:end -->
