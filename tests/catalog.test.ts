import { describe, expect, it } from 'vitest'
import curriculum from '../src/data/curriculum.json'
import { projects as liveProjects } from '../src/data/projects'
import { filterProjects, getProgress, validateCatalog } from '../src/lib/catalog'
import type { Project } from '../src/types/project'

// A stable planned fixture keeps tests useful as the real portfolio progresses.
const projects: Project[] = curriculum.projects.map((entry) => ({
  ...entry,
  category: curriculum.levels.find((level) => level.level === entry.level)!.category,
  status: 'Planned',
  description: 'Planned test fixture',
  technologies: [],
  screenshots: [],
  architecture: '',
  challenges: [],
  decisions: [],
  testResults: [],
  learningOutcomes: [],
}))

const copy = () => structuredClone(projects)

function implementedProject(): Project {
  return {
    ...structuredClone(projects[0]),
    status: 'Implemented',
    architecture: 'Fixture architecture used only in automated tests.',
    challenges: ['Fixture challenge'],
    decisions: ['Fixture decision'],
    testResults: ['Fixture test result'],
    learningOutcomes: ['Fixture learning outcome'],
    evidence: { verifiedAt: '2026-11-30' },
  }
}

function completedProject(): Project {
  return {
    ...implementedProject(),
    status: 'Completed',
    repositoryUrl: 'https://github.com/davidkairu1999/test-fixture',
    evidence: {
      verifiedAt: '2026-11-30',
      repositoryVerified: true,
      documentationReviewed: true,
      personalWalkthrough: true,
      independentChange: true,
    },
  }
}

describe('canonical curriculum', () => {
  it('contains exactly the 100 unique IDs 001–100 in order and excludes Project 000', () => {
    expect(liveProjects.map((project) => project.id)).toEqual(Array.from({ length: 100 }, (_, i) => String(i + 1).padStart(3, '0')))
    expect(new Set(liveProjects.map((project) => project.id)).size).toBe(100)
  })

  it('preserves every source title and level with ten projects in each level', () => {
    expect(liveProjects.map(({ id, title, level }) => ({ id, title, level }))).toEqual(curriculum.projects)
    expect(getProgress(liveProjects).byLevel.map((level) => level.total)).toEqual(Array(10).fill(10))
  })

  it('validates current portfolio data and the independent planned fixture', () => {
    expect(() => validateCatalog(liveProjects)).not.toThrow()
    expect(() => validateCatalog(projects)).not.toThrow()
  })
})

describe('catalog validation', () => {
  it.each([undefined, null, {}, [], projects.slice(1)])('rejects a missing or incomplete catalog (%#)', (value) => {
    expect(() => validateCatalog(value)).toThrow('exactly 100')
  })

  it('rejects duplicate IDs', () => {
    const data = copy()
    data[1].id = '001'
    expect(() => validateCatalog(data)).toThrow('duplicate ID 001')
  })

  it.each(['000', '101', '1', 'xyz'])('rejects out-of-curriculum or malformed ID %s', (id) => {
    const data = copy()
    data[0].id = id
    expect(() => validateCatalog(data)).toThrow()
  })

  it('rejects reordered records', () => {
    const data = copy()
    ;[data[0], data[1]] = [data[1], data[0]]
    expect(() => validateCatalog(data)).toThrow('expected ID 001')
  })

  it.each(['title', 'level', 'category'] as const)('rejects altered canonical %s', (key) => {
    const data: unknown[] = copy()
    data[0] = { ...projects[0], [key]: key === 'level' ? 2 : 'Different' }
    expect(() => validateCatalog(data)).toThrow(key)
  })

  it('rejects an invalid status', () => {
    const data: unknown[] = copy()
    data[0] = { ...projects[0], status: 'Shipped' }
    expect(() => validateCatalog(data)).toThrow('invalid status')
  })

  it.each([null, { ...projects[0], description: '' }, { ...projects[0], technologies: [5] }, { ...projects[0], architecture: null }, { ...projects[0], screenshots: 'picture' }])('rejects malformed records (%#)', (record) => {
    const data: unknown[] = copy()
    data[0] = record
    expect(() => validateCatalog(data)).toThrow('Invalid project catalog')
  })

  it.each(['http://example.com', 'javascript:alert(1)', 'https://user:password@example.com'])('rejects unsafe URL %s', (url) => {
    const data = copy()
    data[0] = { ...implementedProject(), demoUrl: url, evidence: { verifiedAt: '2026-11-30', demoVerified: true } }
    expect(() => validateCatalog(data)).toThrow('HTTPS without credentials')
  })

  it('requires evidence for repository and demo links', () => {
    for (const key of ['repositoryUrl', 'demoUrl'] as const) {
      const data = copy()
      data[0] = { ...implementedProject(), [key]: 'https://github.com/davidkairu1999/test-fixture' }
      expect(() => validateCatalog(data)).toThrow('requires verification evidence')
    }
  })

  it('rejects repositories owned by another account', () => {
    const data = copy()
    data[0] = { ...completedProject(), repositoryUrl: 'https://github.com/another-account/project' }
    expect(() => validateCatalog(data)).toThrow('authorized GitHub repository')
  })

  it('rejects published links on a planned project', () => {
    const data = copy()
    data[0] = { ...completedProject(), status: 'Planned' }
    expect(() => validateCatalog(data)).toThrow('cannot claim published work')
  })

  it.each(['2026-02-30', 'yesterday', '2026-1-01'])('rejects invalid verification date %s', (verifiedAt) => {
    const data = copy()
    data[0] = { ...implementedProject(), evidence: { verifiedAt } }
    expect(() => validateCatalog(data)).toThrow('valid verification date')
  })

  it('rejects nonboolean evidence flags', () => {
    const data: unknown[] = copy()
    data[0] = { ...implementedProject(), evidence: { verifiedAt: '2026-11-30', repositoryVerified: 'yes' } }
    expect(() => validateCatalog(data)).toThrow('must be boolean')
  })

  it('requires architecture and evidence before the implemented milestone', () => {
    const data = copy()
    data[0].status = 'Implemented'
    expect(() => validateCatalog(data)).toThrow('requires architecture and verification evidence')
  })

  it.each(['challenges', 'decisions', 'testResults', 'learningOutcomes'] as const)('requires %s before the implemented milestone', (key) => {
    const data = copy()
    data[0] = { ...implementedProject(), [key]: [] }
    expect(() => validateCatalog(data)).toThrow(`requires ${key}`)
  })

  it('accepts implemented work with evidence while not counting it as completed', () => {
    const data = copy()
    data[0] = implementedProject()
    expect(() => validateCatalog(data)).not.toThrow()
    expect(getProgress(data).completed).toBe(0)
  })

  it.each(['documentationReviewed', 'personalWalkthrough', 'independentChange'] as const)('requires completion criterion %s', (key) => {
    const data = copy()
    data[0] = completedProject()
    data[0].evidence![key] = false
    expect(() => validateCatalog(data)).toThrow('requires publication')
  })

  it('requires publication before completion', () => {
    const data = copy()
    data[0] = completedProject()
    delete data[0].repositoryUrl
    expect(() => validateCatalog(data)).toThrow('requires publication')
  })

  it('accepts verified completion and verified demo evidence', () => {
    const data = copy()
    data[0] = { ...completedProject(), demoUrl: 'https://example.com/demo', evidence: { ...completedProject().evidence!, demoVerified: true } }
    expect(() => validateCatalog(data)).not.toThrow()
  })

  it('requires alternative text and safe sources for screenshots', () => {
    for (const screenshot of [{ src: '/image.png', alt: '' }, { src: 'javascript:alert(1)', alt: 'Example' }, { src: '//example.com/image.png', alt: 'Example' }]) {
      const data = copy()
      data[0].screenshots = [screenshot]
      expect(() => validateCatalog(data)).toThrow('screenshot')
    }
  })
})

describe('catalog filtering', () => {
  it('searches titles case-insensitively and ignores surrounding whitespace', () => {
    expect(filterProjects(projects, { search: '  COMMAND-LINE  ' }).map((p) => p.id)).toEqual(['001'])
  })

  it('searches IDs, technologies and descriptions', () => {
    expect(filterProjects(projects, { search: '075' })[0].title).toBe('Retrieval-Augmented Generation System')
    const data = copy()
    data[0].technologies = ['Python']
    data[0].description = 'A unique search fixture'
    expect(filterProjects(data, { search: 'python' })).toHaveLength(1)
    expect(filterProjects(data, { search: 'unique search' })).toHaveLength(1)
  })

  it('combines search, level, category and status with AND semantics', () => {
    expect(filterProjects(projects, { search: 'API', level: 2, category: 'Backend Engineering', status: 'Planned' }).map((p) => p.id)).toEqual(['011', '015', '018', '020'])
    expect(filterProjects(projects, { level: 2, category: 'Systems Engineering' })).toEqual([])
  })

  it('returns an empty result for unmatched search or status', () => {
    expect(filterProjects(projects, { search: 'no-such-project' })).toEqual([])
    expect(filterProjects(projects, { status: 'Completed' })).toEqual([])
  })

  it('resets all filters and leaves input data and canonical ordering intact', () => {
    const before = copy()
    filterProjects(projects, { level: 3, search: 'react' })
    expect(filterProjects(projects, { search: '', level: 'all', category: 'all', status: 'all' })).toEqual(projects)
    expect(projects).toEqual(before)
  })
})

describe('progress', () => {
  it('derives accurate initial zero completion rather than counting the portfolio', () => {
    expect(getProgress(projects)).toMatchObject({ total: 100, completed: 0, planned: 100, inProgress: 0, implemented: 0, percentage: 0 })
  })

  it('counts only completed records and calculates each level independently', () => {
    const data = copy()
    data[0].status = 'Completed'
    data[1].status = 'Implemented'
    data[2].status = 'In progress'
    data[10].status = 'Completed'
    const progress = getProgress(data)
    expect(progress).toMatchObject({ total: 100, completed: 2, planned: 96, inProgress: 1, implemented: 1, percentage: 2 })
    expect(progress.byLevel.slice(0, 3).map(({ percentage }) => percentage)).toEqual([10, 10, 0])
  })

  it('handles empty collections without NaN or division by zero', () => {
    expect(getProgress([])).toMatchObject({ total: 0, completed: 0, percentage: 0 })
    expect(getProgress([]).byLevel.every((level) => level.percentage === 0)).toBe(true)
  })
})
