import { Language } from '@/context/GlobalContext'

export type LocalizedText = Record<Language, string>

export interface CoreSkill {
  id: string
  name: LocalizedText
  icons: string[]
  usage: LocalizedText
  certificateId?: string
}

export interface SkillDomain {
  id: string
  title: LocalizedText
  items: { label: LocalizedText; icons: string[] }[]
}

export interface SkillsSectionContent {
  title: LocalizedText
  domainsTitle: LocalizedText
  core: CoreSkill[]
  domains: SkillDomain[]
}
