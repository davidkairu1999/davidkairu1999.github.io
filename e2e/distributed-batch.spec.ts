import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { projects } from '../src/data/projects'

const batch = projects.filter(project => Number(project.id) >= 81 && Number(project.id) <= 90 && project.status === 'Implemented')
for (const project of batch) {
  test(`@distributed-batch verified ${project.id}: source, actual screenshot and pending learning`, async ({ page, request }) => {
    await page.goto('/#project100')
    await page.getByLabel('Level', { exact: true }).selectOption('9')
    const row = page.locator('.project-list details').filter({ has: page.locator('.project-id', { hasText: project.id }) })
    await expect(row).toHaveCount(1)
    await expect(row.locator('.project-title strong')).toHaveText(project.title)
    await expect(row.locator('.status')).toHaveText('Implemented')
    await row.locator('summary').click()
    await expect(row.getByRole('link', { name: 'Source code' })).toHaveAttribute('href', project.repositoryUrl!)
    await expect(row.getByRole('link', { name: 'Live demo' })).toHaveCount(0)
    await expect(row.getByRole('img')).toHaveCount(project.screenshots.length)
    for (const [index, evidenceImage] of project.screenshots.entries()) {
      const screenshot = row.getByRole('img').nth(index)
      await expect(screenshot).toHaveAttribute('src', evidenceImage.src)
      await expect(screenshot).toHaveAttribute('alt', evidenceImage.alt)
      await screenshot.scrollIntoViewIfNeeded()
      await expect(screenshot).toBeVisible()
      await expect.poll(() => screenshot.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth === 1440)).toBe(true)
      const response = await request.get(evidenceImage.src)
      expect(response.ok()).toBe(true)
      expect(response.headers()['content-type']).toContain('image/png')
    }
    expect(project.evidence?.repositoryVerified).toBe(true)
    expect(project.evidence?.documentationReviewed).toBe(false)
    expect(project.evidence?.personalWalkthrough).toBe(false)
    expect(project.evidence?.independentChange).toBe(false)
    const learning = row.getByRole('heading', { name: 'Learning outcomes', exact: true }).locator('..').getByRole('listitem')
    await expect(learning).toHaveText(project.learningOutcomes)
    expect(project.learningOutcomes.every(outcome => outcome.startsWith('Pending '))).toBe(true)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  })
}

for (const width of [375, 768, 1440]) {
  test(`@distributed-batch ${width}px complete Level9 catalog remains accessible`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 })
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto('/#project100')
    await page.getByLabel('Level', { exact: true }).selectOption('9')
    await expect(page.locator('.project-list details')).toHaveCount(10)
    await expect(page.locator('.project-list .status')).toHaveText(projects.slice(80, 90).map(project => project.status))
    const capstone = page.locator('.project-list details').filter({ has: page.locator('.project-id', { hasText: '090' }) })
    await capstone.locator('summary').focus()
    await page.keyboard.press('Enter')
    await expect(capstone.getByRole('link', { name: 'Source code' })).toBeVisible()
    const expectedLearning = projects.find(project => project.id === '090')!.learningOutcomes
    const learning = capstone.getByRole('heading', { name: 'Learning outcomes', exact: true }).locator('..').getByRole('listitem')
    await expect(learning).toHaveText(expectedLearning)
    expect(expectedLearning.every(outcome => outcome.startsWith('Pending '))).toBe(true)
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    expect(errors).toEqual([])
  })
}
