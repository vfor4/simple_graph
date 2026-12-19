import './TopicIcon.css'

const ICONS: Record<string, string> = { root: '✳', java: '♨', 'spring-core': '✿', 'spring-boot': '✿', 'spring-web': '✿', 'spring-data': '✿', 'spring-security': '✿', jvm: '▣' }

export function TopicIcon({ id, className = '' }: { id: string; className?: string }) {
  return <span className={`topic-icon icon-${id} ${className}`.trim()} aria-hidden="true">{ICONS[id] ?? '◇'}</span>
}
