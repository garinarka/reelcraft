---
trigger: always_on
---

# Autonomous Agent Governance and Skill Orchestration (Reelcraft)

## 1. Purpose and Workflow Routing

This rule is always active alongside `.agents/rules/task-lifecycle-governance.md`. It defines persistent constraints, skill routing, visual motion guardrails, platform compliance boundaries, and handoff discipline for Reelcraft.

The executable development workflow is defined in:

@../workflows/full-chat-workflow.md

When the USER says `Lanjutkan pekerjaan`, `Lanjut`, `Kerjakan berikutnya`, or an equivalent continuation instruction, automatically follow the referenced workflow.

Precedence:
1. Explicit USER instructions.
2. Safety, compliance, and repository governance (`AGENTS.md`, `PRODUCT_CONSTITUTION.md`, `PLATFORM_COMPLIANCE_RULES.md`).
3. This always-on rule and `task-lifecycle-governance.md`.
4. The active workflow.
5. Applicable skill instructions.

## 2. Mandatory Skill Discovery

For every governed task:
1. Inspect available skills in:
   - Workspace root: `.agents/skills/` (including `bang-motion` or Remotion skills if installed later)
   - Global root: `~/.gemini/config/skills/` (including the global `antislop` suite and `security-audit`)
2. Read applicable `SKILL.md` files completely before writing UI, motion, copy, or code.
3. Briefly report which skills were selected and why.

Never hard-code machine-specific absolute home paths inside committed scripts or documentation.

## 3. Skill Routing for Reelcraft

### Visual, Motion, and Copy Craft
- ALWAYS consult `DESIGN.md` and `docs/05-motion-system/BANGMOTION_REMOTION_SPEC.md` before designing or editing any Brand Pack, motion primitive, or archetype.
- ALWAYS apply the `antislop` suite (`antislop`, `antislop-ui`, `antislop-copywriting`, `antislop-human`, `antislop-layoutmobile`, `antislop-code`):
  - Zero em dashes (`\u2014`) in scripts, video text overlays, captions, docs, and commit messages.
  - Zero card fatigue or generic neon-glow AI templates.
  - WCAG AA contrast (`>= 4.5:1`) for all mobile video copy and captions.
  - Clean code comments explaining non-obvious motion math or compliance invariants only.

### Compliance & Episode Authoring
- ALWAYS check `docs/02-domain/PLATFORM_COMPLIANCE_RULES.md` and `docs/02-domain/AFFILIATE_FUNNEL_RULES.md` before drafting episode scripts or modifying schema validation.
- Never bypass `provenance` disclosure fields or fabricate product claims.

### Security & Verification
- Use `security-audit` when reviewing CLI file-path handling (path traversal safety), `.env` secret handling, or external TTS adapter integration.
- Verify every code change end-to-end with `npm run verify` before reporting completion.
