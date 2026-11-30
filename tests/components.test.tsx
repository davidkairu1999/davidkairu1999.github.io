import { describe, expect, it, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ProjectDashboard, ProjectDetails } from '../src/sections/ProjectDashboard'
import { Navigation } from '../src/components/Navigation'
import { projects, statuses } from '../src/data/projects'
import type { Project } from '../src/types/project'

// UI behavior has stable fixtures; adding real progress never requires test edits.
vi.mock('../src/data/projects', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../src/data/projects')>()
  return {
    ...actual,
    projects: actual.projects.map(({ id, title, level, category }) => ({
      id, title, level, category,
      status: 'Planned',
      description: 'Planned test fixture',
      technologies: [],
      screenshots: [],
      architecture: '',
      challenges: [],
      decisions: [],
      testResults: [],
      learningOutcomes: [],
    } satisfies Project)),
  }
})

describe('project catalog interactions', () => {
  it('starts with ten planned projects and reports actual zero completion', () => {
    render(<ProjectDashboard />)
    expect(screen.getByRole('status')).toHaveTextContent('Showing 1–10 of 100 projects')
    expect(screen.getByRole('progressbar', { name: 'Overall curriculum completion' })).toHaveAttribute('value', '0')
    expect(screen.getByText('Command-Line Task Manager')).toBeInTheDocument()
    expect(screen.queryByText('Task Management REST API')).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Completed work' })).not.toBeInTheDocument()
  })

  it('searches the visible catalog by project name or ID', async () => {
    const user = userEvent.setup()
    render(<ProjectDashboard />)
    const search = screen.getByRole('searchbox', { name: 'Search projects' })
    await user.type(search, 'COMMAND-LINE')
    expect(screen.getByRole('status')).toHaveTextContent('Showing 1–1 of 1 projects')
    expect(screen.getByText('Command-Line Task Manager')).toBeInTheDocument()
    expect(screen.queryByText('Intelligent File Organizer')).not.toBeInTheDocument()
    await user.clear(search)
    await user.type(search, '075')
    expect(screen.getByText('Retrieval-Augmented Generation System')).toBeInTheDocument()
  })

  it('combines search with level, category and status filters', async () => {
    const user = userEvent.setup()
    render(<ProjectDashboard />)
    await user.type(screen.getByLabelText('Search projects'), 'API')
    await user.selectOptions(screen.getByLabelText('Level'), '2')
    await user.selectOptions(screen.getByLabelText('Category'), 'Backend Engineering')
    await user.selectOptions(screen.getByLabelText('Status'), 'Planned')
    expect(screen.getByRole('status')).toHaveTextContent('Showing 1–4 of 4 projects')
    expect(screen.getByText('Task Management REST API')).toBeInTheDocument()
    expect(screen.getByText('API Gateway and Rate Limiter')).toBeInTheDocument()
    expect(screen.queryByText('API-Powered Weather CLI')).not.toBeInTheDocument()
    await user.selectOptions(screen.getByLabelText('Category'), 'Systems Engineering')
    expect(screen.getByRole('status')).toHaveTextContent('No projects found')
  })

  it('announces a useful empty state and recovers through its reset action', async () => {
    const user = userEvent.setup()
    render(<ProjectDashboard />)
    await user.type(screen.getByLabelText('Search projects'), 'no-such-project')
    expect(screen.getByRole('heading', { name: 'No matching projects' })).toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'Catalog pages' })).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Reset all filters' }))
    expect(screen.getByLabelText('Search projects')).toHaveValue('')
    expect(screen.getByRole('status')).toHaveTextContent('Showing 1–10 of 100 projects')
  })

  it('does not show planned work when the completed status is selected', async () => {
    const user = userEvent.setup()
    render(<ProjectDashboard />)
    await user.selectOptions(screen.getByLabelText('Status'), 'Completed')
    expect(screen.getByRole('status')).toHaveTextContent('No projects found')
    expect(screen.queryByText('Command-Line Task Manager')).not.toBeInTheDocument()
  })

  it('resets every active filter to its default', async () => {
    const user = userEvent.setup()
    render(<ProjectDashboard />)
    await user.type(screen.getByLabelText('Search projects'), 'API')
    await user.selectOptions(screen.getByLabelText('Level'), '2')
    await user.selectOptions(screen.getByLabelText('Category'), 'Backend Engineering')
    await user.selectOptions(screen.getByLabelText('Status'), 'Planned')
    await user.click(screen.getByRole('button', { name: 'Reset filters' }))
    expect(screen.getByLabelText('Search projects')).toHaveValue('')
    for (const label of ['Level', 'Category', 'Status']) expect(screen.getByLabelText(label)).toHaveValue('all')
    expect(screen.getByRole('status')).toHaveTextContent('Showing 1–10 of 100 projects')
  })

  it('paginates the original order and resets pagination when filters reset or change', async () => {
    const user = userEvent.setup()
    render(<ProjectDashboard />)
    expect(screen.getByRole('button', { name: '← Previous' })).toBeDisabled()
    await user.click(screen.getByRole('button', { name: 'Next →' }))
    expect(screen.getByRole('status')).toHaveTextContent('Showing 11–20 of 100 projects')
    expect(screen.getByText('Task Management REST API')).toBeInTheDocument()
    expect(screen.queryByText('Command-Line Task Manager')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Reset filters' }))
    expect(screen.getByText('Page 1 of 10')).toBeInTheDocument()
    expect(screen.getByText('Command-Line Task Manager')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Next →' }))
    await user.type(screen.getByLabelText('Search projects'), '001')
    expect(screen.getByRole('status')).toHaveTextContent('Showing 1–1 of 1 projects')
    expect(screen.getByText('Command-Line Task Manager')).toBeInTheDocument()
  })

  it('lets roadmap buttons select and clear the matching level filter', async () => {
    const user = userEvent.setup()
    render(<ProjectDashboard />)
    const backend = screen.getByRole('button', { name: /LEVEL 02.*Backend Engineering/ })
    await user.click(backend)
    expect(backend).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByLabelText('Level')).toHaveValue('2')
    expect(screen.getByRole('status')).toHaveTextContent('Showing 1–10 of 10 projects')
    await user.click(backend)
    expect(backend).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByLabelText('Level')).toHaveValue('all')
  })
})

describe('project details', () => {
  it.each(statuses)('renders the real %s status', (status) => {
    render(<ProjectDetails project={{ ...projects[0], status }} />)
    expect(screen.getByText(status)).toBeInTheDocument()
  })

  it('starts collapsed, expands native details, and keeps planned records free of invented links', async () => {
    const user = userEvent.setup()
    const { container } = render(<ProjectDetails project={projects[0]} />)
    const details = container.querySelector('details')!
    expect(details).not.toHaveAttribute('open')
    await user.click(screen.getByText('Command-Line Task Manager'))
    expect(details).toHaveAttribute('open')
    expect(screen.getByText(projects[0].description)).toBeVisible()
    expect(screen.queryByRole('link', { name: /Source code/ })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /Live demo/ })).not.toBeInTheDocument()
    await user.click(screen.getByText('Command-Line Task Manager'))
    expect(details).not.toHaveAttribute('open')
  })

  it.each([
    { repositoryUrl: 'https://github.com/davidkairu1999/test-fixture', demoUrl: undefined },
    { repositoryUrl: undefined, demoUrl: 'https://example.com/demo' },
    { repositoryUrl: 'https://github.com/davidkairu1999/test-fixture', demoUrl: 'https://example.com/demo' },
  ])('renders only supplied source and demo links (%#)', async ({ repositoryUrl, demoUrl }) => {
    const user = userEvent.setup()
    render(<ProjectDetails project={{ ...projects[0], status: 'In progress', repositoryUrl, demoUrl }} />)
    await user.click(screen.getByText('Command-Line Task Manager'))
    if (repositoryUrl) expect(screen.getByRole('link', { name: /Source code/ })).toHaveAttribute('href', repositoryUrl)
    else expect(screen.queryByRole('link', { name: /Source code/ })).not.toBeInTheDocument()
    if (demoUrl) expect(screen.getByRole('link', { name: /Live demo/ })).toHaveAttribute('href', demoUrl)
    else expect(screen.queryByRole('link', { name: /Live demo/ })).not.toBeInTheDocument()
  })

  it('presents supplied engineering evidence and accessible screenshots', async () => {
    const user = userEvent.setup()
    const project: Project = {
      ...projects[0],
      status: 'Implemented',
      technologies: ['Python'],
      architecture: 'Fixture architecture',
      challenges: ['Fixture challenge'],
      decisions: ['Fixture decision'],
      testResults: ['Fixture verified test result'],
      learningOutcomes: ['Fixture learning outcome'],
      screenshots: [{ src: '/fixture.png', alt: 'Fixture command-line interface' }],
    }
    render(<ProjectDetails project={project} />)
    await user.click(screen.getByText('Command-Line Task Manager'))
    expect(within(screen.getByRole('list', { name: 'Technologies' })).getByText('Python')).toBeVisible()
    for (const label of ['Architecture', 'Engineering challenges', 'Technical decisions', 'Verified test results', 'Learning outcomes']) {
      expect(screen.getByRole('heading', { name: label })).toBeVisible()
    }
    expect(screen.getByText('Fixture verified test result')).toBeVisible()
    expect(screen.getByRole('img', { name: 'Fixture command-line interface' })).toHaveAttribute('loading', 'lazy')
  })
})

describe('navigation', () => {
  it('provides static-host-compatible anchors for every primary section', () => {
    render(<Navigation />)
    const navigation = within(screen.getByRole('navigation', { name: 'Primary' }))
    for (const [label, id] of [['Home', 'home'], ['About', 'about'], ['Projects', 'projects'], ['Project 100', 'project100'], ['Skills', 'skills'], ['Experience', 'experience'], ['Contact', 'contact']]) {
      expect(navigation.getByRole('link', { name: label })).toHaveAttribute('href', `#${id}`)
    }
  })

  it('opens with the keyboard and closes on Escape with focus restored to the toggle', async () => {
    const user = userEvent.setup()
    render(<Navigation />)
    const toggle = screen.getByRole('button', { name: 'Menu' })
    toggle.focus()
    await user.keyboard('{Enter}')
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(toggle).toHaveAttribute('aria-controls', 'primary-navigation')
    await user.tab()
    expect(screen.getByRole('link', { name: 'Home' })).toHaveFocus()
    await user.keyboard('{Escape}')
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveFocus()
  })

  it('closes the mobile menu after selecting a section', async () => {
    const user = userEvent.setup()
    render(<Navigation />)
    const toggle = screen.getByRole('button', { name: 'Menu' })
    await user.click(toggle)
    await user.click(screen.getByRole('link', { name: 'Contact' }))
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })
})
