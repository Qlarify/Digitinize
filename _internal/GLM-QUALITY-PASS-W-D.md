# W-D quality pass — report table (21-11-2026, glm/website-revamp, local)

Scope: all 17 pages on this branch (home, 404, hub, /our-work, /about, 12 articles).

| Check | Result | Action taken |
|---|---|---|
| No-JS fallback | Mobile nav was JS-only (menu button dead, links hidden without JS) | `<noscript><style>` block added to all 17 pages: nav links render as a column ≤880px, menu button hidden. Hub filters degrade (all items shown without JS). Timecode static, hero reveal is CSS-only. |
| Heading order | Real h1→h3 jumps on /insights hub, /our-work, /about; index.html false-positive from my checker, verified fine | hub and our-work got `<h2 class="sr">` section labels before the item grids; /about "In numbers" h3 → h2 (same visual style kept). |
| Meta description | Missing on 404 | Added (canonical deliberately omitted on the noindex 404). |
| Alt text | No `<img>` in any body — all visuals are inline SVG, decorative ones `aria-hidden`, functional icons sit inside labelled links | Nothing to fix. |
| Image sizes | Only og-cover.png (60 KB, 1200×630, head only); logo.png 4.5 KB unused in body | Nothing to fix. |
| CLS-prone layouts | All video frames and embeds use `aspect-ratio` boxes (space reserved); fonts load with `display=swap`; sticky header is fixed-height | Nothing to fix. |
| Broken internal links | 0 broken local hrefs across all 17 pages (scripted check, 16 content pages + 404) | Nothing to fix. |
| Sitemap coverage | 16 URLs, every indexable page covered (404 excluded by design) | Nothing to fix. |
| JSON-LD | Article + BreadcrumbList parse on all 12 articles; CollectionPage/AboutPage on hub and about | Nothing to fix. |
| Viewport/overflow | Home, hub, articles, /our-work, /about verified no horizontal overflow at 1280 and 375 (browser-measured) | Nothing to fix. |

Verification: audit re-run after fixes reports zero issues; heading-order checker bug fixed
(it now tracks level per heading). Committed with the fixes.
