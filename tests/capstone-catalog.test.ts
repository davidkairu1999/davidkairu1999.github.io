import { describe, expect, it } from 'vitest'
import { projects } from '../src/data/projects'
import { getProgress } from '../src/lib/catalog'

const verifiedIds = ["091", "092", "093", "094", "095", "096", "097", "098", "099", "100"]
describe('verified Level 10 integration', () => {
  it('preserves all curriculum identities and pending personal learning', () => {
    expect(getProgress(projects)).toMatchObject({ total: 100, implemented: 100, planned: 0, completed: 0, inProgress: 0, percentage: 0 })
    expect(projects.slice(90, 100).map(project => [project.id, project.level, project.status])).toEqual(verifiedIds.map(id => [id, 10, 'Implemented']))
  })
  it('records verified sources and actual derived receipt images', () => {
    for (const id of verifiedIds) {
      const project = projects.find(item => item.id === id)!
      expect(project.repositoryUrl).toMatch(/^https:\/\/github.com\/davidkairu1999\//)
      expect(project.screenshots).toHaveLength(1)
      expect(project.screenshots[0].src).toBe(`/demos/project-${id}-runtime.png`)
      expect(project.screenshots[0].alt).toContain('Selected actual runtime')
      expect(project.demoUrl).toBeUndefined()
      expect(project.evidence).toMatchObject({ repositoryVerified: true, documentationReviewed: false, personalWalkthrough: false, independentChange: false })
      expect(project.evidence?.demoVerified).not.toBe(true)
      expect(project.testResults.join(' ')).toMatch(/Final published commit [a-f0-9]{40}; matching successful GitHub Actions run [0-9]+\./)
      expect(project.learningOutcomes.every(outcome => outcome.startsWith('Pending '))).toBe(true)
    }
  })
})
