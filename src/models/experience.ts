import { Language } from '@/context/GlobalContext'

export type ExperienceView = 'work' | 'projects'

export type LocalizedText = Record<Language, string>

interface ExperienceContent {
  id: string
  title: LocalizedText
  subtitle: LocalizedText
  period?: LocalizedText
  summary: LocalizedText
  details: LocalizedText
  stack: string[]
  imageUrl?: string
  repoUrl?: string
  siteUrl?: string
}

export interface ExperienceItem extends ExperienceContent {
  view: ExperienceView
  contributions?: ExperienceContent[]
}
