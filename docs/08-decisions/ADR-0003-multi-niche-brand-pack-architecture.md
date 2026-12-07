# ADR-0003: Multi-Niche Brand Pack Separation Architecture

**Status:** ACCEPTED
**Authority Level:** 4
**Decision Type:** Architecture Decision Record
**Baseline:** Phase 0

---

## 1. Context

The creator intends to test and operate affiliate content across multiple distinct niches and social media accounts (such as Tech/Gadgets, Finance/Books/Education, Skincare/Health, and SaaS/Digital tools). Hardcoding one palette, font pair, or tone into Remotion compositions would force repository forks or messy conditionals whenever launching a new niche account.

## 2. Decision Drivers

- Human-confirmed requirement for a **Multi-Niche Engine** (`FR-004`, `FR-005`, `NFR-006`);
- Preventing visual monotony across channels (`COMP-002`);
- Strict WCAG AA legibility enforcement across light and dark niche identities (`FR-006`, `COMP-006`);
- Zero engine modification when adding a new niche channel.

## 3. Considered Options

### Option A: Typed Brand Pack Registry (`src/brands/`) Injected via React Context
All visual tokens (colors, typography, motion spring profile, atmosphere texture, design dials, handle, default disclosure copy) live in standalone typed `BrandPack` modules resolved at render time by `episode.brandId`.
- **Advantages:** Clean 3-plane separation (Engine vs Brand vs Content); automated contrast validation per pack; one episode structure renders cleanly under any Brand Pack.
- **Disadvantages:** Components must consume semantic tokens (`brand.colors.inkPrimary`) instead of raw hex literals.

### Option B: Separate Repositories or Duplicated Composition Trees Per Niche
- **Advantages:** Maximum isolated freedom per niche.
- **Disadvantages:** Massive maintenance duplication whenever fixing safe zones, captions, audio ducking, or compliance manifests.

## 4. Decision

Adopt **Option A**: a typed **Brand Pack Registry** in `src/brands/` validated by `brand.schema.ts` and injected into all compositions via `BrandContext`, shipping MVP with two distinct reference packs (`editorial-paper` and `studio-slate`).

## 5. Rationale

Separating Brand Packs from engine logic lets the solo creator test a new affiliate niche in minutes by defining a single validated token file, while every channel benefits immediately from upgrades to captions, audio mixing, safe zones, and motion primitives.

## 6. Consequences

### Positive
- Launches new niche channels with zero risk of breaking existing channels.
- Automated WCAG AA contrast tests guard every Brand Pack before rendering.

### Negative / Trade-offs
- Strict discipline required: no hardcoded hex color literals or niche font names inside `src/components/` or `src/archetypes/` (except universal `SafeZoneOverlay` debug chrome).

## 7. Constraints and Guardrails

- Core engine files (`src/motion/`, `src/components/`, `src/archetypes/`) MUST never branch on specific `brandId` strings (e.g., `if (brandId === 'studio-slate')`). Behavioral variation must be driven strictly by typed `BrandPack` properties (`atmosphere`, `motion.profile`, `colors`).

## 8. Verification

- Unit tests validate every registered `BrandPack` against `brand.schema.ts` and WCAG AA `>= 4.5:1` contrast checks.
- MVP visual smoke test renders sample episodes using both `editorial-paper` and `studio-slate`.
