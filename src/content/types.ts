import type { Language } from '../i18n'

/** Language-neutral part of a topic: code snippets and the animation script. */
export interface TopicDefinition {
  /** Snippet id → Java source. Code is shared by every language. */
  code: Record<string, string>
  animation?: {
    /** Key into the scene registry in components/StepAnimation/scenes. */
    scene: string
    /** Snippet shown next to the animation; `line` (1-based) is highlighted per step. */
    codeId?: string
    steps: { line?: number }[]
  }
}

/** Translatable part of a topic. Inline `code` in backticks is rendered as code. */
export interface TopicText {
  reminder: string
  explanation?: {
    intro: string
    details: string[]
    rules: string[]
    takeaways: string[]
    note?: string
  }
  examples?: { codeId: string; title: string; description: string }[]
  pitfalls?: { title: string; why: string; fix: string; codeId?: string }[]
  useCases?: { title: string; scenario: string; why: string; codeId?: string }[]
  /** One caption per step in `TopicDefinition.animation.steps`. */
  animation?: { title: string; steps: string[] }
}

export interface TopicModule {
  definition: TopicDefinition
  text: Record<Language, TopicText>
}
