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
  '006': {
    "status": "Implemented",
    "description": "An educational encrypted local password vault with Argon2id and Fernet, hidden terminal input, explicit reveal/deletion gates and atomic ciphertext storage. It is not an audited production password manager; personal learning remains pending.",
    "technologies": [
      "Python 3.12",
      "cryptography",
      "Argon2id",
      "Fernet",
      "getpass",
      "argparse",
      "pathlib",
      "pytest",
      "pytest-cov",
      "Ruff",
      "GitHub Actions"
    ],
    "repositoryUrl": "https://github.com/davidkairu1999/006-password-vault",
    "screenshots": [
      {
        "src": "/demos/project-006-terminal.png",
        "alt": "Actual installed-wheel synthetic vault transcript: hidden prompts, initialization, add, sorted list, concealed show, edit, confirmed delete and module entry point. No secret inputs are displayed."
      }
    ],
    "architecture": "A src-based package separates CLI and terminal gates, bounded payload models, established cryptography, credential operations and filesystem storage. A fixed RFC 9106 memory-constrained Argon2id profile derives the Fernet key. Entire credential payloads are encrypted; exclusive initialization and ciphertext-only atomic replacement protect existing files.",
    "challenges": [
      "Validating malformed envelopes and Fernet block lengths before expensive derivation while retaining generic wrong-password/tampering errors.",
      "Exercising real hidden terminal prompts and explicit reveal behavior without publishing even synthetic secret inputs.",
      "Preserving encrypted data on write failures and rejecting symlinks, hardlinks, nonregular files and permissive POSIX modes."
    ],
    "decisions": [
      "Use maintained cryptography primitives: fresh 16-byte salts, 32-byte keys, Argon2id with 64 MiB/three iterations/four lanes, and authenticated Fernet encryption.",
      "Require TTY-only secret input and explicit reveal/deletion gates; provide no command-line password, environment input or plaintext export.",
      "Bound plaintext/envelopes at 128/256 KiB; document single-operator races, visible token timestamps, absent memory erasure and no recovery."
    ],
    "testResults": [
      "Python 3.12: 36 synthetic pytest tests passed. Statement and branch coverage: 274/295 statements (92.88%); 88/100 branches (88.00%); 91.65% combined.",
      "Ruff lint and formatting, dependency consistency, vulnerability audit (no known findings), source/wheel builds and clean installed-wheel checks outside the source checkout passed.",
      "Actual installed-wheel synthetic vault transcript: hidden prompts, initialization, add, sorted list, concealed show, edit, confirmed delete and module entry point. No secret inputs are displayed.",
      "GitHub Actions passed for application release 90823deeefa85e99748b78990f058ccdd5b34cc1 (run 46814345979); published file hashes and public ownership were verified."
    ],
    "learningOutcomes": [
      "Pending personal review: salts, memory-hard key derivation, authenticated encryption and validation before expensive operations.",
      "Pending personal review: hidden terminal input, exclusive initialization, ciphertext-only atomic replacement and failure testing.",
      "Pending independent practice: implement vault generate --length N using secrets and a documented character alphabet."
    ],
    "evidence": {
      "verifiedAt": "2026-12-02",
      "repositoryVerified": true,
      "documentationReviewed": false,
      "personalWalkthrough": false,
      "independentChange": false
    }
  },
  '007': {
    "status": "Implemented",
    "description": "A bounded URL health CLI for up to 20 explicitly authorized HTTP(S) endpoints, with header-only checks, monotonic latency, failure classifications and ordered text/JSON summaries. Personal review and independent practice remain pending.",
    "technologies": [
      "Python 3.12",
      "urllib",
      "HTTP HEAD",
      "time.monotonic",
      "datetime",
      "argparse",
      "JSON",
      "pytest",
      "pytest-cov",
      "Ruff",
      "GitHub Actions"
    ],
    "repositoryUrl": "https://github.com/davidkairu1999/007-url-health-monitor",
    "screenshots": [
      {
        "src": "/demos/project-007-terminal.png",
        "alt": "Actual installed-wheel loopback fixture transcript: healthy 200, unfollowed redirect 302 and unhealthy 503, aggregate counts, JSON and module entry point. No external endpoints were probed."
      }
    ],
    "architecture": "URL validation normalizes explicit endpoints and separates request URLs from query-redacted display URLs. Sequential HEAD transport refuses redirects and retries, closes responses without reading bodies, measures elapsed time through headers and maps protocol/network outcomes into shared deterministic text/JSON reports.",
    "challenges": [
      "Measuring header latency before response closure while treating HTTP error responses as status-bearing results.",
      "Keeping credential-bearing URLs and sensitive queries out of reports and parser diagnostics.",
      "Distinguishing timeout, DNS, TLS, connection and protocol failures while preserving input order and aggregate counts."
    ],
    "decisions": [
      "Use explicit HEAD requests, normal TLS verification, bounded socket timeouts, at most 20 URLs and no discovery, redirects or retries.",
      "Validate all URLs before any request; reject userinfo, fragments and controls, and redact every query in reports.",
      "Use mocked transport and owned local HTTP fixtures for automation; document that socket timeouts are not total deadlines."
    ],
    "testResults": [
      "Python 3.12: 90 synthetic pytest tests passed. Statement and branch coverage: 211/213 statements (99.06%); 60/60 branches (100.00%); 99.27% combined.",
      "Ruff lint and formatting, dependency consistency, vulnerability audit (no known findings), source/wheel builds and clean installed-wheel checks outside the source checkout passed.",
      "Actual installed-wheel loopback fixture transcript: healthy 200, unfollowed redirect 302 and unhealthy 503, aggregate counts, JSON and module entry point. No external endpoints were probed.",
      "GitHub Actions passed for application release 7afd0b03dd85a09c27ab2e0dcda9c15b329417eb (run 46815851340); published file hashes and public ownership were verified."
    ],
    "learningOutcomes": [
      "Pending personal review: HTTP status families, HEAD semantics, TLS, DNS and monotonic timing.",
      "Pending personal review: deterministic result ordering, safe diagnostics and injectable network tests.",
      "Pending independent practice: add --max-latency-ms and a separate slow-health classification."
    ],
    "evidence": {
      "verifiedAt": "2026-12-02",
      "repositoryVerified": true,
      "documentationReviewed": false,
      "personalWalkthrough": false,
      "independentChange": false
    }
  },
  '008': {
    "status": "Implemented",
    "description": "A concurrent Python downloader for bounded explicit manifests, with streamed SHA-256 verification, per-file limits, independent failure reports and exclusive no-overwrite publication. Personal review and independent practice remain pending.",
    "technologies": [
      "Python 3.12",
      "ThreadPoolExecutor",
      "urllib",
      "hashlib",
      "pathlib",
      "JSON",
      "argparse",
      "pytest",
      "pytest-cov",
      "Ruff",
      "GitHub Actions"
    ],
    "repositoryUrl": "https://github.com/davidkairu1999/008-concurrent-file-downloader",
    "screenshots": [
      {
        "src": "/demos/project-008-terminal.png",
        "alt": "Actual synthetic installed-wheel downloader transcript: two successful checksum-verified files and one deliberate checksum failure, 40 bytes received, exit 1 and preserved successful outputs. No external or private data was downloaded."
      }
    ],
    "architecture": "A bounded manifest parser validates 1–20 HTTPS URLs, conservative unique filenames and optional SHA-256 expectations. A ThreadPoolExecutor streams each response to a private owned temporary file, enforces headers/size/checksum contracts and publishes completed data with exclusive hard links. Results retain input order across concurrent completion.",
    "challenges": [
      "Proving actual worker overlap and concurrency caps with synchronization events instead of fragile timing assertions.",
      "Rejecting incomplete or oversized streams and checksum failures without preventing independent successful downloads.",
      "Preventing case collisions and destination overwrites while cleaning up only temporary files owned by the current operation."
    ],
    "decisions": [
      "Default to three workers with an eight-worker cap; enforce 20 MiB per file by default and a bounded configurable maximum of 100 MiB.",
      "Use HTTPS with certificate verification, no redirects/retries and a literal-loopback-only HTTP fixture option for tests.",
      "Publish with filesystem-supported exclusive hard links and no overwriting fallback; document concurrent filesystem and socket-timeout limits."
    ],
    "testResults": [
      "Python 3.12: 113 synthetic pytest tests passed. Statement and branch coverage: 309/315 statements (98.10%); 104/108 branches (96.30%); 97.64% combined.",
      "Ruff lint and formatting, dependency consistency, vulnerability audit (no known findings), source/wheel builds and clean installed-wheel checks outside the source checkout passed.",
      "Actual synthetic installed-wheel downloader transcript: two successful checksum-verified files and one deliberate checksum failure, 40 bytes received, exit 1 and preserved successful outputs. No external or private data was downloaded.",
      "GitHub Actions passed for application release 7bfc00a5e0c055f6438d6bb2a69af3c2c61566b8 (run 46814851010); published file hashes and public ownership were verified."
    ],
    "learningOutcomes": [
      "Pending personal review: I/O-bound concurrency, worker pools, deterministic aggregation and streaming hashes.",
      "Pending personal review: HTTP framing, size/checksum validation, no-clobber publication and owned cleanup.",
      "Pending independent practice: add a synchronized --total-max-bytes budget while preserving per-file limits."
    ],
    "evidence": {
      "verifiedAt": "2026-12-02",
      "repositoryVerified": true,
      "documentationReviewed": false,
      "personalWalkthrough": false,
      "independentChange": false
    }
  },
  '009': {
    "status": "Implemented",
    "description": "A local Git-inspired snapshot CLI with SHA-256 content objects, deduplication, canonical commit manifests, parent history and added/modified/deleted status. It preserves working files and omits destructive operations; personal learning remains pending.",
    "technologies": [
      "Python 3.12",
      "hashlib",
      "JSON",
      "pathlib",
      "datetime",
      "argparse",
      "pytest",
      "pytest-cov",
      "Ruff",
      "GitHub Actions"
    ],
    "repositoryUrl": "https://github.com/davidkairu1999/009-lightweight-version-control",
    "screenshots": [
      {
        "src": "/demos/project-009-terminal.png",
        "alt": "Actual installed-wheel synthetic scratch-tree transcript: shared-content deduplication, two commits, added/modified/deleted status, history, historical manifest and clean final status. The version-control tool preserves working-file contents."
      }
    ],
    "architecture": "A bounded read-only working-tree walker hashes eligible files. Owned .mini-vcs metadata stores immutable SHA-256 objects and canonical commit manifests with parent IDs, timestamps and messages. Every history read validates hashes, object contents and paths; HEAD changes atomically only after snapshot objects and commit metadata are stored.",
    "challenges": [
      "Rejecting corrupted manifests, missing or mismatched objects and cyclic history without modifying working files.",
      "Closing a manifest path-validation gap where a dot path could represent the scratch root instead of a tracked file.",
      "Preserving HEAD during failed publication while deduplicating identical content and bounding traversal and snapshot sizes."
    ],
    "decisions": [
      "Require an explicit existing scratch root; refuse actual Git roots, home/filesystem roots and unsafe symlinks without touching .git.",
      "Skip hidden entries, symbolic links, special files and documented generated directories; write only inside owned metadata.",
      "Omit checkout/reset/branching/merging/remotes and document single-operator, nontransactional snapshot limits."
    ],
    "testResults": [
      "Python 3.12: 99 synthetic pytest tests passed. Statement and branch coverage: 341/352 statements (96.88%); 123/132 branches (93.18%); 95.87% combined.",
      "Ruff lint and formatting, dependency consistency, vulnerability audit (no known findings), source/wheel builds and clean installed-wheel checks outside the source checkout passed.",
      "Actual installed-wheel synthetic scratch-tree transcript: shared-content deduplication, two commits, added/modified/deleted status, history, historical manifest and clean final status. The version-control tool preserves working-file contents.",
      "GitHub Actions passed for application release 5cb38350afc0c3e06f433e64c05b47d75b8858ef (run 46815326427); published file hashes and public ownership were verified."
    ],
    "learningOutcomes": [
      "Pending personal review: content-addressed storage, SHA-256, canonical serialization and parent-linked commit history.",
      "Pending personal review: change detection, deduplication, corruption validation and HEAD-last publication.",
      "Pending independent practice: export a verified commit only into a newly created directory without overwrites."
    ],
    "evidence": {
      "verifiedAt": "2026-12-02",
      "repositoryVerified": true,
      "documentationReviewed": false,
      "personalWalkthrough": false,
      "independentChange": false
    }
  },
  '010': {
    "status": "Implemented",
    "description": "A trusted unittest discovery and reporting CLI with a separate bounded subprocess worker, explicit execution consent and structured text/JSON results. It distinguishes method, fixture and subtest outcomes; personal learning remains pending.",
    "technologies": [
      "Python 3.12",
      "unittest",
      "subprocess",
      "selectors",
      "JSON",
      "argparse",
      "pytest",
      "pytest-cov",
      "Ruff",
      "GitHub Actions"
    ],
    "repositoryUrl": "https://github.com/davidkairu1999/010-automated-testing-toolkit",
    "screenshots": [
      {
        "src": "/demos/project-010-terminal.png",
        "alt": "Actual installed-wheel synthetic unittest demonstration showing structured results and separate bounded diagnostics; only explicitly trusted fixture suites are executed."
      }
    ],
    "architecture": "A parent CLI validates an explicit trusted test directory and safe filename pattern, then starts an isolated Python worker using structured arguments. TestLoader discovery and a custom TestResult emit bounded structured events through a dedicated report channel while the parent separately drains bounded stdout/stderr diagnostics and enforces a timeout.",
    "challenges": [
      "Separating noisy test output, including direct file-descriptor writes, from machine-readable reports without unbounded buffering.",
      "Accounting truthfully for fixture/import errors, subtests, expected failures, unexpected successes and unfinished or unexecuted tests.",
      "Terminating timed-out workers while retaining observed progress and documenting that subprocess isolation is not a security sandbox."
    ],
    "decisions": [
      "Require --trust-tests and explicit local selection; never download tests, install dependencies or use shell=True.",
      "Build on standard-library unittest rather than inventing a new assertion framework.",
      "Treat empty discovery and infrastructure failures as non-success; reserve fail-fast behavior for independent practice."
    ],
    "testResults": [
      "Python 3.12: 52 synthetic pytest tests passed. Statement and branch coverage: 372/433 statements (85.91%); 126/160 branches (78.75%); 83.98% combined.",
      "Coverage measures in-process toolkit tests; worker subprocess execution is verified separately without instrumenting the trusted suites.",
      "Ruff lint and formatting, dependency consistency, vulnerability audit (no known findings), source/wheel builds and clean installed-wheel checks outside the source checkout passed.",
      "Actual installed-wheel synthetic unittest demonstration showing structured results and separate bounded diagnostics; only explicitly trusted fixture suites are executed.",
      "GitHub Actions passed for application release a4be9f5e2235178e64aa9bb503d29d545f1e0f42 (run 46816248923); published file hashes and public ownership were verified."
    ],
    "learningOutcomes": [
      "Pending personal review: unittest discovery, assertions, fixtures, custom TestResult and outcome counting.",
      "Pending personal review: subprocess protocols, bounded diagnostics, timeout handling and structured report separation.",
      "Pending independent practice: add --failfast with accurate executed and unexecuted test accounting."
    ],
    "evidence": {
      "verifiedAt": "2026-12-02",
      "repositoryVerified": true,
      "documentationReviewed": false,
      "personalWalkthrough": false,
      "independentChange": false
    }
  },
  '011': {
    "status": "Implemented",
    "description": "A local FastAPI task service with validated CRUD, combined filters, deterministic pagination and UTC completion rules backed by explicit SQLite transactions. Personal learning remains pending.",
    "technologies": [
      "Python 3.12",
      "FastAPI",
      "Pydantic",
      "Uvicorn",
      "SQLite",
      "HTTPX",
      "pytest",
      "pytest-cov",
      "Ruff",
      "GitHub Actions"
    ],
    "architecture": "Thin FastAPI routes use bounded Pydantic contracts and a TaskService with parameterized SQL. An explicit owned SQLite database supplies operation-scoped connections, read snapshots and BEGIN IMMEDIATE writes; a shared HTTP boundary limits bodies and sanitizes errors.",
    "challenges": [
      "Keeping a repeated completion request idempotent while allowing reopening and later completion.",
      "Preventing accidental adoption of an unrelated SQLite file, including unexpected schema triggers or views.",
      "Making Ruff first-party package classification stable in a clean CI checkout after an initial lint-only CI failure."
    ],
    "decisions": [
      "Separate exclusive database initialization from serving; use per-project application/schema markers, owner-only files and safe path checks.",
      "Open and close each SQLite connection within one synchronous operation; enable foreign keys and bound busy waits; serialize related writes with BEGIN IMMEDIATE.",
      "Bind the launcher to127.0.0.1, cap bodies at16KiB, sanitize validation/storage errors and expose no public backend demo."
    ],
    "learningOutcomes": [
      "Pending personal review: HTTP contracts, Pydantic validation, status codes and app factories.",
      "Pending personal review: SQL constraints, transaction boundaries, rollback and repeatable pagination.",
      "Pending independent practice: due_date, overdue filtering, focused tests and a documented schema upgrade."
    ],
    "repositoryUrl": "https://github.com/davidkairu1999/011-task-management-rest-api",
    "screenshots": [
      {
        "src": "/demos/project-011-http.png",
        "alt": "Actual installed-wheel loopback HTTP transcript: health, creation, combined filters, completion, repeated completion, reopening, invalid-title422, deletion204 and missing-task404. Only synthetic tasks were used."
      }
    ],
    "testResults": [
      "Python 3.12: 83 synthetic pytest tests passed. Statement coverage 408/427 (95.55%); branch coverage 79/92 (85.87%); combined 93.83%.",
      "Ruff lint and formatting, dependency consistency, vulnerability audit (zero known findings), source/wheel builds and clean installed-wheel verification outside the source checkout passed.",
      "Actual installed-wheel loopback HTTP transcript: health, creation, combined filters, completion, repeated completion, reopening, invalid-title422, deletion204 and missing-task404. Only synthetic tasks were used.",
      "GitHub Actions passed for application release 9b21d05bed564672eae6699d88af93c346eca326 (run 46824809716); public ownership and published file hashes were verified."
    ],
    "evidence": {
      "verifiedAt": "2026-12-02",
      "repositoryVerified": true,
      "documentationReviewed": false,
      "personalWalkthrough": false,
      "independentChange": false
    }
  },
  '012': {
    "status": "Implemented",
    "description": "A local FastAPI library service with books, fictional members and loan history; transactional checkout enforces copy availability, and repeated returns preserve their first timestamp. Personal learning remains pending.",
    "technologies": [
      "Python 3.12",
      "FastAPI",
      "Pydantic",
      "Uvicorn",
      "SQLite",
      "HTTPX",
      "pytest",
      "pytest-cov",
      "Ruff",
      "GitHub Actions"
    ],
    "architecture": "Thin FastAPI routes use bounded Pydantic contracts and a LibraryService with parameterized SQL. Books, members and loans form a relational SQLite schema with foreign keys and a partial unique active-loan index. Operation-scoped connections use read snapshots and BEGIN IMMEDIATE writes; an explicit owned database and sanitized HTTP boundary protect local operation.",
    "challenges": [
      "Keeping last-copy availability checks and loan insertion atomic when different members borrow concurrently.",
      "Enforcing one active loan per member/book pair while preserving returned history and permitting later borrowing.",
      "Separating a repeatable return transition from a fresh checkout, with deterministic UTC clock behavior and rollback."
    ],
    "decisions": [
      "Derive available copies from immutable total copy counts and active loans rather than maintaining a second mutable availability counter.",
      "Enable foreign keys on every connection and pair BEGIN IMMEDIATE checkout with a partial unique index for active member/book loans.",
      "Separate exclusive database initialization from serving; verify application/schema markers and owner-only file safety, and close every operation-scoped connection.",
      "Bind the launcher to 127.0.0.1, cap bodies at 16 KiB, sanitize errors and use synthetic books and fictional member labels only."
    ],
    "learningOutcomes": [
      "Pending personal review: relational modeling, foreign keys, unique constraints and partial indexes.",
      "Pending personal review: derived availability, transaction isolation, competing requests, rollback and idempotent return transitions.",
      "Pending independent practice: overdue-loan reporting with an optional as-of date and focused boundary tests."
    ],
    "repositoryUrl": "https://github.com/davidkairu1999/012-library-management-service",
    "screenshots": [
      {
        "src": "/demos/project-012-http.png",
        "alt": "Actual installed-wheel loopback HTTP transcript: book and fictional member creation, borrowing, last-copy409, availability0, active-loan listing, repeated return preserving its timestamp, restored availability, reborrowing, missing-member404 and invalid-book422."
      }
    ],
    "testResults": [
      "Python 3.12: 51 synthetic pytest tests passed. Statement coverage 458/505 (90.69%); branch coverage 85/110 (77.27%); combined 88.29%.",
      "Ruff lint and formatting, dependency consistency, vulnerability audit (zero known findings), source/wheel builds and clean installed-wheel verification outside the source checkout passed.",
      "Actual installed-wheel loopback HTTP transcript: book and fictional member creation, borrowing, last-copy409, availability0, active-loan listing, repeated return preserving its timestamp, restored availability, reborrowing, missing-member404 and invalid-book422.",
      "GitHub Actions passed for application release 589b4e865badc70c8f6c3f8f2ed6e6a52e47b2d3 (run 46825068568); public ownership and published file hashes were verified."
    ],
    "evidence": {
      "verifiedAt": "2026-12-02",
      "repositoryVerified": true,
      "documentationReviewed": false,
      "personalWalkthrough": false,
      "independentChange": false
    }
  },
  '013': {
    "status": "Implemented",
    "description": "A local educational authentication API with Argon2id password hashing, expiring opaque sessions, digest-only token storage, revocation and a synchronized process-local login budget. Personal learning remains pending.",
    "technologies": [
      "Python 3.12",
      "FastAPI",
      "Pydantic",
      "Uvicorn",
      "SQLite",
      "argon2-cffi",
      "HTTPX",
      "pytest",
      "pytest-cov",
      "Ruff",
      "GitHub Actions"
    ],
    "architecture": "FastAPI routes and bounded Pydantic contracts call an authentication service with injected UTC and monotonic clocks. Maintained Argon2id handles password verification; SQLite stores encoded password hashes and related session digests/state through scoped connections and explicit transactions. A lock protects one bounded global login counter/window, and the HTTP boundary sanitizes errors.",
    "challenges": [
      "Separating expensive password verification from short database write transactions while preserving successful session creation semantics.",
      "Reducing the obvious unknown-account verification shortcut without claiming perfectly constant-time behavior.",
      "Synchronizing a bounded login budget across simultaneous requests while keeping its process-local and shared-budget limitations explicit.",
      "Capturing useful authentication evidence without publishing passwords, encoded hashes or bearer tokens."
    ],
    "decisions": [
      "Use argon2-cffi's explicit RFC 9106 low-memory Argon2id profile: 64 MiB, three passes, parallelism four, 16-byte random salts and 32-byte hashes.",
      "Keep raw random tokens out of persistent storage; locate sessions by SHA-256 digest and enforce UTC expiry and per-session revocation.",
      "Use a locked global five-attempt login budget and an injectable monotonic clock; document restart bypass, shared-user denial and lack of multi-process coordination.",
      "Require exclusive owned-database initialization, bind the supplied server to 127.0.0.1, cap request bodies at 16 KiB and sanitize public errors and demonstrations."
    ],
    "learningOutcomes": [
      "Pending personal review: password hashing, salts, work factors, dummy verification and secret-safe validation.",
      "Pending personal review: opaque bearer sessions, token digests, UTC expiry, revocation and synchronized monotonic throttling.",
      "Pending independent practice: revoke every active session for the current authenticated user with focused tests."
    ],
    "repositoryUrl": "https://github.com/davidkairu1999/013-authentication-service",
    "screenshots": [
      {
        "src": "/demos/project-013-http.png",
        "alt": "Actual clean installed-wheel HTTP demo verified registration (201), normalized duplicate rejection (409), indistinguishable incorrect/unknown login failures (401), successful login, authenticated profile, logout (204), revoked-token rejection and the sixth login attempt being throttled (429). Passwords, hashes and raw bearer tokens were withheld from the captured transcript."
      }
    ],
    "testResults": [
      "Python 3.12: 48 synthetic pytest tests passed. Statement coverage 435/489 (88.96%); branch coverage 77/106 (72.64%); combined 86.05%.",
      "Ruff lint and formatting, dependency consistency, vulnerability audit (zero known findings), source/wheel builds and clean installed-wheel verification outside the source checkout passed.",
      "Actual clean installed-wheel HTTP demo verified registration (201), normalized duplicate rejection (409), indistinguishable incorrect/unknown login failures (401), successful login, authenticated profile, logout (204), revoked-token rejection and the sixth login attempt being throttled (429). Passwords, hashes and raw bearer tokens were withheld from the captured transcript.",
      "GitHub Actions passed for application release 48e144dedb511d7b0f8965c92733330a0a4ed221 (run 46826928037); public ownership and published file hashes were verified."
    ],
    "evidence": {
      "verifiedAt": "2026-12-02",
      "repositoryVerified": true,
      "documentationReviewed": false,
      "personalWalkthrough": false,
      "independentChange": false
    }
  },
  '014': {
    "status": "Implemented",
    "description": "A local FastAPI URL shortener with validated destinations, random unique codes, bounded collision retries and atomic aggregate redirect counts. It never fetches destinations, and personal learning remains pending.",
    "technologies": [
      "Python 3.12",
      "FastAPI",
      "Pydantic",
      "Uvicorn",
      "SQLite",
      "HTTPX",
      "pytest",
      "pytest-cov",
      "Ruff",
      "GitHub Actions"
    ],
    "architecture": "Thin FastAPI routes use bounded Pydantic URL contracts and a link service with parameterized SQL. An owned SQLite links table enforces code uniqueness and count bounds. Scoped BEGIN IMMEDIATE transactions protect creation, redirect increments and deletion; the service only returns Location headers and never contacts destinations.",
    "challenges": [
      "Combining random code generation with authoritative database uniqueness and deterministic bounded collision handling.",
      "Avoiding lost redirect-count increments under concurrent requests while explaining that counts are not confirmed visits.",
      "Validating and canonicalizing URLs without fetching destinations or treating syntax validation as a trust guarantee."
    ],
    "decisions": [
      "Store canonical absolute HTTP(S) destinations only, with 2,048-character limits before and after normalization and no URL credentials.",
      "Generate 48-bit eight-character identifiers and enforce uniqueness in SQLite; stop after five collision attempts instead of retrying indefinitely.",
      "Use BEGIN IMMEDIATE for mutation and retain only aggregate counts; do not collect individual visitor metadata.",
      "Bind the launcher to 127.0.0.1, require exclusive owned-database initialization, cap bodies at 16 KiB and keep demo clients from following redirects."
    ],
    "learningOutcomes": [
      "Pending personal review: URL parsing/canonicalization, HTTP redirects, secure identifier generation and uniqueness constraints.",
      "Pending personal review: bounded retries, concurrent counter updates, transaction boundaries and aggregate counting semantics.",
      "Pending independent practice: optional expiration timestamps and HTTP 410 for expired links with focused clock-boundary tests."
    ],
    "repositoryUrl": "https://github.com/davidkairu1999/014-url-shortening-service",
    "screenshots": [
      {
        "src": "/demos/project-014-http.png",
        "alt": "Actual clean installed-wheel HTTP demo verified link creation and lookup, zero initial count, two inspected 302 Location responses followed by an exact count of two, unsafe-scheme and URL-credential rejection (422), deletion (204), and missing lookup/redirect (404). The synthetic example.invalid destination was never fetched or followed."
      }
    ],
    "testResults": [
      "Python 3.12: 49 synthetic pytest tests passed. Statement coverage 381/428 (89.02%); branch coverage 68/90 (75.56%); combined 86.68%.",
      "Ruff lint and formatting, dependency consistency, vulnerability audit (zero known findings), source/wheel builds and clean installed-wheel verification outside the source checkout passed.",
      "Actual clean installed-wheel HTTP demo verified link creation and lookup, zero initial count, two inspected 302 Location responses followed by an exact count of two, unsafe-scheme and URL-credential rejection (422), deletion (204), and missing lookup/redirect (404). The synthetic example.invalid destination was never fetched or followed.",
      "GitHub Actions passed for application release 0801a71da31f1593f492115f8061269575a1304f (run 46827842016); public ownership and published file hashes were verified."
    ],
    "evidence": {
      "verifiedAt": "2026-12-02",
      "repositoryVerified": true,
      "documentationReviewed": false,
      "personalWalkthrough": false,
      "independentChange": false
    }
  },
  '015': {
    "status": "Implemented",
    "description": "A local FastAPI inventory API with normalized product identifiers, bounded integer stock and atomic quantity-plus-movement updates that prevent overselling. Personal learning remains pending.",
    "technologies": [
      "Python 3.12",
      "FastAPI",
      "Pydantic",
      "Uvicorn",
      "SQLite",
      "HTTPX",
      "pytest",
      "pytest-cov",
      "Ruff",
      "GitHub Actions"
    ],
    "architecture": "Thin FastAPI routes and bounded Pydantic models call an inventory service using parameterized SQL. Products and immutable API movement history are related by foreign keys. Scoped BEGIN IMMEDIATE transactions combine conditional quantity updates with movement insertion; explicit owned-database checks and sanitized HTTP errors bound local operation.",
    "challenges": [
      "Committing stock quantity and its explanatory movement together, including rollback when history insertion fails.",
      "Preventing two competing decrements from overselling the final available unit.",
      "Representing initial stock consistently while requiring every movement to be nonzero and preserving bounded integer arithmetic."
    ],
    "decisions": [
      "Keep SKUs immutable and allow name-only patches; route every stock adjustment through a movement operation.",
      "Use BEGIN IMMEDIATE and a conditional SQL update, then insert history before commit; enforce foreign keys on every connection.",
      "Represent positive initial stock with one movement and zero initial stock without a zero-valued event.",
      "Require exclusive owned-database initialization, bind the launcher to 127.0.0.1, cap bodies at 16 KiB and use synthetic inventory only."
    ],
    "learningOutcomes": [
      "Pending personal review: normalized keys, strict integer bounds, stock invariants and immutable movement history.",
      "Pending personal review: conditional SQL updates, transaction rollback, synchronized concurrent decrements and retry semantics.",
      "Pending independent practice: configurable low-stock thresholds and a bounded reporting endpoint with focused tests."
    ],
    "repositoryUrl": "https://github.com/davidkairu1999/015-inventory-management-api",
    "screenshots": [
      {
        "src": "/demos/project-015-http.png",
        "alt": "Actual clean installed-wheel HTTP demo verified normalized SKU creation with initial stock history, +3 and -2 adjustments, exact resulting quantities, insufficient-stock rejection (409) without quantity change, name-only editing, direct stock-edit rejection (422), duplicate SKU conflict and nonzero adjustment validation. Additional installed assertions checked stable history pagination and zero starting stock without a movement."
      }
    ],
    "testResults": [
      "Python 3.12: 61 synthetic pytest tests passed. Statement coverage 408/455 (89.67%); branch coverage 68/90 (75.56%); combined 87.34%.",
      "Ruff lint and formatting, dependency consistency, vulnerability audit (zero known findings), source/wheel builds and clean installed-wheel verification outside the source checkout passed.",
      "Actual clean installed-wheel HTTP demo verified normalized SKU creation with initial stock history, +3 and -2 adjustments, exact resulting quantities, insufficient-stock rejection (409) without quantity change, name-only editing, direct stock-edit rejection (422), duplicate SKU conflict and nonzero adjustment validation. Additional installed assertions checked stable history pagination and zero starting stock without a movement.",
      "GitHub Actions passed for application release ddc8aaff4603d8cae1f1a9f899d43978f158b0a0 (run 46828686502); public ownership and published file hashes were verified."
    ],
    "evidence": {
      "verifiedAt": "2026-12-02",
      "repositoryVerified": true,
      "documentationReviewed": false,
      "personalWalkthrough": false,
      "independentChange": false
    }
  },
  '016': {
    "status": "Implemented",
    "description": "A local FastAPI booking engine with fixed UTC slots, computed availability, transactional conflict prevention and idempotent cancellation preserving history. Personal learning remains pending.",
    "technologies": [
      "Python 3.12",
      "FastAPI",
      "Pydantic",
      "Uvicorn",
      "SQLite",
      "HTTPX",
      "pytest",
      "pytest-cov",
      "Ruff",
      "GitHub Actions"
    ],
    "architecture": "FastAPI routes and bounded Pydantic models call a booking service with an injected UTC clock. Resources and appointments use SQLite foreign keys and a partial unique active resource/start index. Scoped transactions protect booking and cancellation; explicit owned-database checks and sanitized HTTP boundaries support local operation.",
    "challenges": [
      "Making timezone conversion, slot alignment and inclusive rolling-horizon boundaries explicit and deterministic.",
      "Preventing competing reservations for the same resource/start while permitting adjacent slots and independent resources.",
      "Retaining cancelled history without preventing rebooking, and distinguishing availability snapshots from reservations."
    ],
    "decisions": [
      "Use fixed half-open 30-minute UTC slots on every calendar day, avoiding implicit local timezone or holiday assumptions.",
      "Combine BEGIN IMMEDIATE booking with partial uniqueness over uncancelled resource/start pairs; retain cancellation history.",
      "Return only future/in-horizon availability slots, including occupied eligible slots with available=false; enforce date and instant bounds separately.",
      "Require explicit owned-database initialization, bind to 127.0.0.1, cap request bodies at 16 KiB and use fictional resources only."
    ],
    "learningOutcomes": [
      "Pending personal review: aware timestamps, UTC conversion, half-open intervals and rolling booking horizons.",
      "Pending personal review: availability snapshots, partial uniqueness, atomic reservations, cancellation and rebooking history.",
      "Pending independent practice: atomic rescheduling that preserves the original appointment when the replacement conflicts."
    ],
    "repositoryUrl": "https://github.com/davidkairu1999/016-appointment-booking-engine",
    "screenshots": [
      {
        "src": "/demos/project-016-http.png",
        "alt": "Actual clean installed-wheel HTTP demo verified a fictional resource, a +03:00 input normalized to a 09:00 UTC slot, duplicate-slot rejection (409), repeated cancellation preserving its timestamp, rebooking with a new ID, combined resource/active filtering, invalid 17:00 and misaligned 09:15 slots (422), and missing appointment (404). Installed assertions checked all 16 initial slots and availability changes across booking/cancellation."
      }
    ],
    "testResults": [
      "Python 3.12: 49 synthetic pytest tests passed. Statement coverage 448/499 (89.78%); branch coverage 80/104 (76.92%); combined 87.56%.",
      "Ruff lint and formatting, dependency consistency, vulnerability audit (zero known findings), source/wheel builds and clean installed-wheel verification outside the source checkout passed.",
      "Actual clean installed-wheel HTTP demo verified a fictional resource, a +03:00 input normalized to a 09:00 UTC slot, duplicate-slot rejection (409), repeated cancellation preserving its timestamp, rebooking with a new ID, combined resource/active filtering, invalid 17:00 and misaligned 09:15 slots (422), and missing appointment (404). Installed assertions checked all 16 initial slots and availability changes across booking/cancellation.",
      "GitHub Actions passed for application release bcb37e0cef2d29d671e3fa3443f01d7747fe6bd5 (run 46829794846); public ownership and published file hashes were verified."
    ],
    "evidence": {
      "verifiedAt": "2026-12-02",
      "repositoryVerified": true,
      "documentationReviewed": false,
      "personalWalkthrough": false,
      "independentChange": false
    }
  },
  '017': {
    "status": "Implemented",
    "description": "A local FastAPI notification-queue simulator with creation idempotency, bounded manual dispatch, deterministic retries and transactional attempt history. It never sends actual messages; personal learning remains pending.",
    "technologies": [
      "Python 3.12",
      "FastAPI",
      "Pydantic",
      "Uvicorn",
      "SQLite",
      "HTTPX",
      "pytest",
      "pytest-cov",
      "Ruff",
      "GitHub Actions"
    ],
    "architecture": "FastAPI/Pydantic contracts call a queue service with an injected UTC clock and pure fake transport. SQLite stores normalized creation idempotency, current notification state and related attempt history. One BEGIN IMMEDIATE transaction commits each bounded simulated dispatch batch; explicit owned-database checks and sanitized HTTP errors support local operation.",
    "challenges": [
      "Defining normalized creation equality and current-state replay without promising an immutable initial response snapshot.",
      "Keeping state transitions, next-attempt times and attempt history consistent across retries, competing dispatch requests and rollback.",
      "Explaining why an atomic pure simulation does not establish exactly-once guarantees for irreversible real network delivery."
    ],
    "decisions": [
      "Use only explicit fictional demo labels and a pure outcome/attempt-number fake; never pass recipient data to an actual transport.",
      "Bound manual batches to 20 items and attempts to three; schedule retries at actual attempt time plus five then ten seconds using an injected clock.",
      "Commit all simulated batch state/history changes in one write transaction; preserve database-wide idempotency records across restart.",
      "Bind the launcher to 127.0.0.1, require exclusive owned database initialization, cap bodies at 16 KiB and omit background workers or external queues."
    ],
    "learningOutcomes": [
      "Pending personal review: durable queue state, normalized idempotency, current-state replay and bounded dispatch.",
      "Pending personal review: retry backoff, dead-letter transitions, atomic history and simulated-versus-real side effects.",
      "Pending independent practice: audited manual dead-letter requeueing that preserves delivery history."
    ],
    "repositoryUrl": "https://github.com/davidkairu1999/017-notification-service",
    "screenshots": [
      {
        "src": "/demos/project-017-http.png",
        "alt": "Actual clean installed-wheel HTTP demo verified creation (201), normalized idempotency replay (200), conflicting reuse (409), successful simulated delivery, and replay returning the original current state. Real five- and ten-second retry waits then produced fail-once delivery and a three-attempt dead letter; terminal dispatch processed zero items. State filtering and invalid dispatch limits were also checked. No actual message was sent."
      }
    ],
    "testResults": [
      "Python 3.12: 52 synthetic pytest tests passed. Statement coverage 416/465 (89.46%); branch coverage 70/94 (74.47%); combined 86.94%.",
      "Ruff lint and formatting, dependency consistency, vulnerability audit (zero known findings), source/wheel builds and clean installed-wheel verification outside the source checkout passed.",
      "Actual clean installed-wheel HTTP demo verified creation (201), normalized idempotency replay (200), conflicting reuse (409), successful simulated delivery, and replay returning the original current state. Real five- and ten-second retry waits then produced fail-once delivery and a three-attempt dead letter; terminal dispatch processed zero items. State filtering and invalid dispatch limits were also checked. No actual message was sent.",
      "GitHub Actions passed for application release feb766b89a7e72fc5655b6d74ef59f94a29f6d8e (run 46830888519); public ownership and published file hashes were verified."
    ],
    "evidence": {
      "verifiedAt": "2026-12-02",
      "repositoryVerified": true,
      "documentationReviewed": false,
      "personalWalkthrough": false,
      "independentChange": false
    }
  },
  '018': {
    "status": "Implemented",
    "description": "A local FastAPI document API with transactionally synchronized SQLite FTS5 search, safe AND keyword queries, relevance ranking, tag filters and plain-text excerpts. Personal learning remains pending.",
    "technologies": [
      "Python 3.12",
      "FastAPI",
      "Pydantic",
      "Uvicorn",
      "SQLite FTS5",
      "HTTPX",
      "pytest",
      "pytest-cov",
      "Ruff",
      "GitHub Actions"
    ],
    "architecture": "FastAPI/Pydantic contracts call a document service with parameterized SQL and an injected UTC clock. External-content FTS5 indexes title/body, maintained by three triggers in the same transaction as CRUD. Runtime capability and owned-schema checks include expected FTS shadow structures; bounded keyword grammar and sanitized HTTP errors protect the local interface.",
    "challenges": [
      "Synchronizing stored content and external-content FTS5 through every create, edit, delete and rollback.",
      "Separating SQL parameterization from safe FTS grammar construction so user input never becomes arbitrary MATCH syntax.",
      "Explaining tokenizer/rank semantics, deterministic ties and plain-text output without claiming semantic search or safe raw HTML."
    ],
    "decisions": [
      "Probe real FTS5 capability and validate application schema plus known shadow structures before use.",
      "Accept only bounded alphanumeric keywords, quote them individually and join fixed AND expressions; reserve phrase grammar for learning.",
      "Use title/body weights 5/1 with ascending BM25 and ID ties, normalized tag filtering and capped plain excerpts.",
      "Keep the launcher on 127.0.0.1, require exclusive owned database initialization, enforce both 8,000-character body and 16 KiB request limits, and use synthetic text only."
    ],
    "learningOutcomes": [
      "Pending personal review: full-text indexing, external content, triggers and transactional synchronization.",
      "Pending personal review: safe search grammar, Unicode tokenization, relevance scoring, ties and text rendering boundaries.",
      "Pending independent practice: safe phrase searching with a documented query grammar and focused tests."
    ],
    "repositoryUrl": "https://github.com/davidkairu1999/018-searchable-document-api",
    "screenshots": [
      {
        "src": "/demos/project-018-http.png",
        "alt": "Actual clean installed-wheel HTTP demo verified document creation and normalized tags, case-insensitive multiword keyword search with a tag filter, cafe matching Café, transactional index changes after editing, no-op timestamp preservation, removal of deleted documents from search, and rejection of phrase syntax (422). All content was synthetic; no external documents or websites were accessed and no AI service was used."
      }
    ],
    "testResults": [
      "Python 3.12: 57 synthetic pytest tests passed. Statement coverage 453/511 (88.65%); branch coverage 84/114 (73.68%); combined 85.92%.",
      "Ruff lint and formatting, dependency consistency, vulnerability audit (zero known findings), source/wheel builds and clean installed-wheel verification outside the source checkout passed.",
      "Actual clean installed-wheel HTTP demo verified document creation and normalized tags, case-insensitive multiword keyword search with a tag filter, cafe matching Café, transactional index changes after editing, no-op timestamp preservation, removal of deleted documents from search, and rejection of phrase syntax (422). All content was synthetic; no external documents or websites were accessed and no AI service was used.",
      "GitHub Actions passed for application release 9429eb20ce78be7d045726cfa47e961574bf26f5 (run 46832298243); public ownership and published file hashes were verified."
    ],
    "evidence": {
      "verifiedAt": "2026-12-02",
      "repositoryVerified": true,
      "documentationReviewed": false,
      "personalWalkthrough": false,
      "independentChange": false
    }
  },
  '019': {
    "status": "Implemented",
    "description": "A local FastAPI payment simulator with exact integer USD cents, saved-response idempotency and transactional partial/full refunds. No real money moves, and personal learning remains pending.",
    "technologies": [
      "Python 3.12",
      "FastAPI",
      "Pydantic",
      "Uvicorn",
      "SQLite",
      "HTTPX",
      "pytest",
      "pytest-cov",
      "Ruff",
      "GitHub Actions"
    ],
    "architecture": "FastAPI/Pydantic contracts call a synthetic payment service using scoped SQLite transactions. Immutable API payment/refund rows produce current derived totals, while global idempotency records store canonical operation/target requests and original response snapshots atomically. An injected UTC clock and owned-database checks support deterministic local operation.",
    "challenges": [
      "Separating immutable original result replay from the current derived payment view after later refunds.",
      "Committing operations and idempotency snapshots atomically while allowing rejected attempts to leave a new key unused.",
      "Preventing concurrent refunds from exceeding the original approved amount using exact integer arithmetic and one writer transaction."
    ],
    "decisions": [
      "Use strict bounded USD integer cents only; never accept card, CVV, bank credential or provider fields.",
      "Keep payment/refund records unchanged through the API and derive current totals; avoid tamper-proof or audited-ledger claims.",
      "Include operation/target in canonical key comparisons and persist original result snapshots in the same BEGIN IMMEDIATE transaction as the operation.",
      "Bind to 127.0.0.1, require exclusive owned database initialization, cap bodies at 16 KiB and simulate every outcome without external providers."
    ],
    "learningOutcomes": [
      "Pending personal review: exact integer amounts, immutable operations and current derived state.",
      "Pending personal review: saved-response idempotency, canonical scope, rollback and concurrent cumulative refund limits.",
      "Pending independent practice: synthetic reconciliation of approved, refunded and net amounts over a UTC date interval."
    ],
    "repositoryUrl": "https://github.com/davidkairu1999/019-payment-processing-simulator",
    "screenshots": [
      {
        "src": "/demos/project-019-http.png",
        "alt": "Actual clean installed-wheel HTTP demo verified a synthetic 1500-cent approval, normalized original-response replay, conflicting key reuse (409), exact 400-cent and 1100-cent refunds, current partial/full refund totals, and replay of the original approved snapshot after full refund. Excessive and declined-payment refunds were rejected (409), and a non-integer amount was rejected (422). No real money, card data or provider was used."
      }
    ],
    "testResults": [
      "Python 3.12: 51 synthetic pytest tests passed. Statement coverage 407/455 (89.45%); branch coverage 67/90 (74.44%); combined 86.97%.",
      "Ruff lint and formatting, dependency consistency, vulnerability audit (zero known findings), source/wheel builds and clean installed-wheel verification outside the source checkout passed.",
      "Actual clean installed-wheel HTTP demo verified a synthetic 1500-cent approval, normalized original-response replay, conflicting key reuse (409), exact 400-cent and 1100-cent refunds, current partial/full refund totals, and replay of the original approved snapshot after full refund. Excessive and declined-payment refunds were rejected (409), and a non-integer amount was rejected (422). No real money, card data or provider was used.",
      "GitHub Actions passed for application release a28d8d33368a474263273da17d62bfeb483b0738 (run 46833737538); public ownership and published file hashes were verified."
    ],
    "evidence": {
      "verifiedAt": "2026-12-02",
      "repositoryVerified": true,
      "documentationReviewed": false,
      "personalWalkthrough": false,
      "independentChange": false
    }
  },
  '020': {
    "status": "Implemented",
    "description": "A local FastAPI gateway routes fixed catalog and echo operations to two bundled synthetic services, with bounded upstream communication and a shared fixed-window rate limiter. Personal learning remains pending.",
    "technologies": [
      "Python 3.12",
      "FastAPI",
      "Pydantic",
      "Uvicorn",
      "HTTPX",
      "pytest",
      "pytest-cov",
      "Ruff",
      "GitHub Actions"
    ],
    "architecture": "A FastAPI gateway validates client requests, applies locked per-group in-memory rate windows and calls fixed literal-loopback destinations with request-scoped asynchronous HTTPX clients. Bounded raw responses pass strict JSON models before reconstruction. Injected clocks and transports support deterministic tests; no database is used.",
    "challenges": [
      "Keeping the routing boundary fixed while validating client inputs and upstream responses independently.",
      "Protecting the rate-limit check and increment under simultaneous requests while leaving network I/O outside the lock.",
      "Combining raw streaming limits, per-operation timeouts and an asynchronous total deadline with predictable public error responses."
    ],
    "decisions": [
      "Bind all three processes to literal 127.0.0.1 and use only explicitly configured, owned bundled services.",
      "Disable redirects and ambient proxies, avoid forwarding incoming headers and reconstruct responses from validated application data.",
      "Use a fresh HTTPX client per request to avoid retained cookies, accepting the loss of cross-request connection pooling.",
      "Use two fixed in-memory route groups, a lock and an injected monotonic clock; document shared budgets, restart resets, separate worker state and boundary bursts."
    ],
    "learningOutcomes": [
      "Pending personal review: fixed gateway routes, asynchronous HTTP lifecycle and validation at both network boundaries.",
      "Pending personal review: middleware ordering, timeout and size limits, safe errors and concurrency in fixed-window counters.",
      "Pending independent practice: a token-bucket strategy with deterministic clock and concurrency tests."
    ],
    "repositoryUrl": "https://github.com/davidkairu1999/020-api-gateway-and-rate-limiter",
    "screenshots": [
      {
        "src": "/demos/project-020-http.png",
        "alt": "Actual clean installed-wheel demo launched three owned loopback processes and verified fixed catalog/list-item routing, a missing item (404), the sixth catalog request being rate limited (429 with Retry-After), an independent echo success, rejected unknown route/method (404/405), and an actual connection failure (502) after stopping the owned echo upstream. Request ID, elapsed time, status and rate metadata were checked; malformed echo input returned 422."
      }
    ],
    "testResults": [
      "Python 3.12: 54 synthetic pytest tests passed. Statement coverage 389/416 (93.51%); branch coverage 85/104 (81.73%); combined 91.15%.",
      "Ruff lint and formatting, dependency consistency, vulnerability audit (zero known findings), source/wheel builds and clean installed-wheel verification outside the source checkout passed.",
      "Actual clean installed-wheel demo launched three owned loopback processes and verified fixed catalog/list-item routing, a missing item (404), the sixth catalog request being rate limited (429 with Retry-After), an independent echo success, rejected unknown route/method (404/405), and an actual connection failure (502) after stopping the owned echo upstream. Request ID, elapsed time, status and rate metadata were checked; malformed echo input returned 422.",
      "GitHub Actions passed for application release fae025f9161fe7caef36546d2fd76cab89f4d793 (run 46835811814); public ownership and published file hashes were verified."
    ],
    "evidence": {
      "verifiedAt": "2026-12-02",
      "repositoryVerified": true,
      "documentationReviewed": false,
      "personalWalkthrough": false,
      "independentChange": false
    }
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
