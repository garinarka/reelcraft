# Reelcraft Motion & Visual Design System (`DESIGN.md`)

**Status:** APPROVED (Phase 0 Baseline)
**Authority Level:** 5
**Aesthetic Philosophy:** Editorial Motion Craft over Generic AI Slop
**Canvas Baseline:** 9:16 Vertical Short-Form (`1080x1920`, 30fps default, optional 60fps for high-speed kinetic cuts)

---

## 1. Visual Identity & Anti-Slop Philosophy

Reelcraft is a multi-niche programmatic video engine, not a generic slideshow generator. Every video produced by Reelcraft must look like it was crafted by an intentional motion designer rather than assembled by an automated marketing template.

Traditional automated short-form videos fail because they reuse identical boxed cards, neon purple AI gradients, slow PowerPoint fade transitions, and robotic subtitle bars. Reelcraft forbids those patterns.

### Core Anti-Slop Design Dials (Engine Defaults)

Individual Brand Packs tune these dials within safe bounds, but every Brand Pack must declare them explicitly:

- **`DESIGN_VARIANCE` (Range 4 to 7):** Structured safe-zone discipline paired with asymmetric editorial compositions, bold scale contrast, and focal typography. Never repetitive 3-box grids on every scene.
- **`MOTION_INTENSITY` (Range 5 to 8):** Dynamic, continuous camera movement, spring-based momentum, staggered micro-entrances, and rhythm synced to voiceover cadence. Zero static still-frame holds exceeding 2.5 seconds.
- **`VISUAL_DENSITY` (Range 3 to 5):** Generous negative space tuned for mobile phone screens viewed at arm's length. Every frame delivers one unmistakable focal idea plus synchronized captions.

---

## 2. Multi-Niche Brand Pack Architecture

Because Reelcraft serves multiple niches and social media accounts, the engine never hardcodes colors, fonts, or decorative textures inside core compositions. All aesthetics are injected via a typed **Brand Pack** (`BrandPack`).

Each Brand Pack defines:

1. **Color Token Set:**
   - `canvas`: Primary background surface (solid, subtle grain, or directional editorial gradient).
   - `surface`: Secondary panel or callout backdrop.
   - `inkPrimary`: High-contrast primary text color (minimum WCAG AA `>= 4.5:1` for body/captions, `>= 7:1` preferred for mobile outdoor legibility).
   - `inkSecondary`: Supporting metadata and label ink (`>= 4.5:1`).
   - `accentPrimary`: Focal highlight color used for key numbers, verdict badges, and active spoken caption word.
   - `accentSecondary`: Contrast highlight used strictly for comparisons (e.g. Option A vs Option B, Myth vs Fact).
   - `danger` / `positive`: Semantic verdict colors for comparison ticks, warning callouts, and pros/cons.
2. **Typography Pair:**
   - `displayFont`: High-impact headline and monumental numeral typeface.
   - `bodyFont`: Clean humanist sans for callouts, specs, and dynamic captions.
   - `monoFont`: Reserved strictly for technical specs, prices, benchmark numbers, and data timestamps (using `tabular-nums`).
3. **Motion Personality:**
   - Spring stiffness/damping profile (`snappy`, `editorial`, `kinetic`).
   - Transition style (`camera-pan`, `scale-through`, `wipe-mask`, `cut-on-beat`).
4. **Surface Texture & Atmosphere:**
   - Optional subtle film grain, dot matrix, paper texture, or clean matte backdrop. Never heavy glowing neon blur blobs on black backgrounds unless explicitly approved for a specific tech niche pack.

### Reference MVP Brand Packs (Initial Two Packs)

To prove multi-niche separation in MVP without bloating scope, Phase 2 ships with two distinct reference Brand Packs:

1. **`editorial-paper` (Edukasi, Keuangan, Buku, Self-Improvement):**
   - Warm Off-White Canvas (`#F7F4EE`), Charcoal Ink (`#18181B`), Deep Forest Accent (`#14532D`), Warm Amber Highlight (`#B45309`).
   - Display serif + clean sans (`Fraunces` + `Plus Jakarta Sans`), subtle paper grain, composed editorial motion.
2. **`studio-slate` (Tech, Gadget, AI Tools, Komparasi Produk):**
   - Matte Deep Graphite Canvas (`#111317`), Crisp Off-White Ink (`#F4F4F5`), Electric Cobalt (`#2563EB`) vs Warm Coral (`#EA580C`) comparison pair.
   - Geometric sans + tabular mono (`Space Grotesk` + `Inter` + `JetBrains Mono`), snappy spring physics, crisp grid accents.

Additional Brand Packs (such as Skincare/Health or Lifestyle) are added purely as new data/token modules without changing engine code.

### Orthogonal Visual Style Presets (`ADR-0007`)

Independent of `BrandPack` colors and typography, each episode chooses a `visualStyle` preset so one channel can vary its visual rhythm across daily uploads:

1. **`neo-window` (Neo-Editorial Motion UI):** Persistent top window bar (`● ● ● | Topik | @handle`), tactile bordered cards with crisp hard offset shadow, numbered steppers (`1 -> 2 -> 3`), 2-tone diagonal slash wipe transitions, crisp bordered caption pill, and interactive 3-step checklist CTA.
2. **`clean-showcase` (Centered Editorial Showcase):** Symmetric centered composition, refined soft-elevation showcase cards, compact progress dots (`1/3`), floating pill captions (2 to 4 words with accent active word), and comment-reply mockup CTA.
3. **`punchy-kinetic` (Fast Kinetic & Pop-Out):** High-energy accent-striped framing, bouncing numbered step badges, tilted pop-out verdict stamps, bold compact 1 to 3 word captions, and snappy beat cuts.

---

## 3. Typography & Mobile Legibility Rules

Short-form videos are watched predominantly on 6-inch mobile screens, often in bright lighting or while scrolling fast.

- **Hook Headline (`0.0s - 3.0s`):** `72px` to `104px` on `1080x1920` canvas, maximum 6 to 8 words per beat, tight line-height (`1.05` to `1.12`), instant readability in under 0.8 seconds.
- **Section / Scene Title:** `56px` to `76px`, maximum 2 lines.
- **Body / Spec Callout:** Minimum `36px` (`38px - 44px` recommended). Text smaller than `28px` is strictly forbidden anywhere on the canvas except subtle legal/affiliate disclaimer micro-labels (`>= 24px`).
- **Dynamic Spoken Captions:** `48px` to `58px`, bold weight, maximum 3 to 5 words visible per chunk, active spoken word highlighted with `accentPrimary` pill or scale pop, paired with subtle high-contrast backing or clean stroke/shadow so captions remain readable over any footage.
- **Numerical Alignment:** All prices (`Rp 149.000`), percentages (`+34%`), and specs (`120Hz`, `5000mAh`) must use `font-variant-numeric: tabular-nums` so animated counters never jitter horizontally.

---

## 4. Platform 9:16 Safe Zone Contract (`1080x1920`)

Social media platforms overlay navigation bars, like/comment/share buttons, captions, audio tickers, and TikTok Shop / Shopee Video product baskets directly on top of the video.

Every Reelcraft composition MUST enforce this conservative **Universal Safe Zone** (intersection of TikTok, IG Reels, YouTube Shorts, and Shopee Video UI chrome):

- **Top Unsafe Margin:** `0px` to `240px` (status bar, Following/For You tabs, search icon).
- **Bottom Unsafe Margin:** `1440px` to `1920px` (480px reserved for username, caption text, audio bar, and TikTok/Shopee yellow product basket).
- **Right Unsafe Margin:** `920px` to `1080px` (160px reserved for profile avatar, like, comment, bookmark, share buttons).
- **Left Margin:** `0px` to `64px` (breathing margin and curved phone screen bezel tolerance).
- **Active Safe Content Box:** `x: 64px..920px` (`width: 856px`), `y: 240px..1440px` (`height: 1200px`).

Background visuals, atmospheric elements, and full-bleed B-roll extend across the full `1080x1920` frame. All text, charts, product labels, dynamic captions, and CTA prompts MUST remain strictly inside the Active Safe Content Box.

A built-in `SafeZoneOverlay` toggle MUST be available in Remotion Studio preview mode and MUST automatically disable during production MP4 renders.

### First-Party Creator Ownership Watermark (`CreatorWatermark`)

To deter unauthorized reposting without violating cross-platform watermark rules (`COMP-005`) or obstructing primary visuals:
- Renders text-only creator handle (e.g., `@catatanfinansial`) with zero social platform icons, calibrated opacity (`0.30` to `0.45` default), and crisp `22px` typography.
- Placed strictly inside dedicated negative-space slots within the Active Safe Content Box (`x: 64..920`, `y: 240..1440`).
- Supports three Brand Pack modes: `scene-shift` (default anti-repost mode rotating cleanly across safe negative-space anchors per scene), `corner-safe` (fixed top-left Safe Zone edge), and `off`.

---

## 5. Copywriting & Indonesian Language Discipline

Every on-screen phrase and voiceover script must sound like a sharp, trustworthy Indonesian creator talking to a friend, never a translated corporate brochure or hyperbolic AI script.

- **Zero Em Dashes (`\u2014`):** Never use em dashes in titles, captions, or scripts.
- **Banned AI Slop Phrases:** Avoid generic hooks like *"Di era digital saat ini..."*, *"Tahukah kamu bahwa..."*, *"Rahasia mengejutkan yang disembunyikan..."*, *"Wajib punya sekarang juga!"*, or *"Game changer!"*.
- **Preferred Indonesian Hook Patterns:** Specific friction, direct comparison, clear numbers, or counter-intuitive facts (contoh: *"Banyak orang beli TWS 200 ribuan salah lihat 1 spek ini"*, *"Niacinamide 10% belum tentu lebih bagus dari 5%"*).
- **Honest Affiliate Tone:** Frame products as curated tools or contextual options backed by clear reasons, never manufactured urgency or fake emotional stories.

---

## 6. Motion Anti-Patterns (Strictly Forbidden)

1. **No PowerPoint Slide Decks:** Never clear the whole screen with a flat opacity fade between bullet-point slides. Use camera continuity, object persistence, or masked reveals.
2. **No Dead Frames:** Every beat must maintain subtle life (gentle camera drift, progress pacing, kinetic emphasis, or visual state evolution) so the video never reads as a still-frame screenshot.
3. **No Card Fatigue:** Do not wrap every single bullet point inside identical rounded glassmorphism cards with drop shadows. Use typography hierarchy, split-screen dividers, monumental numbers, and clean animated diagrams.
4. **No Fake Product Distortion:** Never warp, over-saturate, or fabricate physical product visuals to exaggerate real-world results.
