---
name: legends-code-audit
description: Perform a read-only functional, code-quality, privacy and security audit of Legends General V3 or an explicitly specified branch; identify reproducible bugs and prioritize fixes.
---

# Legends Code Audit

Read root instructions, verify branch and actual source paths, then consult `legends-web-development/references/project-map.md`. Default to read-only audit; do not silently fix, merge or deploy. Use isolated local test data, not real customer messages or destructive actions.

## Audit passes
- Inventory actual pages/components, products, translations, asset paths and V2 external links. Compare IDs, category coverage, rack load facts, sample labels and approved specs. Inspect metadata including robots, canonical, OG image and static hosting base paths. No invented SEO claims.
- Walk through slideshow including pause/reduced motion, search, minimum load and category filters, sorting, no-results state, dimension-to-quote transfer, compare/favorites/request add/remove/persistence, modal open/close/Escape/focus restoration, theme and AZ/RU/EN.
- Inspect innerHTML and template interpolation for untrusted input, escaping, URL validation, unsafe navigation, localStorage corruption, personal information/credentials, external dependencies, published assets and deployment permissions. Static sites have a different threat model from API servers; distinguish proven vulnerabilities from hardening suggestions.
- Confirm WhatsApp recipient +994 50 299 10 22 and message encoding from approved data; intercept or inspect links locally, never send real messages as a test. Validate required form fields and numeric boundaries; do not imply the static prototype sends or stores a message itself.
- Run syntax checks, relevant build/lint/dependency checks only in the intended codebase and report exact scope. Use browser console/network and real interaction tests when possible. Use current official docs to verify dependencies/APIs; do not install arbitrary third-party skills or execute unreviewed scripts.
- Check maintainability: duplicated handlers/data, invalid states, focus lifecycle, accessibility, dead links, missing tests, client-only metadata and content rendering.

## Report
For each finding: P0 critical, P1 high, P2 medium or P3 low; exact file/line, reproduction, expected/actual behavior, impact, evidence, minimal fix and regression test. Separate confirmed, potential and NOT TESTED. For security findings avoid unverified exploit claims. Summarize top risks and proposed PR sequence. No code change without a remediation request.
