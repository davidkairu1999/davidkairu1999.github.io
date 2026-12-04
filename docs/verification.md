# Verification record

## Level 6 integration — 3 December 2026

Projects 051–060 record ten verified independent Cloud and DevOps releases, exact published commits and matching successful GitHub Actions runs. The catalog contains **60 Implemented, 40 Planned and 0 Completed** entries. Project 000 remains separate. Personal documentation review, walkthrough and independent-change flags remain false.

| Check | Actual local result |
| --- | --- |
| Clean locked install | PASS — 241 packages installed, 248 audited; zero known vulnerabilities |
| ESLint / strict TypeScript / production build | PASS on Node 24.22.3 and npm 11.19.1 |
| Vitest / React Testing Library | PASS — 79 tests across five files, 2.13 seconds |
| Complete production-browser suite | PASS — 69 Chromium tests, 36.3 seconds with two workers |
| Separate npm audit | PASS — zero known vulnerabilities; lock inventory includes optional platform packages |
| Level 6 records and assets | Ten exact titles/statuses/source links, eleven loaded 1440px PNGs, final SHA/CI references and pending learning checked |
| Responsive/accessibility | 375/768/1440px, keyboard-expanded capstone, zero configured axe violations, no document overflow or page errors |
| Preservation | All 50 earlier repositories unchanged; 66 protected portfolio files including 55 prior public assets and the original curriculum retained |

The existing 56 browser checks run alongside thirteen Cloud and DevOps checks. Two focused catalog tests verify the new records and truthful counts. Ten terminal PNGs render actual committed demonstrations with source-commit footers; Project 060 also has a byte-identical copy of its actual desktop portal capture. The individual transcripts identify native Mac or isolated Linux CI execution. These images are evidence, not public cloud service URLs.

Production output measured 441.63 kB JavaScript (126.23 kB gzip), 32.55 kB CSS (7.80 kB gzip) and 1.92 kB HTML (0.77 kB gzip). These are build sizes, not performance benchmarks. Lighthouse was not rerun.

The workflow uses Ubuntu 24.04 and downloads Chromium without elevated system-package installation. Actual validation and Pages deployment must succeed at this published commit; local checks alone do not establish deployment. Matching deployment and live browser/source/image-hash results are recorded after publication in the [consolidated Cloud and DevOps batch report](https://github.com/davidkairu1999/project100-index/blob/main/docs/batch-051-060-report.md). Historical verification sections below retain their original scope and counts.

## Level 5 integration — 2 December 2026

Projects 041–050 record ten verified independent systems releases, exact published commits and successful matching GitHub Actions runs. The catalog now contains **50 Implemented, 50 Planned and 0 Completed** entries. Project 000 remains separate; all new personal review, walkthrough and independent-change flags remain false.

| Check | Actual local result |
| --- | --- |
| Clean locked install | PASS — 241 packages installed, 248 audited; zero known vulnerabilities |
| ESLint / strict TypeScript / production build | PASS on Node 24.22.3 and npm 11.19.1 |
| Vitest / React Testing Library | PASS — 77 tests across four files |
| Complete production-browser suite | PASS — 56 Chromium tests, 18.9 seconds |
| Separate npm audit | PASS — zero known vulnerabilities |
| New Level 5 records | All ten exact titles/statuses/source links, expected image source/alt text, loaded 1440px PNGs, no invented service demo URLs and pending learning checked |
| Responsive/accessibility | 375/768/1440px, keyboard-expanded capstone, zero configured axe violations, no document overflow or page errors |
| Preservation | Original curriculum, earlier catalog records, prior demonstration assets and learning flags retained |

The full existing 43 browser checks run alongside thirteen new systems checks. Two focused catalog tests verify the ten Level 5 records and honest global counts. Terminal PNGs render actual committed synthetic demonstrations with source-commit footers; the capture helper reads each transcript from its immutable Git commit. The systems applications are not publicly deployed services.

Production output measured 410.23 kB JavaScript (117.19 kB gzip), 32.53 kB CSS (7.78 kB gzip) and 1.92 kB HTML (0.77 kB gzip). These are build sizes, not performance benchmarks. Lighthouse was not rerun for this integration.

Matching deployment and actual live-site verification are recorded after publication in the [consolidated systems batch report](https://github.com/davidkairu1999/project100-index/blob/main/docs/batch-041-050-report.md). Local checks do not by themselves establish deployment. The prior release sections below are historical evidence.

## Level 4 integration — 2 December 2026

Projects 031–040 now record verified independent full-stack releases, exact final source commits and successful matching GitHub Actions runs. The catalog contains **40 Implemented, 60 Planned and 0 Completed** entries. Project 000 stays outside the original 100; personal review, walkthrough and independent-change flags remain false for the new batch.

| Check | Actual local result |
| --- | --- |
| Clean locked install and audit | PASS — 241 packages installed, 248 audited; zero known vulnerabilities |
| ESLint / strict TypeScript / production build | PASS on Node 24.22.3 |
| Vitest / React Testing Library | PASS — 75 tests across three files, 1.74 seconds |
| Complete production-browser suite | PASS — 43 Chromium tests, 26.2 seconds |
| New Level 4 records | All ten exact titles/statuses/source links, actual loaded 1440px screenshots, no invented public full-stack demo links and pending learning checked |
| Responsive/accessibility | 375/768/1440px, keyboard-expanded capstone details, zero configured axe violations, no document overflow or page errors |
| Preservation | Canonical curriculum unchanged; earlier catalog records/demos/learning flags retained; new screenshots copied byte-for-byte from the verified application repositories |

The existing 20 portfolio tests and ten Level 3 record checks run alongside thirteen new Level 4 browser checks. Two focused catalog tests verify counts and final SHA/CI evidence without changing completion criteria. Full-stack backends remain local; screenshots and repository startup instructions provide the demonstrations.

Production assets measured 382.16 kB JavaScript (109.35 kB gzip), 32.44 kB CSS (7.75 kB gzip) and 1.92 kB HTML (0.77 kB gzip). These are build measurements, not live performance benchmarks. The prior Lighthouse measurements below were not rerun for this integration.

The matching deployment workflow and actual live-site results are recorded after publication in the [consolidated batch report](https://github.com/davidkairu1999/project100-index/blob/main/docs/batch-031-040-report.md). Local checks alone do not establish live deployment. The launch evidence below is historical.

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

At the initial 30 November release, all 100 original curriculum projects were Planned, with zero completed. Project 000 is excluded from those statistics. The source index’s IDs, names, levels and ordering were compared with the bundled curriculum. Gideon and Stacy remain explicitly work in progress; their private source code was not needed for the portfolio.

Automated accessibility checks cover a useful subset of defects. Keyboard testing and screenshot review supplement them, but no claim of complete WCAG conformance or testing with every assistive technology is made. A failed required check blocks deployment until corrected.
