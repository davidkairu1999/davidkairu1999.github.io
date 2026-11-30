# Verification record

## Local release validation — 30 November 2026

The following results were measured against the local production build before publication. They establish local validation, not a successful GitHub deployment or live-host verification.

Runtime: **Node.js 24.22.3**, **npm 11.19.1**. Browser checks used Playwright with Chromium.

| Check | Measured result |
| --- | --- |
| `npm ci` | Passed; 248 packages audited, no vulnerabilities reported |
| `npm run lint` | Passed |
| `npm run typecheck` | Passed |
| `npm test` | 73 tests passed across 2 files |
| `npm run build` | Passed |
| `npm run test:e2e` | 20 of 20 production-preview tests passed |
| Responsive layout | No horizontal overflow at 375, 768 or 1440 CSS pixels |
| Accessibility | No axe violations in the configured WCAG 2/2.1/2.2 A/AA checks; expanded mobile and tablet navigation included |
| Keyboard behavior | Tested in the production browser suite |
| Screenshot review | Desktop, tablet and mobile screenshots visually inspected |
| Publication hygiene | Pattern-based secret scan and review of 34 staged files completed; no real secrets or private filesystem paths found |

The secret scan identified a synthetic credential-bearing URL in a negative validation test. It was reviewed as test data, not an actual credential. Pattern scanning and manual review reduce exposure risk but do not prove the absence of every possible secret.

### Production bundle

| Asset | Built size | Gzip size |
| --- | ---: | ---: |
| JavaScript | 253.90 kB | 78.59 kB |
| CSS | 30.08 kB | 7.33 kB |
| HTML entry | 1.92 kB | 0.77 kB |

Sizes are Vite build measurements for this release candidate. They are not network-transfer measurements from the live host.

### Lighthouse

Lighthouse **13.6.0** was run against the local production preview with a **mobile form factor and simulated throttling**.

| Category | Score |
| --- | ---: |
| Performance | 100 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 100 |

Measured first contentful paint: **0.8 s**; largest contentful paint: **0.8 s**; total blocking time: **10 ms**; cumulative layout shift: **0**; speed index: **0.8 s**.

The additional **agentic-browsing** category scored **50**. The site does not provide `llms.txt` or ARD; those discovery features are outside the requested portfolio scope. This category is separate from the four scores above.

These are local lab results. Scores and timings can vary by hardware, network, browser and hosting conditions; they are not guarantees of real-user performance or complete accessibility conformance.

### Local evidence artifacts

Generated evidence is ignored by Git and is not part of the production artifact:

- `.qa/desktop-1440.png` and `.qa/desktop-1440-viewport.png`
- `.qa/tablet-768.png` and `.qa/tablet-768-viewport.png`
- `.qa/mobile-375.png` and `.qa/mobile-375-viewport.png`
- `.qa/lighthouse-mobile.report.html`
- `.qa/lighthouse-mobile.report.json`

The delivery report provides links to the local screenshot files. Playwright reports and failure artifacts, when generated, also remain outside source control.

## Deployment evidence

Publication follows local validation. The successful run must correspond to the pushed commit, and the final HTTPS website must be checked for asset loading, navigation and project filtering. Local test results alone do not establish either condition.

The deployment commit, actual Actions run URL and live smoke-test outcome are recorded in the final delivery report. Subsequent releases can be traced through the repository’s [Actions history](https://github.com/davidkairu1999/davidkairu1999.github.io/actions).

## Evidence boundaries

All 100 original curriculum projects remain Planned, with zero completed. Project 000 is excluded from those statistics. The source index’s IDs, names, levels and ordering were compared with the bundled curriculum. Gideon and Stacy remain explicitly work in progress; their private source code was not needed for the portfolio.

Automated accessibility checks cover a useful subset of defects. Keyboard testing and screenshot review supplement them, but no claim of complete WCAG conformance or testing with every assistive technology is made. A failed required check blocks deployment until corrected.
