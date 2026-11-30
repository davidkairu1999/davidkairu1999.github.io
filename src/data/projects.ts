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
