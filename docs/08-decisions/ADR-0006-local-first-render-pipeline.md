# ADR-0006: Local-First CLI Render Pipeline

**Status:** ACCEPTED
**Authority Level:** 4
**Decision Type:** Architecture Decision Record
**Baseline:** Phase 0

---

## 1. Context

Remotion supports both local CLI rendering (on the creator's workstation using bundled Chromium + FFmpeg) and distributed cloud rendering via AWS Lambda (`@remotion/lambda`). Reelcraft must decide the MVP execution and rendering topology.

## 2. Decision Drivers

- Zero recurring fixed infrastructure cost (`NFR-001`, Product Constitution 2.9);
- Solo creator target volume in MVP (4 to 10 videos per week, each 25 to 50 seconds long);
- Fast local debugging, visual previewing, and direct file access to local recorded audio and B-roll assets;
- Avoidance of premature AWS IAM, S3 bucket, and cloud billing complexity.

## 3. Considered Options

### Option A: Local-First CLI Render Pipeline (`scripts/render-episode.ts`)
Bundle and render episodes locally using Remotion's Node/CLI APIs (`@remotion/bundler` + `@remotion/renderer` or `remotion render`) writing outputs to git-ignored `out/<episode-id>/`.
- **Advantages:** Rp 0 cloud bills, zero cloud setup overhead, direct local access to large B-roll `.mp4` and `.wav` files, instant iteration.
- **Disadvantages:** Rendering speed is bounded by local CPU cores (typically 30 to 120 seconds for a 35-second 1080p vertical video).

### Option B: AWS Lambda Distributed Rendering (`@remotion/lambda`)
- **Advantages:** Concurrent batch rendering of hundreds of videos in minutes.
- **Disadvantages:** Requires AWS account, S3 asset uploads, IAM setup, ongoing compute/storage costs, and unnecessary operational burden for MVP volume.

## 4. Decision

Adopt **Option A**: a **Local-First CLI Render Pipeline** for MVP and early V1. Cloud rendering (`@remotion/lambda`) is explicitly deferred until measured production volume justifies a future ADR (e.g., sustained batch needs exceeding 20+ videos per day).

## 5. Rationale

For a solo creator or small team producing 4 to 15 high-craft affiliate videos per week, local rendering takes only 1 to 2 minutes per episode at Rp 0 compute cost, eliminating cloud friction while keeping the core Remotion compositions 100% compatible with future Lambda scaling if ever needed.

## 6. Consequences

### Positive
- Zero monthly cloud bills and zero secret cloud credentials to manage in MVP.
- Local human voiceovers and B-roll clips render without uploading gigabytes to S3 first.

### Negative / Trade-offs
- Heavy batch renders (10+ videos) should run sequentially via a future local queue script rather than simultaneously saturating workstation RAM.

## 7. Constraints and Guardrails

- All rendered binaries (`out/*.mp4`, `out/**/*.png`) MUST be git-ignored so repository history never bloats with video binaries.
- Keep Remotion compositions pure and portable (avoiding OS-specific hardcoded paths) so future cloud rendering remains a clean additive option.

## 8. Verification

- `.gitignore` excludes `out/`.
- `npm run render -- <sample-episode>` produces a valid local H.264/AAC `.mp4` and `publish-manifest.json` with zero network calls required.
