---
name: legends-release-qa
description: Verify Legends General V3 changes before review or deployment using syntax checks, browser regression matrix, metadata/asset checks and a guarded release checklist.
---

# Legends Release QA

Read the project map in `legends-web-development/references/project-map.md`. Verify target branch, requested release URL and current revision before testing. V3 is static; Next.js CI is not a V3 test suite.

## Run before review
- From repository root: `git status --short`, `git diff --check`, `node --check v3/content.js`, `node --check v3/app.js`. Inspect changed files and paths; confirm no unrelated changes, unapproved assets, credentials or certificate originals.
- Serve `v3/` locally with a trusted static server if available, or serve the repository root and navigate to /v3/. Also test the GitHub Pages /legendsgeneral/v3/ base path. Do not assume root-relative URLs work under a subpath.
- If Playwright is available, automate the matrix in `references/regression-matrix.md`. Otherwise execute available browser checks and mark missing checks NOT RUN. Check console errors and failed local network requests. Use screenshots as evidence.
- For changes to the root Next.js app only, use its actual package scripts (npm ci, typecheck, lint, build) and repository certificate asset guards. Do not install or modify dependencies just to test standalone V3. Run npm audit for relevant dependency changes; separate findings from V3 runtime exposure.
- If Lighthouse is available, capture actual measured performance/SEO/accessibility results, URL, viewport and conditions. Never invent scores. Compare against baseline rather than promise universal performance.
- Verify metadata and share image availability with the actual deployed URL. Do not remove noindex from a preview by default.

## Release gate
All required scoped checks must pass, or clearly state remaining blockers. Open a separate PR with evidence and rollback instructions. No merge, push to production branch or deploy without explicit approval. Confirm exact commit, deployment status and live smoke tests after an authorized release. If deployment or browser verification is unavailable, label it accurately. Never equate a committed change with a live change.
