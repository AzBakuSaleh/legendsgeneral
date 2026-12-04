---
name: legends-web-development
description: Implement and maintain Legends General V3 website changes, including catalog, navigation, localization, theme, photos, typography and responsive behavior. Use when editing or planning this repository's V3 frontend.
---

# Legends Web Development

## Start with the correct target
- Read root AGENTS.md and identify the current branch and requested target. V3 is `v3/index.html`, `v3/style.css`, `v3/app.js`, `v3/content.js`, and `v3/assets/`. It is a standalone static prototype, not the root Next.js application.
- Reference: https://seyf.az/. V3 preview: https://azbakusaleh.github.io/legendsgeneral/v3/. Existing V2: https://legends-general-actual-preview.onrender.com/.
- Treat V2 as a source for approved company information and real product routes, not an implementation target. Never modify V2, main or live deployments when asked to work only on V3. Inspect actual deployment configuration before any release.
- Read `references/project-map.md` for verified structure and current gaps.

## Workflow
1. Inspect the actual files, current diff and affected UI. For a visual request capture current/reference browser screenshots if possible. Use project-approved assets, not copied third-party logos/photos/source code.
2. Make the smallest coherent change in an isolated branch. Preserve approved anthracite/white/red brand colors, layout intent, all existing features and validated product data.
3. For styles use existing semantic tokens in style.css rather than one-off per-page color patches. Keep photos in natural colors and preserve their intrinsic proportions; use contain for product imagery. Keep consistent typefaces with Azerbaijani Ə/ə and Cyrillic support. Never claim glyph coverage without evidence.
4. For catalog changes keep category, product IDs, links, hero data and all three locale strings synchronized. Per-shelf and total rack loads are separate quantities. Dimensions are forwarded for a quote, not a stock/fit guarantee. Do not invent prices, certification, technical ratings, delivery guarantees or product photos.
5. For behavior changes test keyboard, focus, Escape, state restoration, filters, errors and mobile tap targets. Use safe DOM rendering for all external/user-controlled input. No secret or sensitive client data in published assets.
6. Use `legends-design-qa` for visual regression and accessibility checks; `legends-code-audit` for security/functional review; `legends-release-qa` before release.
7. Provide an Azerbaijani summary with changed files/commit, test evidence, and untested or failed checks. The user wants actual results and links rather than code snippets. No merge/deploy without explicit authorization for the target and revision.

## Definition of done
The requested change works; no known regressions in affected functionality, AZ/RU/EN and light/dark/system behavior where supported; source and rendered behavior have been verified as far as tools allow. A successful build alone does not prove visual fidelity or security.
