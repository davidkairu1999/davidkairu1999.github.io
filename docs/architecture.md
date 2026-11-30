# Architecture and engineering learning notes

## A static site with a useful data model

The portfolio is a React application compiled by Vite into static files. GitHub Pages serves those files without a backend. Search and filters operate on the bundled curriculum in the browser, so they work without API credentials, rate limits or a paid service.

Document anchors connect the navigation to semantic sections. This makes a URL such as `/#project100` a location within the same document instead of a route requiring server fallback rules. The application does not need a routing dependency for this scope.

## Content and presentation have different responsibilities

Typed project data owns facts and evidence. Components own presentation and interaction. Pure catalog functions validate records, combine filters and calculate totals; they can be tested without rendering the page.

The canonical curriculum preserves the original 100 IDs, names, levels and order. Current evidence is attached to those existing entries. Adding an implementation should update the appropriate record, not create a duplicate. Project 000 belongs to the surrounding portfolio and cannot inflate the curriculum counter.

TypeScript catches many authoring mistakes during development. Runtime validation remains necessary: content can be malformed despite a type assertion, and semantic requirements such as unique IDs and evidence for completion are stronger than a basic field type. Data should fail validation before an unsupported claim reaches a deployed page.

## Progress is an interpretation of evidence

Planned, In progress, Implemented and Completed communicate distinct states. An implemented application is not automatically a completed curriculum project: testing, setup documentation, a personal walkthrough, an independently implemented change and publication are also part of the source curriculum’s completion criteria.

The total and level progress values are derived from the same project data. A filter changes the visible catalog without changing the meaning of overall curriculum progress. Zero completion is a valid, useful state and should be displayed clearly.

## Small interactions, native semantics

Search, selection controls, buttons and expandable content should retain their familiar keyboard behavior. The mobile menu exposes its open state to assistive technology and can be dismissed without a pointer. Focus remains visible, controls have useful labels, and results communicate changes without requiring visual inspection alone.

The visual system uses dark surfaces, off-white text, restrained cyan accents and original geometric SVGs. System fonts avoid a render-blocking font download. CSS supplies modest transitions, with reduced-motion preferences respected. Decorative geometry adds identity without implying a project screenshot or a working demo.

## Testing boundaries

- Unit tests verify the exact curriculum, invalid data, progress and combined filter logic.
- Component tests verify what a user can see and operate, including reset, empty results and optional links.
- Playwright exercises the built files rather than relying only on the development server.
- Axe detects a useful subset of accessibility defects; screenshot inspection and keyboard checks cover issues that a static scan misses.
- Live smoke checks verify the final host and its asset paths after CI reports deployment success.

A passing test documents a tested behavior, not every possible guarantee. Results and limitations are recorded separately from these design decisions.

## Deployment as a validation boundary

A committed lockfile and `npm ci` make dependency resolution repeatable. Strict type checking, linting and tests run before publication. GitHub’s Pages artifact contains generated assets only; source files, caches, credentials and local reports do not belong in the deployed artifact.

The build and deploy jobs have different permission needs. Keeping deployment permissions out of the build job reduces what code execution can change. Trusted `main` deployment and the `github-pages` environment make the publication boundary explicit.

Normal revert commits preserve history and make rollback reviewable. Rewriting history is unnecessary for an ordinary website rollback.

## Scope decisions

No authentication, database, fake message form or dynamic GitHub API integration is included. These would introduce operational complexity without improving the core task: communicating verified professional information and making the engineering curriculum easy to explore.

Future projects can supply richer case studies through existing data fields. Add a new component only when a demonstrated content need cannot be represented clearly by the existing structure.

## Primary references

- [Node.js release support](https://nodejs.org/en/about/previous-releases)
- [Vite static deployment](https://vite.dev/guide/static-deploy)
- [Tailwind CSS with Vite](https://tailwindcss.com/docs/installation/using-vite)
- [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
- [Playwright accessibility testing](https://playwright.dev/docs/accessibility-testing)

Dependency versions and official action revisions were selected against these primary sources during implementation. The package lockfile and workflow pins record the reproducible choices; review compatibility when upgrading.
