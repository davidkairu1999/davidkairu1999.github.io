import { expect, test } from '@playwright/test'
import { projects } from '../src/data/projects'

const batch = projects.filter(project => Number(project.id) >= 21 && Number(project.id) <= 30)
for (const project of batch) {
  test(`@frontend-batch verified record ${project.id}: source, demo, screenshot and pending learning`, async ({ page, request }) => {
    await page.goto('/#project100')
    await page.getByLabel('Level', { exact: true }).selectOption('3')
    const row = page.locator('.project-list details').filter({ has: page.locator('.project-id', { hasText: project.id }) })
    await expect(row).toHaveCount(1)
    await expect(row.locator('.project-title strong')).toHaveText(project.title)
    await expect(row.locator('.status')).toHaveText('Implemented')
    await row.locator('summary').click()
    await expect(row.getByRole('link', { name: 'Source code' })).toHaveAttribute('href', project.repositoryUrl!)
    await expect(row.getByRole('link', { name: 'Live demo' })).toHaveAttribute('href', project.demoUrl!)
    const screenshot = row.getByRole('img')
    await screenshot.scrollIntoViewIfNeeded()
    await expect(screenshot).toBeVisible()
    await expect.poll(() => screenshot.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true)
    expect((await request.get(project.screenshots[0].src)).ok()).toBe(true)
    expect(project.evidence?.documentationReviewed).toBe(false)
    expect(project.evidence?.personalWalkthrough).toBe(false)
    expect(project.evidence?.independentChange).toBe(false)
    await expect(row).toContainText('Pending personal')
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  })
}
