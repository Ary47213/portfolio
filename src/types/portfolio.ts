import type { IconType } from 'react-icons'

export interface NavigationItem {
  label: string
  href: `#${string}`
}

export interface Skill {
  name: string
  icon: IconType
  detail?: string
}

export interface SkillGroup {
  category: string
  icon: IconType
  skills: Skill[]
}

export interface AboutHighlight {
  label: string
  title: string
  description: string
  icon: IconType
}

export interface ExperienceEntry {
  role: string
  status: string
  responsibilities?: string[]
  achievements?: string[]
}

export type RoadmapStatus = 'Exploring' | 'Planned'

export interface RoadmapItem {
  title: string
  description: string
  status: RoadmapStatus
  icon: IconType
  topics: string[]
}

export interface SocialLink {
  label: string
  href: string
  icon: IconType
}

export interface Profile {
  name: string
  role: string
  summary: string
  email: string
}

export interface Education {
  degree: string
  institution: string
  expectedGraduation: string
}

export interface ContactFormValues {
  name: string
  email: string
  subject: string
  message: string
}

export type ContactFormErrors = Partial<
  Record<keyof ContactFormValues, string>
>

