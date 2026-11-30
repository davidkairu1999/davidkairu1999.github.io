import { mkdir } from 'node:fs/promises'
import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { projects } from '../src/data/projects'
import { profile } from '../src/data/profile'
import { filterProjects } from '../src/lib/catalog'

const profileURL = profile.githubUrl
const curriculumURL = profile.curriculumUrl
const completedCount = projects.filter(project => project.status === 'Completed').length
const sizes = [
  { name: 'mobile', width: 375, height: 812 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1440, height: 1000 },
]

test('home loads with truthful identity, curriculum progress, and all sections', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle('David Kairu — Software Engineering & Project 100')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('David Kairu.')
  await expect(page.getByText('Open to software engineering opportunities', { exact: true })).toBeVisible()
  await expect(page.getByRole('progressbar', { name: 'Overall curriculum completion' })).toHaveAttribute('value', String(Math.round(completedCount / projects.length * 100)))
  await expect(page.locator('.completion-stat')).toContainText(`${completedCount} / ${projects.length}`)
  await expect(page.locator('.project-list details')).toHaveCount(10)
  await expect(page.locator('.project-list .status')).toHaveText(projects.slice(0, 10).map(project => project.status))
  for (const id of ['home', 'about', 'projects', 'project100', 'skills', 'experience', 'contact']) {
    await expect(page.locator(`main > section#${id}`)).toHaveCount(1)
  }
  if (profile.resumeUrl) await expect(page.getByRole('link', { name: /résumé/i })).toHaveAttribute('href', profile.resumeUrl)
  else await expect(page.getByRole('link', { name: /résumé/i })).toHaveCount(0)
  await expect(page.locator('.completed-projects details')).toHaveCount(completedCount)
})

test('desktop navigation reaches every static-compatible section anchor', async ({ page }) => {
  await page.goto('/')
  const navigation = page.getByRole('navigation', { name: 'Primary' })
  for (const [name, id] of [['About', 'about'], ['Projects', 'projects'], ['Project 100', 'project100'], ['Skills', 'skills'], ['Experience', 'experience'], ['Contact', 'contact'], ['Home', 'home']]) {
    await navigation.getByRole('link', { name, exact: true }).click()
    await expect(page).toHaveURL(new RegExp(`#${id}$`))
    await expect(page.locator(`#${id}`)).toBeInViewport()
  }
})

test('mobile navigation opens, closes on Escape with focus return, and follows links', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  const menu = page.getByRole('button', { name: 'Menu', exact: true })
  await expect(page.getByRole('navigation', { name: 'Primary' })).toBeHidden()
  await menu.click()
  await expect(page.getByRole('button', { name: 'Close', exact: true })).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  await page.keyboard.press('Enter')
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Project 100', exact: true }).click()
  await expect(page).toHaveURL(/#project100$/)
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  await expect(page.getByRole('navigation', { name: 'Primary' })).toBeHidden()
})

test('keyboard skip link and native project details are operable', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
  const project = page.locator('.project-list details').first()
  const summary = project.locator('summary')
  await summary.focus()
  await page.keyboard.press('Enter')
  await expect(project).toHaveAttribute('open', '')
  await expect(project.getByText(projects[0].description, { exact: true })).toBeVisible()
  await page.keyboard.press('Space')
  await expect(project).not.toHaveAttribute('open', '')
})

test('search matches IDs and case-insensitive titles', async ({ page }) => {
  await page.goto('/#project100')
  const search = page.getByRole('searchbox', { name: 'Search projects' })
  await search.fill('079')
  await expect(page.locator('.project-list .project-title strong')).toHaveText(filterProjects(projects, { search: '079' }).slice(0, 10).map(project => project.title))
  await search.fill('command-line TASK')
  await expect(page.locator('.project-list .project-title strong')).toHaveText(filterProjects(projects, { search: 'command-line TASK' }).slice(0, 10).map(project => project.title))
})

test('search, level, category, and status filters combine and reset', async ({ page }) => {
  await page.goto('/#project100')
  await page.getByRole('searchbox', { name: 'Search projects' }).fill('service')
  await page.getByLabel('Level', { exact: true }).selectOption('2')
  await page.getByLabel('Category', { exact: true }).selectOption('Backend Engineering')
  const selectedStatus = projects.find(project => project.level === 2 && project.title.includes('Service'))!.status
  await page.getByLabel('Status', { exact: true }).selectOption(selectedStatus)
  const expected = filterProjects(projects, { search: 'service', level: 2, category: 'Backend Engineering', status: selectedStatus })
  expect(expected.length).toBeGreaterThan(0)
  await expect(page.locator('.project-list .project-title strong')).toHaveText(expected.map(project => project.title))
  await expect(page.getByRole('status')).toHaveText(`Showing 1–${expected.length} of ${expected.length} projects`)
  await page.getByRole('button', { name: 'Reset filters', exact: true }).click()
  await expect(page.getByRole('searchbox', { name: 'Search projects' })).toHaveValue('')
  for (const label of ['Level', 'Category', 'Status']) await expect(page.getByLabel(label, { exact: true })).toHaveValue('all')
  await expect(page.getByRole('status')).toHaveText('Showing 1–10 of 100 projects')
})

test('empty results explain the state and offer a functional reset', async ({ page }) => {
  await page.goto('/#project100')
  await page.getByRole('searchbox', { name: 'Search projects' }).fill('__e2e_no_catalog_match__')
  await expect(page.getByRole('status')).toHaveText('No projects found')
  await expect(page.getByRole('heading', { name: 'No matching projects' })).toBeVisible()
  await expect(page.locator('.project-list details')).toHaveCount(0)
  await expect(page.getByRole('navigation', { name: 'Catalog pages' })).toHaveCount(0)
  await page.getByRole('button', { name: 'Reset all filters' }).click()
  await expect(page.getByRole('status')).toHaveText('Showing 1–10 of 100 projects')
})

test('pagination preserves exact curriculum order and resets when filters change', async ({ page }) => {
  await page.goto('/#project100')
  const previous = page.getByRole('button', { name: 'Previous' })
  const next = page.getByRole('button', { name: 'Next' })
  await expect(previous).toBeDisabled()
  await next.click()
  await expect(page.locator('.project-list .project-id').first()).toHaveText('011')
  await expect(page.getByRole('status')).toHaveText('Showing 11–20 of 100 projects')
  for (let pageIndex = 2; pageIndex < 10; pageIndex++) await next.click()
  await expect(page.locator('.project-list .project-id').last()).toHaveText('100')
  await expect(next).toBeDisabled()
  await previous.click()
  await expect(page.locator('.project-list .project-id').first()).toHaveText('081')
  await page.getByRole('searchbox', { name: 'Search projects' }).fill('001')
  await expect(page.locator('.project-list .project-id')).toHaveText(filterProjects(projects, { search: '001' }).slice(0, 10).map(project => project.id))
  const filteredCount = filterProjects(projects, { search: '001' }).length
  await expect(page.getByRole('status')).toHaveText(`Showing 1–${Math.min(10, filteredCount)} of ${filteredCount} projects`)
})

test('roadmap buttons filter a level and toggle back to all projects', async ({ page }) => {
  await page.goto('/#project100')
  const level = page.getByRole('button', { name: /LEVEL 02.*Backend Engineering/ })
  await level.click()
  await expect(level).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByLabel('Level', { exact: true })).toHaveValue('2')
  await expect(page.locator('.project-list .project-id').first()).toHaveText('011')
  await expect(page.getByRole('status')).toHaveText('Showing 1–10 of 10 projects')
  await level.click()
  await expect(level).toHaveAttribute('aria-pressed', 'false')
  await expect(page.getByRole('status')).toHaveText('Showing 1–10 of 100 projects')
})

test('public external links use verified profile and project destinations', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('link', { name: 'View GitHub' })).toHaveAttribute('href', profileURL)
  await expect(page.getByRole('link', { name: 'Find me on GitHub' })).toHaveAttribute('href', profileURL)
  await expect(page.getByRole('link', { name: 'Read the curriculum' })).toHaveAttribute('href', curriculumURL)
  await expect(page.getByRole('link', { name: /FOLLOW THE JOURNEY Project 100 index/ })).toHaveAttribute('href', curriculumURL)
  const destinations = await page.locator('a[href^="https://"]').evaluateAll(links => links.map(link => link.getAttribute('href')))
  expect(destinations.length).toBeGreaterThanOrEqual(4)
  const allowed = new Set([profileURL, curriculumURL, profile.linkedinUrl, profile.resumeUrl, ...projects.flatMap(project => [project.repositoryUrl, project.demoUrl])])
  expect(destinations.every(destination => allowed.has(destination ?? undefined))).toBe(true)
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(profile.email ? 1 : 0)
  for (const [index, project] of projects.slice(0, 10).entries()) {
    const row = page.locator('.project-list details').nth(index)
    if (project.repositoryUrl) await expect(row.locator('a').filter({ hasText: 'Source code' })).toHaveAttribute('href', project.repositoryUrl)
    if (project.demoUrl) await expect(row.locator('a').filter({ hasText: 'Live demo' })).toHaveAttribute('href', project.demoUrl)
    await expect(row.locator('a')).toHaveCount(Number(Boolean(project.repositoryUrl)) + Number(Boolean(project.demoUrl)))
  }
})

test('production scripts and styles load locally without browser or request errors', async ({ page, baseURL }) => {
  const errors: string[] = []
  const failedRequests: string[] = []
  const assets: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  page.on('requestfailed', request => failedRequests.push(request.url()))
  page.on('response', response => {
    if (response.status() >= 400) failedRequests.push(`${response.status()} ${response.url()}`)
    if (['script', 'stylesheet', 'image', 'font'].includes(response.request().resourceType())) assets.push(response.url())
  })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.getByRole('searchbox', { name: 'Search projects' }).fill('100')
  await expect(page.locator('.project-list .project-id')).toHaveText(filterProjects(projects, { search: '100' }).slice(0, 10).map(project => project.id))
  await page.waitForLoadState('networkidle')
  expect(errors).toEqual([])
  expect(failedRequests).toEqual([])
  expect(assets.some(url => /\.js(?:\?|$)/.test(url))).toBe(true)
  expect(assets.some(url => /\.css(?:\?|$)/.test(url))).toBe(true)
  const verifiedScreenshots = new Set(projects.flatMap(project => project.screenshots.map(screenshot => screenshot.src)))
  expect(assets.every(url => new URL(url).origin === new URL(baseURL!).origin || verifiedScreenshots.has(url))).toBe(true)
})

test('metadata and crawler assets are valid in the production build', async ({ page, request }) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://davidkairu1999.github.io/')
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Amherst College/)
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://davidkairu1999.github.io/og-image.png')
  const robots = await request.get('/robots.txt')
  expect(robots.ok()).toBe(true)
  expect(await robots.text()).toContain('Sitemap: https://davidkairu1999.github.io/sitemap.xml')
  const sitemap = await request.get('/sitemap.xml')
  expect(sitemap.ok()).toBe(true)
  expect(await sitemap.text()).toContain('<loc>https://davidkairu1999.github.io/</loc>')
  const favicon = await request.get('/favicon.svg')
  expect(favicon.ok()).toBe(true)
  expect(favicon.headers()['content-type']).toContain('image/svg+xml')
  const socialImage = await request.get('/og-image.png')
  expect(socialImage.ok()).toBe(true)
  expect(socialImage.headers()['content-type']).toContain('image/png')
})

for (const size of sizes) {
  test(`responsive layout has no horizontal overflow at ${size.width}px and produces screenshots`, async ({ page }) => {
    await page.setViewportSize({ width: size.width, height: size.height })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
    await page.locator('.project-list summary').first().click()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
    await page.locator('.project-list summary').first().click()
    await page.evaluate(() => window.scrollTo(0, 0))
    await mkdir('test-results/screenshots', { recursive: true })
    await page.screenshot({ path: `test-results/screenshots/${size.name}-${size.width}.png`, fullPage: true })
    await page.screenshot({ path: `test-results/screenshots/${size.name}-${size.width}-viewport.png` })
  })

  test(`axe audit has no WCAG A or AA violations at ${size.width}px`, async ({ page }) => {
    await page.setViewportSize({ width: size.width, height: size.height })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await page.locator('.project-list summary').first().click()
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
    expect(results.violations).toEqual([])
    if (size.width <= 850) {
      await page.getByRole('button', { name: 'Menu', exact: true }).click()
      const menuResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
      expect(menuResults.violations).toEqual([])
    }
  })
}

test('reduced motion disables smooth scrolling and decorative transitions', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto')
  expect(await page.locator('.button.primary').evaluate(element => getComputedStyle(element).transitionDuration)).toBe('0s')
})

test('@smoke deployed or preview site supports direct anchors and working project search', async ({ page }) => {
  const response = await page.goto('/#project100')
  expect(response?.status()).toBe(200)
  await expect(page.getByRole('searchbox', { name: 'Search projects' })).toBeVisible()
  await page.getByRole('searchbox', { name: 'Search projects' }).fill('Distributed Cache')
  await expect(page.locator('.project-list .project-id')).toHaveText(filterProjects(projects, { search: 'Distributed Cache' }).slice(0, 10).map(project => project.id))
  await page.locator('.project-list summary').first().click()
  await expect(page.locator('.project-list .project-detail').first()).toBeVisible()
  await page.getByRole('button', { name: 'Reset filters', exact: true }).click()
  await expect(page.getByRole('status')).toHaveText('Showing 1–10 of 100 projects')
})
