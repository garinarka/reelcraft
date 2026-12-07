# BangMotion x Remotion Motion System Specification

**Status:** APPROVED (Phase 0 Baseline)
**Authority Level:** 5

---

## 1. Purpose

This specification translates **BangMotion** (`bangtutorial/bang-motion`) cinematic motion-graphics principles into deterministic, reusable **Remotion (React + TypeScript)** primitives (`ADR-0002`). The goal is to ensure every rendered video feels alive, intentional, and editorial rather than looking like a flat PowerPoint slide deck or generic AI template.

---

## 2. Core Choreography Principles

### 2.1 Continuous World Over Slide Cuts
Traditional automated videos fade Scene 1 to black and fade Scene 2 in. Reelcraft forbids slide-deck fade chains as a default transition. Instead:
- Every composition runs inside a persistent **`CameraStage`** that maintains continuous spatial momentum (gentle push-in `1.00 -> 1.05`, subtle horizontal drift, or spring-driven camera pan across a unified canvas).
- Scene transitions use **directional whip/pan carries**, **masked wipe reveals**, **scale-through anchors**, or **beat-synced hard cuts with motion carry** (an element from beat N transforms or exits along the same vector that beat N+1 enters).

### 2.2 Spring Physics Over Linear Easing
Linear CSS interpolation feels robotic. All structural entrances and focal emphasis must use Remotion's deterministic `spring()` calibrated through three Brand Pack motion profiles:

| Profile | `damping` | `stiffness` | `mass` | Best Niche Feel |
| :--- | :---: | :---: | :---: | :--- |
| `editorial` | `20` | `140` | `0.9` | Keuangan, Buku, Edukasi tenang (`editorial-paper`) |
| `snappy` | `16` | `220` | `0.8` | Tech, Gadget, Komparasi cepat (`studio-slate`) |
| `kinetic` | `13` | `260` | `0.75` | High-energy hooks, rapid listicles, promo edukatif |

Zero uncontrolled bouncing overshoot that hurts text legibility. Exits must be slightly faster than entrances (`~65%` of entrance duration) to maintain snappy short-form pacing.

### 2.3 Staggered Hierarchy (The 3-Layer Beat Rhythm)
Never animate every element on screen at frame 0 simultaneously. Each scene beat unfolds in a disciplined 3-layer stagger (typically 3 to 5 frames apart at 30fps):
1. **Anchor (Frame 0):** Context kicker, divider line, or product/media frame locks in.
2. **Hero Message (Frame +4 to +6):** Main headline, comparison bar, or monumental number animates via mask slide or kinetic word stagger.
3. **Supporting Proof (Frame +10 to +14):** Context detail, verdict pill, or subtle callout arrives cleanly without competing with the active spoken caption.

### 2.4 Anti-Still-Frame Continuity (`COMP-001`)
To comply with TikTok Shop and Shopee Video high-quality video rules and hold viewer attention:
- No frame sequence may remain completely frozen for more than `2.5` seconds.
- Even during a spoken explanation beat, at least two subtle living signals persist: (a) gentle continuous `CameraStage` drift (`0.5%` to `3%` scale or subtle parallax), (b) active word-level `DynamicCaptions` progress, and (c) top subtle episode progress indicator or micro-data animation.

---

## 3. Universal 9:16 Safe Zone Specification (`1080x1920`)

All components consume coordinates exclusively from `src/motion/safe-zone.ts`:

```text
+------------------------------------------+  y = 0
|        TOP UNSAFE ZONE (240px)           |  Status bar, Following/FYP tabs
+---+----------------------------------+---+  y = 240
| L |                                  | R |
| E |     ACTIVE SAFE CONTENT BOX      | I |  Right Unsafe (160px):
| F |     x: 64..920  (w: 856px)       | G |  Avatar, Like, Comment, Share
| T |     y: 240..1440 (h: 1200px)     | H |
|   |                                  | T |
| 6 |   - Header / Kicker: y 260..340  | 1 |
| 4 |   - Main Stage:      y 360..1160 | 6 |
| p |   - Dynamic Caption: y 1190..1390| 0 |
| x |   - Disclosure Tag:  y 1400..1435| p |
+---+----------------------------------+---+  y = 1440
|       BOTTOM UNSAFE ZONE (480px)         |  Username, Post Caption, Audio,
|       (Includes Yellow Basket HUD)       |  TikTok Shop / Shopee Cart Bar
+------------------------------------------+  y = 1920
```

### `SafeZoneOverlay` Rules
- Available as a dev toggle inside Remotion Studio showing semi-transparent crimson masks over unsafe areas and labeled guides (`TikTok/Shopee Cart`, `Right Action Rail`, `Top Tabs`).
- Strictly disabled (`false`) during CLI production renders.

### Zero-Overflow Camera & HUD Layer Separation (`BUNDLE-004`)
- `CameraStage` splits rendering into two strictly isolated layers:
  1. **Camera Layer (Clipped `SAFE_ZONE` viewport):** Contains scene visuals inside `STAGE_INNER` (`24px` inner bleed margin on left/right -> `x: 88..896`, `width: 808px`) with restrained camera scale (`1.00..1.02`) and pan (`±8px`) so zero pixels ever cross `SAFE_ZONE` boundaries.
  2. **Static HUD Layer (`hudOverlay`):** Contains `TopWindowBar`, `DynamicCaptions`, episode progress bar, `CreatorWatermark`, and `SafeZoneOverlay`. HUD elements never zoom or pan with the camera and always enforce `boxSizing: 'border-box'`.

### `CreatorWatermark` Anti-Repost Placement Contract (`FR-023`)
- `corner-safe`: Anchored cleanly at top-left Safe Zone edge (`x: 64`, `y: 248`) above primary scene headlines.
- `scene-shift` (default): Rotates deterministically by `sceneIndex % 3` across three negative-space slots strictly inside the Safe Zone:
  1. Slot 0: Top-left Safe Zone header band (`x: 64`, `y: 248`)
  2. Slot 1: Top-right Safe Zone header band (`right edge x: 912`, `y: 248`)
  3. Slot 2: Lower negative-space rail right above the Caption Band (`right edge x: 912`, `y: 1152`)
- `off`: Renders nothing.
- Never includes third-party platform logos (TikTok/IG/YouTube/Shopee/CapCut) so one master `.mp4` remains safe for cross-posting.

---

## 4. MVP Composition Archetypes

### 4.1 `explainer-hook` (Education -> Solution Funnel)
- **Beat 1 (Hook, 0 to 3s):** Monumental kinetic headline with accent highlight wipe + subtle camera push-in + riser SFX.
- **Beats 2..N (Concept & Data):** Alternates between bold editorial typographic statements, animated stat bars/counters, and optional hybrid media cutouts (avoiding identical repeated layouts back-to-back).
- **Final Beat (CTA End-Card):** Clean summary anchor + single actionable CTA inside Safe Zone + subtle affiliate disclosure tag.

### 4.2 `vs-comparison` (Buyer Dilemma -> Clarity)
- **Beat 1 (Hook, 0 to 3s):** Split-tone framing introducing Option A vs Option B with sharp focal question.
- **Beats 2..N (Criteria Showdown):** Animated side-by-side or vertical dual-bar comparison (`accentPrimary` vs `accentSecondary`) with crisp `tabular-nums` values and subtle winner indicator stamp.
- **Verdict Beat:** Clear "Pilih A kalau... / Pilih B kalau..." + honest caveat (`FUN-005`).
- **Final Beat (CTA End-Card):** Single CTA pointing to Link Bio or Showcase.

### 4.3 `spec-breakdown` (Product / Tool Spotlight)
- **Beat 1 (Hook, 0 to 3s):** Product visual or hybrid footage reveal framed with crisp kinetic hook.
- **Beats 2..N (Feature Spotlights + Pros/Cons):** Feature callout badges, animated spec metrics, and an honest Pros vs Cons / "Siapa yang sebaiknya skip" beat.
- **Final Beat (CTA End-Card):** Single CTA + affiliate disclosure tag.

---

## 5. Hybrid Media Framing Rules (`COMP-004`)

When a scene includes `media` (real product PNG/JPG, hands-on B-roll MP4, or SaaS screen recording):
- **Product Cutouts / Photos:** Render inside a clean framed viewport (`ProductFrame`) using `objectFit: 'contain'` so product proportions are never stretched or cropped deceptively.
- **B-Roll / Screen Recordings:** Render either full-bleed background with a clean contrast scrim (when captions and kinetic callouts sit on top) or inside a clean rounded vertical/4:5 inset window anchored inside the Safe Zone.
- **Audio Hygiene:** B-roll clips default to `muted: true` so ambient room noise never fights the primary voiceover track.
