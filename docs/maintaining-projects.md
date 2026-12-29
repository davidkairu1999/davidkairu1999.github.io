# Maintaining projects and profile content

## Update evidence, not the curriculum

`src/data/curriculum.json` is a snapshot of the [Project 100 index](https://github.com/davidkairu1999/project100-index). Preserve its 100 IDs, exact titles, levels and order. The level titles retain the source wording; category labels make the engineering areas readable in the interface.

Edit `progressUpdates` in `src/data/projects.ts` to record progress for an existing ID. The map accepts updates to evidence and implementation details while keeping the canonical ID, title, level and category fixed. An unknown update ID is rejected.

Project 000 is separate from this catalog. Do not add it as a 101st entry or mark Project 021 complete because the portfolio exists.

## When Project 001 actually begins

1. Keep the existing `001` entry, **Command-Line Task Manager**, at Level 1.
2. Add a `'001'` property to `progressUpdates` in `src/data/projects.ts`.
3. Set `status` to `'In progress'` and describe the actual scope. Add only technologies that have been chosen.
4. Add verified details as implementation proceeds. Keep unavailable links absent.
5. Run the full validation commands, review the UI and publish through the normal workflow.

The smallest future update would be:

```ts
const progressUpdates: Record<string, ProjectUpdate> = {
  '001': {
    status: 'In progress',
  },
}
```

This is an editing example, not a claim that Project 001 has started. Replace the generic planned description with an accurate scope statement when making that update. Do not copy invented implementation details into the catalog.

## Record fields

| Field | Meaning |
| --- | --- |
| `status` | `Planned`, `In progress`, `Implemented` or `Completed` |
| `description` | Concise, factual scope and current behavior |
| `technologies` | Technologies actually used or chosen |
| `repositoryUrl` | Verified public GitHub repository under `davidkairu1999` |
| `demoUrl` | Verified working HTTPS demonstration, when one exists |
| `screenshots` | Actual project images as `{ src, alt }`; use meaningful alternatives |
| `architecture` | How the implementation is structured |
| `challenges` | Engineering problems encountered |
| `decisions` | Choices and their reasons or tradeoffs |
| `testResults` | Actual test commands, counts and outcomes, with useful context |
| `learningOutcomes` | What was learned through the implementation |
| `evidence` | Date and checks supporting publication or completion claims |

Use local screenshot paths beginning with `/`, or verified HTTPS URLs. Optimized local assets avoid third-party requests. Place approved images in `public/` and use descriptive filenames. Images must depict the actual work; abstract artwork is not evidence of functionality.

### Status and evidence requirements

- **Planned:** no implementation claim and no published repository/demo links.
- **In progress:** work has actually begun. A published link still needs its verification evidence.
- **Implemented:** provide `architecture`, nonempty `challenges`, `decisions`, `testResults`, `learningOutcomes`, and a dated `evidence` record.
- **Completed:** satisfy the implemented requirements, publish a verified repository, and complete the source curriculum’s documentation review, personal code walkthrough and independently implemented change.

`evidence.verifiedAt` uses a real calendar date in `YYYY-MM-DD` format. A repository link requires `repositoryVerified: true`; a demo link requires `demoVerified: true`. Completed projects also require `documentationReviewed`, `personalWalkthrough` and `independentChange` to be true. Set a flag only after performing that check. A validator can enforce the record’s shape; the maintainer remains responsible for its truth.

If a demo stops working, remove its URL until it is repaired and reverified. Keep a source link only when the linked repository is public and appropriate to share. Never insert access tokens into a URL.

The UI calculates overall progress and progress for each level from `Completed` records. Implemented work is shown as a separate state. Filtering the visible catalog must not change overall completion statistics.

## Update professional information

`src/data/profile.ts` holds the name and public contact destinations. `src/sections/Portfolio.tsx` holds the introduction, selected-project copy, background and skills. Make changes only from verified information, and review metadata in `index.html` when the public description changes.

Do not add fabricated employer names, dates, metrics, proficiency scores or awards. Keep Gideon and Stacy marked as work in progress until their verified status changes. Do not inspect or copy private source just to enrich a portfolio card.

The profile supports optional `email` and `linkedinUrl` fields. They are omitted initially. Add them only after explicit approval to publish the specific professional address or verified LinkedIn profile, then check the rendered links. The site has no message-form backend.

## Add an approved résumé

1. Obtain an explicitly approved, current PDF and review it for information suitable for public release.
2. Place it in `public/` with a clear filename, such as `david-kairu-resume.pdf`.
3. Set `resumeUrl: '/david-kairu-resume.pdf'` in `src/data/profile.ts`.
4. Check that the résumé link appears and opens the actual PDF from the production preview.
5. Test the file on the live host after deployment. Remove the optional field if the document is withdrawn.

No résumé is generated automatically, and no résumé link appears until its URL is configured. Do not publish a draft, old résumé or private Drive URL as a substitute for approval.

## Validate and publish

```sh
npm ci
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
```

Install the Playwright browser first if needed, as described in the README. Review both the changed data and its rendered presentation. Run a secret scan and inspect staged files before committing. Publish a normal commit to `main`; the validation workflow gates deployment. Verify the matching Actions run and the final HTTPS page. Use a normal revert commit if a published change needs to be rolled back.

## Systems engineering terminal evidence

Projects 041–050 use PNG renderings of actual synthetic `docs/demo.txt` transcripts from their verified public releases. These are terminal evidence, with no public service demo URLs. `scripts/capture-systems.mjs` requires the adjacent index checkout’s verified `docs/batch-041-050-releases.json` checkpoint, reads the transcript directly from its immutable Git commit, accepts explicit IDs, and refuses to overwrite existing captures. Run it with the project’s supported Node runtime and Playwright browser. The footer identifies the source commit and explicitly notes any workspace-path abbreviation; no invented terminal output is added.

The systems catalog and browser tests check source links, actual PNG loading, pending personal-learning flags, keyboard expansion, responsive overflow and accessibility at 375, 768 and 1440 pixels. Set `PLAYWRIGHT_BASE_URL` to the deployed HTTPS site to run the same browser checks against the published portfolio.

## Cloud and DevOps terminal evidence

Projects 051–060 use a separate `scripts/capture-cloud.mjs` helper. It reads each `docs/demo.txt` from the exact commit in a PASS, repository-verified `batch-051-060-releases.json` checkpoint and refuses to overwrite an existing PNG. The default checkpoint is in the adjacent index checkout; `--checkpoint path` accepts a reviewed candidate checkpoint during integration. For example, run `node scripts/capture-cloud.mjs 051 052` with the supported Node runtime and Playwright browser. Keep the transcript's runtime location and observed source SHA visible: Linux CI infrastructure evidence must not be presented as infrastructure running on the authoring Mac or in a public cloud account.

Level 6 catalog and browser checks cover source links, loaded transcript images, pending learning, keyboard interaction, responsive layout and configured accessibility rules. The same browser suite runs against `PLAYWRIGHT_BASE_URL=https://davidkairu1999.github.io` after deployment. Existing batch captures and their immutable evidence remain unchanged.

Project 060 also includes an actual desktop portal capture. Copy `docs/portal-preview.png` byte-for-byte from its verified immutable release into `public/demos/project-060-portal.png`; retain the source repository’s capture provenance and verify the SHA-256 when publishing. This complements the terminal transcript and is not a public portal deployment.

## Data engineering terminal evidence

Projects 061–070 use `scripts/capture-data.mjs`, reading actual `docs/demo.txt` from each PASS release commit in `batch-061-070-releases.json`. Use `--checkpoint path` for a reviewed candidate during integration. Captures preserve runtime provenance: broker integration is isolated Linux CI evidence, while native local tests are labeled separately. These applications do not have public service demo URLs. Level 7 catalog and browser checks cover actual image loading, verified source links, pending learning, keyboard operation, responsive widths and configured accessibility rules.

## AI and ML engineering terminal evidence

Projects 071–080 use `scripts/capture-ai.mjs`, reading actual `docs/demo.txt` from the exact verified PASS release commit in `batch-071-080-releases.json`. Use `--checkpoint path` for a reviewed candidate checkpoint. It refuses to overwrite existing captures. Model/runtime integration and model-quality results retain their actual provenance and limitations; protocol mocks do not establish model performance. No local inference or agent service is deployed publicly. Level 8 checks cover source links, actual image loading, pending personal learning, keyboard operation, responsive widths and configured accessibility rules.

The 071–080 release also updates only the locked development dependency `minimatch` from 11.0.9 to 11.0.12 for [GHSA-3924-r96c-gp9w](https://github.com/advisories/GHSA-3924-r96c-gp9w), within the existing dependency ranges. The initial low-severity audit finding and exact one-package lock change are retained in the batch report/checkpoint. Application dependencies and all other lock entries are unchanged; the full portfolio suite is rerun after the fix.

AI capture footers obtain authoring platform and Python version from each verified local packaging receipt. These caption fields are independently verified metadata; they are not presented as text found in the captured transcript.

## Distributed systems runtime evidence

Projects 081-090 use `scripts/capture-final-mission.mjs --checkpoint <reviewed checkpoint>`.
The checkpoint must contain all ten exact PASS releases. The helper reads each
`docs/runtime.json` directly from its immutable published commit, verifies its
SHA256, and renders selected actual status/scenario/cleanup fields as reformatted
JSON. Images explicitly label this derived view; they are not verbatim console
transcripts or public backend deployments. The full source URL/hash and verified
authoring metadata remain visible. `public/demos/batch-081-090-captures.json`
binds source, selected fields, rendered text and PNG hashes. Existing captures
are never overwritten. Level 9 source/image/learning, keyboard, responsive
and accessibility checks run both locally and against the deployed site.

## Engineering capstone runtime evidence

Projects 091-100 use `scripts/capture-final-mission.mjs --checkpoint <reviewed checkpoint>`.
The checkpoint must contain all ten exact PASS releases. The helper reads each
`docs/runtime.json` directly from its immutable published commit, verifies its
SHA256, and renders selected actual status/scenario/cleanup fields as reformatted
JSON. Images explicitly label this derived view; they are not verbatim console
transcripts or public backend deployments. The full source URL/hash and verified
authoring metadata remain visible. `public/demos/batch-091-100-captures.json`
binds source, selected fields, rendered text and PNG hashes. Existing captures
are never overwritten. Level 10 source/image/learning, keyboard, responsive
and accessibility checks run both locally and against the deployed site.
