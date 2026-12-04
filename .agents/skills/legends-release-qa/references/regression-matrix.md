# V3 regression matrix

Record commit, branch, test environment and PASS/FAIL/NOT RUN per case. Use synthetic input; never actually send a WhatsApp message.

| Area | Test | Expected |
|---|---|---|
| Smoke | Home, assets, console, deployed subpath | No runtime errors or missing local assets |
| Header | Desktop/mobile navigation, search, menu | Correct destinations, no clipping |
| Hero | All 3 slides, next/prev/dots/pause | Correct product and complete image; reduced motion respected |
| Catalog | Every category and no-result search | Correct counts, products and readable empty state |
| Filters | 120/200/500/1500 thresholds, ascending/descending sort | Correct per-shelf filtering, no total-load confusion |
| Compare | Three slots, different/duplicate choices | Values correctly matched to product; clear behavior |
| Lists | Favorite/compare/request add/remove/reload | Correct IDs, counts and persistence |
| Modal | Open, keyboard traversal, Escape, close, return | Accessible dialog, restored focus |
| Quote | Valid/missing/invalid dimensions and required fields | Valid values carried to quote; no false guarantee |
| WhatsApp | Inspect generated link for synthetic request | Correct official recipient and encoded values; no send |
| Language | AZ/RU/EN, persistence, every dynamic section | No raw keys, missing text, wrong lang or broken links |
| Theme | Light/dark/system if implemented; reload | Matching panel/text/control colors; correct persistence |
| Mobile | 320/360/390/430 CSS px | No overflow, inaccessible controls or cropped key products |
| Desktop | 768/1024/1440/1920 CSS px | Balanced layout and no overlap |
| Assets | Every product and partner image | Natural ratio, valid src and appropriate sample label |
| Metadata | Title, description, OG image, robots | Approved metadata and accessible image; preview policy preserved |

For visual review use legends-design-qa; for deeper security and bug review use legends-code-audit. System mode and full V2 parity are not assumed present. A missing feature requested for the release is a blocker, not an automatic pass.
