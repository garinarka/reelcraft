---
description: "Runs the complete Reelcraft development cycle: selects the next unblocked bundle, loads relevant skills, drafts a master task spec for USER approval, implements and verifies changes via npm run verify, reconciles state, and commits locally without pushing."
---

# Full Chat Development Workflow (Reelcraft)

Use this workflow when invoked as `/full-chat-workflow` or automatically routed by `.agents/rules/autonomous-skill-orchestration.md`.

## Phase 1: Bootstrap and Pre-Flight
1. Confirm `.agents/rules/autonomous-skill-orchestration.md` and `.agents/rules/task-lifecycle-governance.md` are active.
2. If Git is initialized, run `git status --short --branch` and verify a clean working tree (or confirm any pre-existing changes belong intentionally to the current request).

## Phase 2: Context, Skills, and Bundle Selection
1. Read:
   - `AGENTS.md`
   - `PROJECT_STATE.md` and `SESSION_HANDOFF.md`
   - `docs/10-planning/BACKLOG.md`
   - Relevant specs (`DESIGN.md`, `EPISODE_CONTRACT.md`, `BANGMOTION_REMOTION_SPEC.md`, `PLATFORM_COMPLIANCE_RULES.md`, and ADRs)
2. Select the highest-priority unblocked workstream items (`P0` before `P1`) sharing a cohesive boundary.
3. Discover and read applicable skills from `.agents/skills/` and `~/.gemini/config/skills/` (including `antislop` and `security-audit` when relevant).

## Phase 3: Master Specification & Human Approval Gate
1. Author `docs/10-planning/tasks/<BUNDLE-ID>.md` following `docs/09-ai/TASK_PROTOCOL.md`.
2. Present the master specification, assumptions, risks, and trade-offs to the USER and STOP for explicit approval (`READY`).

## Phase 4: Implementation
After USER approval:
1. Implement strictly within allowed paths and accepted ADR constraints.
2. Enforce BangMotion x Remotion determinism, Safe Zone bounds, Brand Pack token discipline, and zero em dashes.
3. Write unit tests covering both positive paths and compliance edge cases.

## Phase 5: Verification
1. Run one fresh, uninterrupted pass of `npm run verify` (and `git diff --check`).
2. Fix any root cause failures and rerun completely until all stages exit `0`.

## Phase 6: State Reconciliation & Local Commit
1. Check all `- [x]` acceptance criteria in `docs/10-planning/tasks/<BUNDLE-ID>.md` and mark `DONE`.
2. Mark completed rows in `docs/10-planning/BACKLOG.md` as `COMPLETE`.
3. Append sequential checkpoints at the bottom of `PROJECT_STATE.md` and `SESSION_HANDOFF.md`.
4. Commit cleanly with `<type>(<scope>): <lowercase summary> [<BUNDLE-ID>]` (never run `git push`).
5. Report summary, files changed, verification evidence, and next unblocked workstream.
