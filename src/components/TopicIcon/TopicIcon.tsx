import './TopicIcon.css'

const ICONS: Record<string, string> = { root: '✳', java: '♨', spring: '✿', jvm: '▣' }

export function TopicIcon({ id, className = '' }: { id: string; className?: string }) {
  return <span className={`topic-icon icon-${id} ${className}`.trim()} aria-hidden="true">{ICONS[id] ?? '◇'}</span>
}
