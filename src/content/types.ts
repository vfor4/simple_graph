import type { Language } from '../i18n'

/** Mirrors the folder tree under content/: the folder name is the id. */
export interface TreeNode {
  id: string
  children?: TreeNode[]
}

/**
 * One language file of a topic (content/.../<lang>.yaml). Must match content/schema/lesson.schema.json.
 * Inline `code` in backticks is rendered as code. `code` fields name a file in the topic's code/ folder.
 */
export interface TopicText {
  title: string
  description: string
  reminder?: string
  explanation?: {
    intro: string
    details: string[]
    rules: string[]
    takeaways: string[]
    note?: string
  }
  examples?: { code: string; title: string; description: string }[]
  pitfalls?: { title: string; why: string; fix: string; code?: string }[]
  useCases?: { title: string; scenario: string; why: string; code?: string }[]
  /** Interview questions: the most asked ones, and deeper ones that test real understanding. */
  questions?: { common?: Question[]; deep?: Question[] }
}

/** One interview question. `answer` holds key points, shown in order. */
export interface Question {
  question: string
  answer: string[]
  code?: string
}

/** A topic as served by virtual:knowledge-content. */
export interface Topic {
  /** File name in code/ without .java → Java source. Shared by every language. */
  code: Record<string, string>
  text: Record<Language, TopicText>
}

/** Animation of a topic. Still defined in code (src/content/animations), not in content/. */
export interface TopicAnimation {
  /** Key into the scene registry in components/StepAnimation/scenes. */
  scene: string
  /** Code file shown next to the animation; `line` (1-based) is highlighted per step. */
  code?: string
  steps: { line?: number }[]
  /** Per language: a title and one caption per step; `name` labels it in the switcher when a topic has several. */
  text: Record<Language, { name?: string; title: string; steps: string[] }>
}
