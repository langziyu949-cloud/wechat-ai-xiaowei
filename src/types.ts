import type { LucideIcon } from 'lucide-react'

export type FeatureCard = {
  title: string
  description: string
  example: string
  icon: LucideIcon
  status: 'confirmed' | 'testing'
}

export type FaqItem = {
  question: string
  answer: string
}

export type DemoResponse = {
  label: string
  title: string
  summary: string
  steps: string[]
  action: string
  tone: 'green' | 'blue' | 'amber'
}
