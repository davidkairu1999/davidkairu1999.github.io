import { describe, expect, it } from 'vitest'
import { projects } from '../src/data/projects'
import { getProgress } from '../src/lib/catalog'

const verifiedIds = ["071", "072", "073", "074", "075", "076", "077", "078", "079", "080"]
describe('verified Level8 integration', () => {
  it('preserves the curriculum and separates implementation from personal completion', () => {
    expect(getProgress(projects)).toMatchObject({ total: 100, implemented: 90, planned: 10, completed: 0, inProgress: 0, percentage: 0 })
    expect(projects.slice(70, 80).map(project => [project.id, project.level, project.status])).toEqual(Array.from({ length: 10 }, (_, index) => {
      const id = String(index + 71).padStart(3, '0')
      return [id, 8, verifiedIds.includes(id) ? 'Implemented' : 'Planned']
    }))
  })
  it('records verified sources, genuine demonstrations and pending learning', () => {
    for (const id of verifiedIds) {
      const project = projects.find(item => item.id === id)!
      expect(project.repositoryUrl).toMatch(/^https:\/\/github.com\/davidkairu1999\//)
      expect(project.screenshots).toHaveLength(1)
      expect(project.screenshots[0].src).toBe(`/demos/project-${project.id}-terminal.png`)
      expect(project.demoUrl).toBeUndefined()
      expect(project.evidence).toMatchObject({ repositoryVerified: true, documentationReviewed: false, personalWalkthrough: false, independentChange: false })
      expect(project.evidence?.demoVerified).not.toBe(true)
      expect(project.testResults.join(' ')).toMatch(/Final published commit [a-f0-9]{40}; matching successful GitHub Actions run [0-9]+\./)
      expect(project.learningOutcomes.every(outcome => outcome.startsWith('Pending'))).toBe(true)
    }
  })
})
