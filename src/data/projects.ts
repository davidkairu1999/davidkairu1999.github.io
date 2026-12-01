import curriculum from './curriculum.json' with { type: 'json' }
import { validateCatalog } from '../lib/catalog'
import type { Project } from '../types/project'

export { statuses } from '../types/project'
export const levels = curriculum.levels

type ProjectUpdate = Partial<Omit<Project, 'id' | 'title' | 'level' | 'category'>>

/** Add verified details by curriculum ID here, without changing the source snapshot. */
const progressUpdates: Record<string, ProjectUpdate> = {
  '001': {
    status: 'Implemented',
    description: 'An installable Python task manager with persistent JSON storage, stable IDs, priorities, and completion-status listing. The implementation is published and tested; personal review and independent practice are pending.',
    technologies: ['Python 3.12', 'argparse', 'dataclasses', 'pathlib', 'JSON', 'pytest', 'pytest-cov', 'Ruff', 'GitHub Actions'],
    repositoryUrl: 'https://github.com/davidkairu1999/001-cli-task-manager',
    screenshots: [{
      src: '/demos/project-001-terminal.png',
      alt: 'Captured output from eight installed CLI commands with synthetic tasks: add, edit, complete, list, delete, and allocate ID 3 after deleting ID 2. Rendered from the actual transcript.',
    }],
    architecture: 'A src-based Python package separates argparse command parsing, dataclass validation, task operations, and JSON persistence. The document stores a schema version, next_id, and task records. Updates use a flushed and fsynced temporary file in the same directory followed by atomic replacement.',
    challenges: [
      'Preserving task IDs across edits, deletions, and separate process executions without reusing deleted IDs.',
      'Protecting existing data when writes, flushing, fsync, or replacement fail, and rejecting corrupt or unsupported JSON.',
      'Validating timezone-aware timestamps, including values that cannot be represented after conversion to UTC.',
    ],
    decisions: [
      'Use only standard-library runtime modules and readable layers for a foundational engineering project.',
      'Choose versioned JSON with a persisted next-ID counter instead of introducing a database.',
      'Use atomic replacement for complete writes; concurrent writers remain outside the single-writer MVP.',
      'Reserve priority-based list filtering for the user’s independent implementation exercise.',
    ],
    testResults: [
      'Python 3.12.2: 185 pytest tests passed, covering models, service, storage, CLI parsing, and installed subprocess behavior.',
      'pytest-cov: 99.27% combined statement and branch coverage; 316/318 statements (99.37%) and 91/92 branches (98.91%).',
      'Ruff lint and formatting checks passed. Source distribution and wheel builds passed; a clean wheel environment verified console/module entry points, persistence, and non-reused IDs.',
      'GitHub Actions Python quality and package verification passed for implementation commit c2b409e8007d6bc0fee3d5f36bb88018dab5aa68.',
    ],
    learningOutcomes: [
      'Pending personal review: argparse, dataclasses, type annotations, and separation of concerns.',
      'Pending personal review: JSON validation, UTC timestamps, atomic file replacement, and failure testing.',
      'Pending independent practice: implement a priority filter for task list and add focused tests.',
    ],
    evidence: {
      verifiedAt: '2026-11-30',
      repositoryVerified: true,
      documentationReviewed: false,
      personalWalkthrough: false,
      independentChange: false,
    },
  },
  '002': {
    status: 'Implemented',
    description: 'An installable Python file organizer with deterministic extension-based previews and explicit apply confirmation. It protects existing destinations, reports partial failures, and preserves filenames and contents; personal review and independent practice are pending.',
    technologies: ['Python 3.12', 'argparse', 'pathlib', 'os', 'dataclasses', 'pytest', 'pytest-cov', 'Ruff', 'GitHub Actions'],
    repositoryUrl: 'https://github.com/davidkairu1999/002-intelligent-file-organizer',
    screenshots: [{
      src: '/demos/project-002-terminal.png',
      alt: 'Excerpts rendered from an actual synthetic installed-command transcript: seven planned and successful file moves, preserved collisions and hidden files, then zero moves on repeat apply. Temporary path redacted.',
    }],
    architecture: 'A src-based Python package separates argparse parsing, a fixed extension mapping, immutable planning records, and filesystem execution. Plan reads names and metadata only. Apply recomputes the plan, revalidates paths, creates an exclusive hard link, verifies source and destination identity, and removes the original entry.',
    challenges: [
      'Preventing overwrites and case-insensitive collisions while preserving original names and file contents.',
      'Rejecting symlink roots and unsafe category destinations, skipping hidden and special files, and revalidating stale plans.',
      'Reporting partial link/unlink operations without deleting retained data or claiming transactional rollback.',
    ],
    decisions: [
      'Use standard-library runtime modules, shallow traversal, fixed categories, and a read-only preview separate from apply --yes.',
      'Use exclusive hard-link creation for filesystem-enforced no-clobber behavior; unsupported or cross-device links fail without an overwriting fallback.',
      'Document single-operator assumptions, concurrent path races, filesystem-managed directory access times, and manual review of partial operations.',
      'Reserve --min-size BYTES for the user’s independent implementation exercise.',
    ],
    testResults: [
      'Python 3.12.2: 64 pytest tests passed with zero skips, covering classification, read-only planning, collision and symlink safety, partial failures, CLI parsing, and installed subprocess behavior.',
      'pytest-cov: 97.35% combined statement and branch coverage; 225/230 statements (97.83%) and 69/72 branches (95.83%).',
      'Ruff lint and formatting passed. Source distribution and wheel builds passed; a clean wheel environment verified console/module entry points and a synthetic demonstration.',
      'Synthetic run: seven files moved with all seven content hashes preserved; conflicting, hidden, and nested data remained unchanged. Repeat apply moved zero files.',
      'GitHub Actions Python quality and package verification passed for implementation commit 73ed4219bdeed116cca2f89b95b65abd47b59498 (run 46448884261).',
    ],
    learningOutcomes: [
      'Pending personal review: pathlib, absolute and relative paths, extension dictionaries, metadata, and shallow traversal.',
      'Pending personal review: dry runs, filesystem exceptions, exclusive hard links, collisions, partial failures, idempotency, and isolated tests.',
      'Pending independent practice: add --min-size BYTES to plan and apply with nonnegative validation, inclusive thresholds, clear skip reasons, and focused tests.',
    ],
    evidence: {
      verifiedAt: '2026-11-30',
      repositoryVerified: true,
      documentationReviewed: false,
      personalWalkthrough: false,
      independentChange: false,
    },
  },
  '003': {
    status: 'Implemented',
    description: 'An installable Python expense tracker with SQLite persistence, exact USD arithmetic, stable IDs, and spending summaries. Every data command requires an explicit database path; personal review and independent practice remain pending.',
    technologies: ['Python 3.12', 'SQLite', 'sqlite3', 'Decimal', 'argparse', 'dataclasses', 'pytest', 'pytest-cov', 'Ruff', 'GitHub Actions'],
    repositoryUrl: 'https://github.com/davidkairu1999/003-personal-expense-tracker',
    screenshots: [{
      src: '/demos/project-003-terminal.png',
      alt: 'Actual installed expense CLI transcript excerpts using synthetic records: add, edit, delete, non-reused IDs, combined filters, and exact totals of $15.30 overall and $15.10 for November. Temporary database path normalized.',
    }],
    architecture: 'A src-based Python package separates argparse command handling, immutable records and validation, service operations with visible parameterized SQL, and database safety. SQLite uses an application identifier, schema version, constrained expenses table, AUTOINCREMENT IDs, date/category indexes, and explicit transactions. Existing list and summary operations open valid databases read-only.',
    challenges: [
      'Preserving exact cents and stable committed IDs across edits, deletions, and separate program executions.',
      'Protecting unrelated, corrupt, unsupported, symlinked, or hardlinked files and rejecting WAL databases before SQLite can create sidecar files.',
      'Validating an empty database before initialization and rolling back failed writes without hiding the original error.',
    ],
    decisions: [
      'Use SQLite and visible bound SQL for CRUD, COUNT, SUM, and GROUP BY, with no ORM or external runtime dependencies.',
      'Parse bounded decimal text exactly and store integer cents; reject fractional cents instead of silently rounding.',
      'Require an explicit database path, validate before access, and use half-open month ranges for calendar-safe filtering.',
      'Use a private local directory and conservative DELETE journal support; reserve summary --by-day for independent practice.',
    ],
    testResults: [
      'Python 3.12.2: 158 pytest tests passed with zero skips, covering validation, CRUD, SQL aggregation, rollback, database safety, CLI errors, and subprocess persistence.',
      'pytest-cov: 99.08% combined statement and branch coverage; 325/326 statements (99.69%) and 107/110 branches (97.27%).',
      'Ruff lint and formatting passed. Source distribution and wheel builds passed; clean installed-wheel verification confirmed both entry points and zero runtime dependencies.',
      'Actual synthetic demonstration verified 10 + 20 = 30 cents, non-reused IDs 1/3/4, a $15.30 total, and a $15.10 November total.',
      'GitHub Actions Python quality and package verification passed for implementation commit bedfa0ac2b3df8044e5a7f3193b8df887776c729 (run 46656930473).',
    ],
    learningOutcomes: [
      'Pending personal review: relational tables, primary keys, constraints, CRUD SQL, parameter binding, indexes, and aggregation.',
      'Pending personal review: integer-cent money, transaction rollback, schema validation, read-only access, and synthetic safety tests.',
      'Pending independent practice: implement summary --by-day with SQL GROUP BY expense_date, month filtering, chronological totals, and focused tests.',
    ],
    evidence: {
      verifiedAt: '2026-12-01',
      repositoryVerified: true,
      documentationReviewed: false,
      personalWalkthrough: false,
      independentChange: false,
    },
  },
  '004': {
    status: 'Implemented',
    description: 'An installable Python log-analysis CLI with bounded streaming input, regular-expression parsing, UTC time filters, severity aggregation and text/JSON reports. Analysis is read-only and requires an explicit input file; personal review and independent practice remain pending.',
    technologies: ['Python 3.12', 'argparse', 'pathlib', 're', 'datetime', 'Counter', 'dataclasses', 'JSON', 'pytest', 'pytest-cov', 'Ruff', 'GitHub Actions'],
    repositoryUrl: 'https://github.com/davidkairu1999/004-log-file-analyzer',
    screenshots: [{
      src: '/demos/project-004-terminal.png',
      alt: 'Actual installed-wheel CLI output rendered from a synthetic log demonstration: 13 input lines, 9 valid records, 4 malformed records, 5 combined error and critical records, and a 55.56% error rate. Source hash and modification time remained unchanged.',
    }],
    architecture: 'A src-based Python package separates argparse options, dataclass models, pure regular-expression parsing, bounded binary line iteration, filtered aggregation and shared text/JSON reporting. Calendar-validated timestamps normalize to UTC. Counter tracks exact matched error messages, while file totals remain separate from matched statistics. Read-only file access checks path components, file type and opened-file identity.',
    challenges: [
      'Draining oversized logical lines in bounded chunks and counting each once while recovering from malformed records, invalid UTF-8 and missing final newlines.',
      'Validating calendar dates and explicit timezone offsets, then applying inclusive-start and exclusive-end filters consistently to every matched statistic.',
      'Rejecting symlinks and special files, preserving input contents and modification time, and escaping unsafe terminal characters in messages and diagnostics.',
    ],
    decisions: [
      'Use standard-library runtime modules and one documented structured format; omit automatic format detection, multiline tracebacks and network services.',
      'Limit line payloads to 64 KiB while retaining exact distinct error messages; document that aggregation memory still grows with unique message content.',
      'Combine ERROR and CRITICAL for the error-rate numerator, divide by matched valid records, and sort frequency ties lexicographically for deterministic output.',
      'Keep JSON stdout separate from diagnostics, document remaining filesystem races, and reserve --group-by-hour for independent practice.',
    ],
    testResults: [
      'Python 3.12: 84 pytest tests passed, covering parsing, timestamp boundaries, combined filters, bounded streaming, malformed recovery, reports, terminal safety, file safety and CLI behavior.',
      'pytest-cov: 97.24% combined statement and branch coverage; 222/230 statements (96.52%) and 60/60 branches (100%).',
      'Ruff lint and formatting passed. Source distribution and wheel builds passed; a clean installed-wheel environment verified console/module entry points and zero runtime dependencies.',
      'Actual synthetic demonstration: 13 lines, 9 valid records, 4 malformed records, 5 combined error/critical records and a 55.56% error rate; source SHA-256 and modification time remained unchanged.',
      'GitHub Actions Python quality and package verification passed for implementation commit 2bc9f55811d04cc8269c7698955c81a562601929 (run 46680368243).',
    ],
    learningOutcomes: [
      'Pending personal review: regular expressions, capture groups, parsing versus validation, dataclasses and UTC normalization.',
      'Pending personal review: generators, bounded streaming, Counter, single-pass statistics, error-rate denominators, JSON reporting and observability.',
      'Pending independent practice: implement --group-by-hour with chronological UTC buckets, per-severity counts, existing filters, text/JSON output, empty states and focused tests.',
    ],
    evidence: {
      verifiedAt: '2026-12-01',
      repositoryVerified: true,
      documentationReviewed: false,
      personalWalkthrough: false,
      independentChange: false,
    },
  },
  '005': {
    status: 'Implemented',
    description: 'An installable Python weather CLI with validated HTTPS API integration, explicit location selection, metric/imperial text and JSON reports, optional local caching and offline support. Current conditions are model-derived; personal review and independent practice remain pending.',
    technologies: ['Python 3.12', 'argparse', 'urllib', 'dataclasses', 'JSON', 'datetime', 'pathlib', 'pytest', 'pytest-cov', 'Ruff', 'GitHub Actions'],
    repositoryUrl: 'https://github.com/davidkairu1999/005-api-powered-weather-cli',
    screenshots: [{
      src: '/demos/project-005-terminal.png',
      alt: 'Actual installed-wheel weather CLI output using clearly labeled synthetic Nairobi fixtures: 23.5 degrees Celsius, 60 percent humidity, 12.3 km/h wind, UTC timestamps and cache attribution. Both console and module entry points returned matching offline text and JSON. No live API calls power this image.',
    }],
    architecture: 'A src-based Python package separates argparse commands, fixed-endpoint urllib HTTPS transport, strict dataclass/JSON validation, service orchestration, safe local caching and shared text/JSON reporting. Endpoint and full request parameters determine SHA-256 cache keys. Owned versioned records use UTC retrieval times, exact expiration and atomic replacement; clocks, transport and retry sleepers are injectable.',
    challenges: [
      'Handling ambiguous place names without silent selection while tolerating missing optional geocoding metadata and preserving requested locations separately from model-grid coordinates.',
      'Bounding transient retries and Retry-After delays while rejecting redirects, TLS failures, malformed HTTP/JSON, invalid units, nonfinite numbers and stale provider timestamps.',
      'Providing zero-network offline operation without silently using expired data or overwriting corrupt, unrelated, symlinked or nonregular cache entries.',
    ],
    decisions: [
      'Use standard-library runtime modules, normal HTTPS verification, fixed Open-Meteo endpoints, 10-second socket timeouts, 256 KiB responses and at most two attempts.',
      'Make caching explicit with 24-hour geocoding and 10-minute weather expiration; fail closed on corruption and document single-operator filesystem limitations.',
      'Attribute Open-Meteo, CC BY 4.0 and GeoNames; use only a static captured synthetic demonstration on the portfolio, with no live weather API requests.',
      'Reserve a three-day forecast command for independent practice; keep all personal learning gates pending.',
    ],
    testResults: [
      'Python 3.12.2: 207 mocked/synthetic pytest tests passed with zero skips, covering validation, HTTP failures and retries, cache safety and expiration, offline behavior, reports and CLI entry points.',
      'pytest-cov: 97.31% combined statement and branch coverage; 490/502 statements (97.61%) and 162/168 branches (96.43%).',
      'Ruff lint and formatting, pip check, dependency audit (no known vulnerabilities), source/wheel builds and clean installed-wheel verification passed; zero runtime dependencies.',
      'Actual synthetic installed-wheel demonstration verified cached text/JSON agreement and both entry points. A separate educational live Boston-coordinate metric request succeeded on 2026-12-01; live geocoding and imperial behavior were not smoke tested.',
      'GitHub Actions Python quality and package verification passed for implementation commit 1925366cb23f48cea69149a090de7a35884cfbc8 (run 46691054733), including mocked tests, auditing, packaging and clean installation.',
    ],
    learningOutcomes: [
      'Pending personal review: client/server communication, HTTP status codes, URL encoding, API contracts, JSON validation and provider attribution.',
      'Pending personal review: timeouts, bounded retries, dependency injection, UTC timestamps, deterministic cache keys, atomic replacement and offline failure handling.',
      'Pending independent practice: implement a three-day forecast command with validated daily dates/minimum/maximum/code arrays, both location modes, units, separate cache keys, text/JSON and focused mocked tests.',
    ],
    evidence: {
      verifiedAt: '2026-12-01',
      repositoryVerified: true,
      documentationReviewed: false,
      personalWalkthrough: false,
      independentChange: false,
    },
  },
}
for (const id of Object.keys(progressUpdates)) {
  if (!curriculum.projects.some((project) => project.id === id)) {
    throw new Error(`Progress update references an unknown curriculum ID: ${id}`)
  }
}

/**
 * The index is the canonical curriculum. These records describe verified
 * progress; Project 000 is intentionally not part of this collection.
 * Add implementation details here when a curriculum project has evidence.
 */
export const projects: Project[] = curriculum.projects.map((entry) => {
  const level = levels.find((item) => item.level === entry.level)!
  return {
    ...entry,
    category: level.category,
    status: 'Planned',
    description: `A planned project in ${level.title}. Scope, implementation and technology choices will be documented when work begins.`,
    technologies: [],
    screenshots: [],
    architecture: '',
    challenges: [],
    decisions: [],
    testResults: [],
    learningOutcomes: [],
    ...progressUpdates[entry.id],
  }
})

// Invalid data fails both the site and the automated build validation.
validateCatalog(projects)
