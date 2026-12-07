# ADR-0005: Zod Canonical Episode and Brand Pack Contract

**Status:** ACCEPTED
**Authority Level:** 4
**Decision Type:** Architecture Decision Record
**Baseline:** Phase 0

---

## 1. Context

In Reelcraft, episodes may be authored manually by the human creator or drafted by an AI coding/scripting agent. Without a strict runtime schema contract, minor typos (wrong `brandId`, invalid timestamps, missing image paths, forgotten provenance fields, or em dashes in titles) would cause cryptic runtime crashes mid-render or silently produce broken videos.

## 2. Decision Drivers

- Single source of truth for both TypeScript compile-time types and runtime JSON validation (`FR-007`, `NFR-004`);
- Fast fail-before-render feedback for broken asset paths and copy hygiene violations (`FR-008`, `FR-009`);
- Native interoperability with Remotion Studio's visual props schema (`@remotion/zod-types` or standard Zod schema support);
- Clear, structured contract for AI agents generating episode drafts.

## 3. Considered Options

### Option A: Zod Schemas as Canonical Contract (`src/schema/`)
Define all `BrandPack`, `Episode`, `ProvenanceRecord`, `CaptionCue`, and archetype payload types in Zod, inferring TypeScript types via `z.infer<>`.
- **Advantages:** One canonical definition yields both compile-time types and descriptive runtime errors; natively supported by Remotion; easy to unit test with Vitest.
- **Disadvantages:** Requires maintaining discriminated unions carefully as new archetypes are added.

### Option B: Plain TypeScript Interfaces Only
- **Advantages:** Slightly less boilerplate.
- **Disadvantages:** Zero runtime protection against malformed `episode.json` files or AI-drafted JSON mistakes.

## 4. Decision

Adopt **Zod** (`src/schema/`) as the single canonical schema definition for `BrandPack`, `Episode`, `CaptionCue`, and `PublishManifest` contracts.

## 5. Rationale

Zod eliminates drift between runtime JSON validation and TypeScript types, enforces compliance invariants (provenance, caption monotonicity, hook character limits, zero em dashes) deterministically before rendering starts, and integrates directly with Remotion Studio.

## 6. Consequences

### Positive
- Broken episodes fail in milliseconds with exact field-level error messages.
- AI agents can validate any newly drafted `episode.json` immediately via `npm run validate:episode`.

### Negative / Trade-offs
- Schema changes require updating unit tests and sample episodes synchronously.

## 7. Constraints and Guardrails

- Never duplicate TypeScript interfaces manually when a Zod schema already defines the entity; always export `z.infer<typeof Schema>`.
- Validation CLI MUST combine Zod parsing with filesystem existence checks and safe path resolution (preventing `..` path traversal outside episode/public roots).

## 8. Verification

- Dedicated Vitest test suite covers valid episodes, invalid provenance combinations, em-dash rejection, overlapping caption cues, unknown `brandId`, and missing asset paths.
