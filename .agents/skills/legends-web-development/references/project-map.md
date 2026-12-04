# Legends V3 project map

## Observed on the v3 branch when this pack was authored

- `v3/index.html`: shell, header/navigation, hero, category grid, two finder forms, comparison table, corporate request form and modal.
- `v3/style.css`: static CSS, design tokens on :root and [data-theme=dark], responsive breakpoints 1070/760/350px, reduced-motion rule.
- `v3/app.js`: DOM rendering, event delegation, locale/theme state, slideshow, search/load filtering, comparison/favorites/request lists, modal, WhatsApp URL generation. It uses innerHTML for generated markup and localStorage keys prefixed legends-v3-. Review escaping at trust boundaries; the presence of innerHTML alone does not establish an exploitable vulnerability.
- `v3/content.js`: AZ/RU/EN arrays, categories, rack product data, three hero slides, partner/guide content.
- `v3/assets/`: local logo, product and partner images.
- `v3/README.md`: describes an HTML prototype with external links to V2; no server/payment integration.
- Root `package.json`, `app/`, `components/`, `lib/` belong to the Next.js application, not the standalone V3 implementation. Root build/lint success alone cannot establish V3 readiness.

## Existing data and behavior
Six V3 groups: refler, dolablar, direkler, konteynerler, bag-mehsullari, yol-nisanlari. Racks: 120/500, 200/800, 500/1500, 1500/4500 kg (per shelf / whole rack). Reconfirm against approved product data before changing. Company WhatsApp in code: +994 50 299 10 22.
The prototype has AZ/RU/EN strings and a persisted two-state light/dark toggle. System mode is a desired enhancement, not presently implemented in the inspected V3 logic. Do not claim complete V2 feature parity: compare inventories and routes first. Existing product links may lead to V2; verify locale behavior and expected navigation before release.

## Guardrails
Retain reference-inspired structure while using Legends-owned brand assets. No unverified product specifications or false stock/price claims. Do not copy competitor source/assets. Existing image sample disclosures remain visible. Keep preview indexing/OG policies distinct from approved production settings; review metadata explicitly. Never treat a placeholder, screenshot or stale README as proof of current behavior.

## Tool selection
Use available browser/Playwright for rendered verification, Product Design Audit or Design QA where appropriate, Context7/official docs for current APIs, GitHub for isolated code changes, and Render or GitHub Pages only for an approved release target. Lighthouse, Graphify and security scanners are optional if actually available; inspect and trust-check any external package before installing it. Do not claim they are installed or run merely because they are named here.
