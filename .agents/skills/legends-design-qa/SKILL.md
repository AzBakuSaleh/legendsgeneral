---
name: legends-design-qa
description: Review or fix visual fidelity, typography, product photo framing, accessible controls, responsive layouts and theme consistency for Legends General V3.
---

# Legends Design QA

Use the current V3 preview and seyf.az as reference; compare rendered screens, not just HTML or extracted text. Preserve Legends General's approved brand identity and product content. Use `legends-web-development` for implementation and consult its project map.

## Verification sequence
1. Capture both sites' homepage, header/menu, hero, product groups, comparison, product listing, product details/quote flow at matching viewports. Record URL, viewport, theme, language, browser and revision. Reference pages can change; do not assume an old screenshot matches today.
2. Check 320, 360, 390, 430, 768, 1024, 1440 and 1920 CSS pixels. At minimum exercise desktop and 390px mobile. Test Chromium and, if available, WebKit/iOS Safari. Check no horizontal document overflow, clipped headings, obstructed controls, overlapping sticky bars, or unreadable product cards.
3. Explicitly choose Light and Dark, then System when implemented. Test background/text/border/focus/hover/selected/disabled pairs across header, dropdowns, cards, filters, inputs, comparison, modal and footer. Preserve intentional dark brand bands but do not leave content panels in a mismatched theme. Use measured WCAG AA contrast targets (4.5:1 normal text, 3:1 large text; 3:1 essential non-text controls).
4. AZ/RU/EN: verify Ə/ə, İ/ı, Ş/ş, Ğ/ğ, Ö/ö, Ü/ü, Ç/ç and Cyrillic glyphs in regular/bold headings and controls. Inspect actual rendered fonts if available. No fallback artifacts, clipped translations, or broken language switches.
5. Show complete product shapes in hero and cards; use intrinsic sizing and per-image framing, no stretching. Verify STOP sign, rack tops/legs, locker edges and doors. Do not distort or recolor real product photos. Retain sample labels.
6. Test keyboard focus order, Escape dismissal, focus restoration, accessible names, reduced motion, and carousel manual navigation. Prefer 44px comfortable touch targets.
7. Report evidence and priority for each discrepancy. Do not mark a mobile or theme combination PASS if not actually tested. Compare source design and implementation before proposing visual changes; do not redesign beyond scope.

## Output
Give a concise Azerbaijani report with page/component, expected vs actual, screenshot/evidence if available, severity, fix and retest. Distinguish visual fidelity from aesthetic opinion. Never claim pixel-perfect reproduction without side-by-side evidence.
