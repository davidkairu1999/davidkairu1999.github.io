import curriculum from '../data/curriculum.json' with { type: 'json' }
import { statuses } from '../types/project'
import type { CatalogFilters, Project } from '../types/project'

const stringArrays = ['technologies', 'challenges', 'decisions', 'testResults', 'learningOutcomes'] as const
const evidenceFlags = ['repositoryVerified', 'demoVerified', 'documentationReviewed', 'personalWalkthrough', 'independentChange'] as const

function fail(message: string): never {
  throw new Error(`Invalid project catalog: ${message}`)
}

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function text(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

function safeHttps(value: unknown): value is string {
  if (!text(value)) return false
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password && Boolean(url.hostname)
  } catch {
    return false
  }
}

function validDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const parsed = new Date(`${value}T00:00:00.000Z`)
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(value)
}

/** Runtime checks also catch malformed JSON and accidental casts, not just TS errors. */
export function validateCatalog(input: unknown): asserts input is Project[] {
  if (!Array.isArray(input) || input.length !== 100) fail('expected exactly 100 curriculum projects')
  const ids = new Set<string>()

  input.forEach((project: unknown, index: number) => {
    if (!record(project)) fail(`record ${index + 1} must be an object`)
    if (typeof project.id !== 'string' || !/^\d{3}$/.test(project.id)) fail(`record ${index + 1} has an invalid ID`)
    if (ids.has(project.id)) fail(`duplicate ID ${project.id}`)
    ids.add(project.id)

    const expected = curriculum.projects[index]
    if (project.id !== expected.id) fail(`expected ID ${expected.id} at position ${index + 1}`)
    if (project.title !== expected.title) fail(`title for ${project.id} must match the canonical curriculum`)
    if (project.level !== expected.level) fail(`level for ${project.id} must match the canonical curriculum`)
    const level = curriculum.levels.find((item) => item.level === expected.level)!
    if (project.category !== level.category) fail(`category for ${project.id} must match its engineering level`)
    if (!statuses.some((status) => status === project.status)) fail(`invalid status for ${project.id}`)
    if (!text(project.description)) fail(`description is required for ${project.id}`)
    if (typeof project.architecture !== 'string') fail(`architecture must be text for ${project.id}`)

    for (const key of stringArrays) {
      if (!Array.isArray(project[key]) || !project[key].every(text)) fail(`${key} must be a list of nonempty strings for ${project.id}`)
    }
    if (!Array.isArray(project.screenshots)) fail(`screenshots must be a list for ${project.id}`)
    for (const screenshot of project.screenshots) {
      if (!record(screenshot) || !text(screenshot.alt) || !text(screenshot.src)) fail(`screenshots require src and alt for ${project.id}`)
      if (!(safeHttps(screenshot.src) || /^\/[^/]/.test(screenshot.src))) fail(`unsafe screenshot URL for ${project.id}`)
    }

    const evidence = project.evidence
    if (evidence !== undefined) {
      if (!record(evidence) || !validDate(evidence.verifiedAt)) fail(`evidence requires a valid verification date for ${project.id}`)
      for (const key of evidenceFlags) {
        if (evidence[key] !== undefined && typeof evidence[key] !== 'boolean') fail(`evidence ${key} must be boolean for ${project.id}`)
      }
    }
    for (const key of ['repositoryUrl', 'demoUrl'] as const) {
      if (project[key] !== undefined) {
        if (!safeHttps(project[key])) fail(`${key} must use HTTPS without credentials for ${project.id}`)
        if (!record(evidence) || evidence[key === 'repositoryUrl' ? 'repositoryVerified' : 'demoVerified'] !== true) {
          fail(`${key} requires verification evidence for ${project.id}`)
        }
      }
    }
    if (typeof project.repositoryUrl === 'string') {
      const repository = new URL(project.repositoryUrl)
      if (repository.hostname !== 'github.com' || !/^\/davidkairu1999\/[^/]+\/?$/.test(repository.pathname)) {
        fail(`repositoryUrl must identify an authorized GitHub repository for ${project.id}`)
      }
    }
    if (project.status === 'Planned' && (project.repositoryUrl || project.demoUrl)) fail(`planned project ${project.id} cannot claim published work`)
    if (project.status === 'Implemented' || project.status === 'Completed') {
      if (!record(evidence) || !text(project.architecture)) fail(`implemented project ${project.id} requires architecture and verification evidence`)
      for (const key of ['challenges', 'decisions', 'testResults', 'learningOutcomes'] as const) {
        if ((project[key] as string[]).length === 0) fail(`implemented project ${project.id} requires ${key}`)
      }
    }
    if (project.status === 'Completed') {
      if (!project.repositoryUrl || !record(evidence) || !evidence.documentationReviewed || !evidence.personalWalkthrough || !evidence.independentChange) {
        fail(`completed project ${project.id} requires publication, documentation review, personal walkthrough and independent change evidence`)
      }
    }
  })
}

/** All selected filters are combined; searching never mutates curriculum order. */
export function filterProjects(projects: readonly Project[], filters: CatalogFilters = {}): Project[] {
  const query = filters.search?.trim().toLocaleLowerCase() ?? ''
  return projects.filter((project) => {
    const searchable = [project.id, project.title, project.category, project.description, ...project.technologies].join(' ').toLocaleLowerCase()
    return (!query || searchable.includes(query))
      && (!filters.level || filters.level === 'all' || project.level === filters.level)
      && (!filters.category || filters.category === 'all' || project.category === filters.category)
      && (!filters.status || filters.status === 'all' || project.status === filters.status)
  })
}

/** Only Completed counts toward completion; implemented is a separate milestone. */
export function getProgress(projects: readonly Project[]) {
  const completed = projects.filter((project) => project.status === 'Completed').length
  return {
    total: projects.length,
    completed,
    planned: projects.filter((project) => project.status === 'Planned').length,
    inProgress: projects.filter((project) => project.status === 'In progress').length,
    implemented: projects.filter((project) => project.status === 'Implemented').length,
    percentage: projects.length ? Math.round((completed / projects.length) * 100) : 0,
    byLevel: curriculum.levels.map((level) => {
      const group = projects.filter((project) => project.level === level.level)
      const count = group.filter((project) => project.status === 'Completed').length
      return { ...level, total: group.length, completed: count, percentage: group.length ? Math.round((count / group.length) * 100) : 0 }
    }),
  }
}
