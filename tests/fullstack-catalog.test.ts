import { describe, expect, it } from 'vitest'
import { projects } from '../src/data/projects'
import { getProgress } from '../src/lib/catalog'

describe('verified Level4 integration', () => {
  it('records verified implementations while personal curriculum completion stays pending', () => {
    expect(getProgress(projects)).toMatchObject({ total: 100, implemented: 70, planned: 30, completed: 0, inProgress: 0, percentage: 0 })
    expect(projects.slice(30, 40).map(project => [project.id, project.level, project.status])).toEqual(Array.from({ length: 10 }, (_, index) => [String(index + 31).padStart(3, '0'), 4, 'Implemented']))
  })
  it('publishes source and actual screenshots without claiming public full-stack demos or personal learning', () => {
    for (const project of projects.slice(30, 40)) {
      expect(project.repositoryUrl).toMatch(/^https:\/\/github.com\/davidkairu1999\//)
      expect(project.screenshots).toHaveLength(1)
      expect(project.screenshots[0].src).toBe(`/demos/project-${project.id}-app.png`)
      expect(project.demoUrl).toBeUndefined()
      expect(project.evidence).toMatchObject({ repositoryVerified: true, documentationReviewed: false, personalWalkthrough: false, independentChange: false })
      expect(project.evidence?.demoVerified).not.toBe(true)
      expect(project.testResults.join(' ')).toMatch(/Final published commit [a-f0-9]{40}; matching successful GitHub Actions run [0-9]+\./)
      expect(project.learningOutcomes.every(outcome => outcome.startsWith('Pending'))).toBe(true)
    }
  })
})
