export const statuses = ['Planned', 'In progress', 'Implemented', 'Completed'] as const

export type ProjectStatus = (typeof statuses)[number]

/** Evidence is recorded only after someone has actually checked the work. */
export interface ProjectEvidence {
  verifiedAt: string
  repositoryVerified?: boolean
  demoVerified?: boolean
  documentationReviewed?: boolean
  personalWalkthrough?: boolean
  independentChange?: boolean
}

export interface Project {
  id: string
  title: string
  level: number
  category: string
  status: ProjectStatus
  description: string
  technologies: string[]
  repositoryUrl?: string
  demoUrl?: string
  screenshots: { src: string; alt: string }[]
  architecture: string
  challenges: string[]
  decisions: string[]
  testResults: string[]
  learningOutcomes: string[]
  evidence?: ProjectEvidence
}

export interface CatalogFilters {
  search?: string
  level?: number | 'all'
  category?: string | 'all'
  status?: ProjectStatus | 'all'
}
