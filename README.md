# David Kairu · Software Engineering Portfolio

A personal engineering portfolio and an honest, searchable record of the Project 100 curriculum. Built for clear communication: what is being explored, what has been implemented, and what the evidence supports.

[Portfolio](https://davidkairu1999.github.io/) · [Project 100 index](https://github.com/davidkairu1999/project100-index)

## What is here

- Professional background, education, technical interests and categorized skills.
- Selected work featuring Gideon and Stacy as work in progress, plus Project 100.
- The original 100 curriculum projects, with search, combined filters, expandable details and calculated progress.
- Responsive navigation, keyboard support, visible focus states and reduced-motion support.
- Static metadata, original SVG artwork and a GitHub Actions → GitHub Pages deployment.

Project 000 is the portfolio itself and is excluded from curriculum progress. Project 021 is a separate implemented application. As of 3 December 2026, the catalog records **60 Implemented, 40 Planned and 0 Completed** projects. Projects 031–040 include verified full-stack source, actual local application screenshots and reproducible startup instructions. Projects 041–050 add verified systems applications, actual terminal captures and reproducible C/Python verification. Projects 051–060 add verified Cloud and DevOps laboratories, real isolated CI infrastructure evidence, offline cost reporting and a working developer portal. Personal documentation review, walkthroughs and independent changes remain pending.

## Stack

React, strict TypeScript, Vite and Tailwind CSS. ESLint checks code quality; Vitest and React Testing Library cover data and components; Playwright tests the production build with axe accessibility checks. The site requires no server, database, account, API key or paid service.

## Run locally

Use **Node.js 24.22.3 LTS** and npm. The repository includes `.nvmrc` and a committed lockfile.

```sh
git clone https://github.com/davidkairu1999/davidkairu1999.github.io.git
cd davidkairu1999.github.io
nvm use
npm ci
npm run dev
```

If you use a different Node version manager, select the version in `.nvmrc`. Open the local address Vite prints. `npm ci` installs the lockfile exactly; use `npm install` only when intentionally updating dependencies and commit the resulting lockfile change.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check strict TypeScript types |
| `npm test` | Run unit and component tests once |
| `npm run build` | Create production files in `dist/` |
| `npm run preview` | Serve the built site locally |
| `npm run test:e2e` | Run Playwright against the production preview |

For a full local check:

```sh
npm ci
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Playwright browser installation is a one-time setup per browser version. Linux requires the browser's system libraries to be present; the workflow uses the Ubuntu 24.04 hosted runner and downloads Chromium without elevated system-package installation. The e2e suite requires a built `dist/`; its configuration starts the preview server.

## Structure and content

```text
.github/workflows/  Validation and Pages deployment
public/             Static assets, crawler files and optional approved résumé
src/components/     Shared interface components
src/sections/       Portfolio and curriculum sections
src/data/           Typed content and canonical curriculum data
src/lib/            Catalog validation, filtering and progress calculations
src/styles/         Design tokens, responsive layout and motion rules
src/types/          Shared TypeScript contracts
tests/              Unit and component tests
e2e/                Production browser tests
docs/               Architecture, maintenance and verification notes
```

The catalog is content-driven. Project records support identifiers, title, level, category, status, scope, technologies, source and demo links, screenshots, architecture, challenges, decisions, verified tests and learning outcomes. Validation checks the complete 001–100 curriculum and rejects invalid or unsupported publication states. Progress comes from the data, not duplicated counters.

See [Maintaining projects and profile content](docs/maintaining-projects.md) for the exact editing procedure and [Architecture and learning notes](docs/architecture.md) for implementation decisions.

## Publication

The public repository is `davidkairu1999/davidkairu1999.github.io`. GitHub Pages uses **GitHub Actions** as its publishing source. The user-level website uses Vite base `/`, and navigation uses document anchors so links do not require a server-side router.

The workflow installs with `npm ci`, checks lint and types, runs automated tests, builds and validates the production output, then uploads **only `dist/`**. A successful trusted `main` build deploys through the `github-pages` environment. Manual workflow dispatch is supported. Pull-request code cannot trigger a production deployment. Read access is used for build jobs; deployment receives only the Pages and identity-token permissions it needs.

An Actions success alone is not a live-site check. After deployment, open the HTTPS website, check asset requests, follow navigation and exercise the project filters. See [Verification](docs/verification.md) for what was actually tested.

### Roll back without rewriting history

Identify the faulty commit, revert it normally and push the revert through the same checks:

```sh
git switch main
git pull --ff-only
git revert <faulty-commit-sha>
git push origin main
```

Review the revert before pushing. A merge commit may need a specifically chosen mainline; do not guess. The resulting deployment restores the prior behavior through an auditable new commit. Do not force-push or change GitHub security settings to bypass a failed check.

## Accessibility and privacy

The interface uses semantic landmarks, labeled controls, native interactive elements and visible keyboard focus. Layouts accommodate small screens and motion respects the visitor’s preferences. Browser tests include automated axe checks; automation does not replace testing with assistive technology.

No analytics, trackers, external font services or contact-form backend are included. A résumé, LinkedIn link and professional email remain absent until verified and approved. Private source code and unverified demonstrations are not published.

## Current limits

- Progress is maintained in versioned data; it does not infer completion from GitHub activity.
- Implementation evidence is separate from personal learning completion and does not establish professional employment experience.
- Gideon and Stacy are work in progress; their descriptions do not establish released capabilities.
- No approved résumé or additional contact details are bundled.
- Browser and accessibility checks cover the documented configurations, not every browser or assistive-technology combination.
- Search indexing and social preview caching depend on external crawlers and are not guaranteed by metadata alone.
