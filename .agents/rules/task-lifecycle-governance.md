---
trigger: always_on
---

# Task Lifecycle and Repository Safety Governance (Reelcraft)

## 1. Purpose and Scope

This rule defines mandatory Git safety checks, task specification approval gates, verification standards, persistent anti-slop invariants, state reconciliation, and commit discipline for Reelcraft.

## 2. Git Safety Pre-Flight

Once the Git repository is initialized in Phase 1:
- Before planning or mutation, inspect `git status --short --branch`.
- Never discard, overwrite, stash, reset, or commit pre-existing unrelated USER changes without explicit authorization.
- Never commit rendered binaries (`out/`), `.env`, or temporary scratch files.

## 3. Task Specification & Approval Gate

Every new implementation bundle requires exactly one master specification at:

```text
docs/10-planning/tasks/<BUNDLE-ID>.md
```

It must begin with `# Task <BUNDLE-ID>`, list all bundled backlog IDs in `included_backlog_ids`, and define scope, exclusions, assumptions, dependencies, allowed/protected paths, authoritative rules, acceptance criteria, tests, and exact verification commands.

Present the specification to the USER and STOP for explicit approval (`READY`). Do not write implementation code before approval.

## 4. Non-Negotiable Verification Pipeline

Once Phase 1 establishes the workspace, before declaring any code bundle complete, execute one fresh, uninterrupted run of:

```bash
npm run verify
```

Which must execute all stages defined in `docs/06-quality/RENDER_AND_QA_BASELINE.md`:
1. `npm run typecheck` (`tsc --noEmit`)
2. `npm run lint` (`eslint .`)
3. `npm run validate:all` (Brand Packs, WCAG AA contrast, sample episodes, asset paths, zero em dashes)
4. `npm run test` (`vitest run`)
5. `npm run verify:stills` (Remotion still-frame visual smoke render)
6. `npm run verify:hygiene` (zero em dashes and secret hygiene)

No stage may be skipped, narrowed, or weakened to force a pass. Also verify `git diff --check`.

## 5. Persistent Anti-Slop & Compliance Invariants

- **Zero Em Dashes (`\u2014`):** Forbidden in all documentation, UI copy, video overlays, episode JSON, and commit messages.
- **Zero Static Slideshows:** Compositions must use continuous camera/spring choreography (`CameraStage`, `spring()`, `interpolate()`), never CSS `@keyframes` or flat slide fades.
- **Safe Zone Discipline:** Essential text, charts, captions, and CTAs stay inside `x: 64..920`, `y: 240..1440` on `1080x1920`. `SafeZoneOverlay` must be forced `false` in CLI renders.
- **Honest Provenance:** `PublishManifest` must always flag `shopeeAiToggleRequired = true` whenever TTS or AI-assisted visuals are used.
- **Clean Code Comments:** Never narrate obvious code; document only timing rationale or domain/compliance invariants.

## 6. State Reconciliation

After verification passes:
- Mark bundled rows in `docs/10-planning/BACKLOG.md` as `COMPLETE`.
- Check every completed `- [ ]` box to `- [x]` in `docs/10-planning/tasks/<BUNDLE-ID>.md` and update status to `DONE`.
- Append a sequential checkpoint at the bottom of `PROJECT_STATE.md` and `SESSION_HANDOFF.md` without overwriting prior history, and update top-level snapshot metadata.

## 7. Commit & Push Boundary

- Stage only approved bundle files and state reconciliation files.
- Commit subject format: `<type>(<scope>): <lowercase summary> [<BUNDLE-ID>]`.
- Do not add AI co-author trailers.
- NEVER run `git push`; pushing belongs strictly to the USER.
