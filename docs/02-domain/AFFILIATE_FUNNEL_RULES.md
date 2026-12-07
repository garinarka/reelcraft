# Reelcraft Affiliate Funnel Rules

**Status:** APPROVED (Phase 0 Baseline)
**Authority Level:** 3

---

## 1. Purpose

Motion graphics alone do not generate affiliate commissions. Commissions come from matching the right content format to the right funnel stage and offering genuine buyer clarity. These rules (`FUN-*`) govern how Reelcraft episodes convert viewers into clicks without burning audience trust.

---

## 2. Authoritative Funnel Rules

### `FUN-001` Education-First Funnel Mapping
Code-driven motion graphics excel at **trust-building education and structured decision support**, not aggressive hard-selling. Every episode must declare its `affiliateOffer.funnelStage`:

1. **ToFu (Top of Funnel - Awareness & Education):**
   - Goal: Reach, saves, shares, follower growth (essential for hitting TikTok 600/1,000 follower milestones and building warm audiences).
   - Best Archetype: `explainer-hook`.
   - Example: Explaining why a common habit/mistake happens, introducing the concept/category without forcing a hard purchase.
   - Recommended CTA: Soft follow/save or light pointer to a curated Link Bio resource.
2. **MoFu (Middle of Funnel - Comparison & Consideration):**
   - Goal: High buyer-intent viewers comparing options before checkout.
   - Best Archetypes: `vs-comparison`, `spec-breakdown`.
   - Example: Comparing two budget gadgets, explaining active skincare ingredients (e.g., Niacinamide 5% vs 10%), or contrasting two productivity apps with honest pros and cons.
   - Recommended CTA: Clear pointer to curated Link Bio category or TikTok/Shopee Showcase.
3. **BoFu (Bottom of Funnel - Direct Recommendation / Hybrid Proof):**
   - Goal: Direct affiliate click and checkout.
   - Best Archetype: `spec-breakdown` with **Hybrid Real Media** (real product footage, unboxing clips, or live software screen recording).
   - Recommended CTA: Specific product link via Keranjang Kuning, Shopee Video bag, or direct Link Bio slot.

### `FUN-002` The 3-Second Hook and Single-CTA Rule
- **Opening Hook (`0.0s - 3.0s`):** Must state a specific viewer friction, misconception, or sharp comparison immediately. Never open with a channel logo bumper or slow greeting ("Halo guys, kembali lagi bersama...").
- **Closing CTA (`last 3.0s - 5.0s`):** Every episode may have **at most one primary conversion action** (e.g., either *Cek Link Bio* OR *Cek Keranjang Kuning*, never asking the viewer to like, comment, subscribe, share, click bio, AND check yellow basket all at once).

### `FUN-003` Sweet-Spot Niche & Format Alignment
- **Pure Code-Motion Allowed:** Concepts, data breakdowns, financial math, book insights, ingredient science, SaaS/software workflows (paired with clean UI mockups or screen recordings).
- **Hybrid Real Footage Strongly Recommended:** Physical gadgets, desk setups, skincare bottles, consumer electronics, and physical goods pitched directly to TikTok Shop / Shopee buyers.

### `FUN-004` Mandatory Affiliate Transparency
Audiences trust creators who disclose affiliate relationships openly.
- Every episode with `ctaType !== 'none'` MUST support rendering a subtle, legible disclosure label (`affiliateOffer.disclosureText`, e.g., `Tautan afiliasi` or `#afiliasi`) on the CTA beat, and remind the creator in `publish-manifest.json` to include clear disclosure in the platform post caption/bio.

### `FUN-005` Honest Trade-Offs Increase Conversion
In `vs-comparison` and `spec-breakdown` episodes, every recommended product or option should state **who it is NOT for** or at least one honest limitation (e.g., *"Cocok buat kerja ringan, tapi kurang pas buat gaming berat"*). Balanced reviews consistently achieve higher saves, higher trust, and stronger Link Bio conversion than one-sided praise.

### `FUN-006` Channel Content Mix Ratio (Recommended Operational Guideline)
To maintain strong organic reach while monetizing consistently, a healthy channel should target roughly:
- **50% ToFu Education/Insights** (builds reach & authority)
- **35% MoFu Comparisons & Breakdowns** (captures buying intent)
- **15% BoFu Direct Recommendations** (converts warm audience)
