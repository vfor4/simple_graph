import './RichText.css'

/** Renders text where `backticked` parts are inline code. */
export function RichText({ text }: { text: string }) {
  return text.split('`').map((part, index) => (index % 2 ? <code key={index} className="inline-code">{part}</code> : part))
}
