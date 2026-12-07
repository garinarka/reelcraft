# Reelcraft Task Protocol

**Status:** APPROVED (Phase 0 Baseline)
**Authority:** AI Engineering Governance

---

## 1. Purpose

This protocol defines how implementation work is specified, approved, executed, verified, reconciled, and completed in Reelcraft so every phase progresses deterministically without uncontrolled scope creep or broken builds.

---

## 2. Task Lifecycle States

Every task specification in `docs/10-planning/tasks/` uses one of these states:

- `DRAFT`: Specification drafted; awaiting human review and approval.
- `READY`: Explicitly approved by the human; authorized for implementation.
- `IN_PROGRESS`: Active execution underway.
- `BLOCKED`: Stopped due to missing information, failing prerequisite, policy conflict, or unapproved dependency.
- `REVIEW`: Implementation complete; awaiting final verification or review checks.
- `DONE`: All acceptance criteria checked `[x]`, full verification passed, and repository state reconciled.

---

## 3. Approval Gate (`READY`)

Backlog items in `docs/10-planning/BACKLOG.md` are planning indices only; they do NOT authorize implementation on their own.

Before coding a new bundle:
1. Select related, unblocked backlog items sharing a coherent boundary (prioritizing `P0` before `P1`).
2. Author one master specification at `docs/10-planning/tasks/<BUNDLE-ID>.md`.
3. Present the specification, assumptions, risks, and trade-offs to the human and STOP for explicit approval.
4. Proceed to implementation only after human approval transitions the bundle to `READY`.

---

## 4. Required Task Specification Structure

Every `docs/10-planning/tasks/<BUNDLE-ID>.md` must start with `# Task <BUNDLE-ID>` and include:

- **Metadata:** `status`, `priority`, `phase`, `included_backlog_ids`
- **Objective:** Clear statement of what this bundle delivers
- **Authoritative References:** Linked Requirement IDs (`FR-*`, `NFR-*`), Compliance/Funnel Rules (`COMP-*`, `FUN-*`), and ADRs (`ADR-*`)
- **In Scope & Out of Scope:** Explicit boundaries
- **Allowed & Protected Paths:** Files allowed to be created/modified vs protected files
- **Dependencies & Assumptions:** Preconditions and Tier A/B packages needed
- **Implementation Plan:** Concrete files, modules, and design invariants
- **Acceptance Criteria:** Verifiable `- [ ]` checklist items
- **Required Tests & Verification Commands:** Exact commands to run (`npm run verify`, targeted tests, still-frame checks)
- **Rollback & Risk Notes:** Potential failure modes and mitigation
- **Selected Skills:** Skills loaded from workspace or global `~/.gemini/config/skills/`

---

## 5. Verification Before Completion

Before marking any task `DONE`:
1. Evaluate every acceptance criterion honestly and update `- [ ]` to `- [x]`.
2. Run one fresh, uninterrupted pass of the full verification suite (`npm run verify`) after the final file edit.
3. Confirm zero em dashes (`\u2014`) and clean Git diff (`git diff --check`).
4. Update `docs/10-planning/BACKLOG.md` rows to `COMPLETE`.
5. Append a sequential checkpoint at the bottom of `PROJECT_STATE.md` and `SESSION_HANDOFF.md` (never overwrite previous history).

---

## 6. Git Commit Discipline

- Commit only approved bundle files and required state reconciliation files.
- Never stage temporary scratch files, `.env`, or rendered binary outputs in `out/`.
- Commit subject format: `<type>(<scope>): <lowercase summary> [<BUNDLE-ID>]` (e.g., `feat(schema): add canonical zod episode and brand pack contracts [BUNDLE-001]`).
- Never include AI co-author trailers.
- Never execute `git push` automatically; pushing belongs strictly to the human.
