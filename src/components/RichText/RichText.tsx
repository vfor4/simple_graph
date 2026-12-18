import { useTranslation } from 'react-i18next'
import './RichText.css'

/** [verify: note] flags a statement the content admin still needs to check. */
const VERIFY_MARK = /\[verify:\s*([^\]]*)\]/

/** Renders text where `backticked` parts are inline code and [verify: note] marks show a badge. */
export function RichText({ text }: { text: string }) {
  const { t } = useTranslation()
  return text.split('`').map((part, index) => {
    if (index % 2) return <code key={index} className="inline-code">{part}</code>
    const pieces = part.split(VERIFY_MARK)
    if (pieces.length === 1) return part
    // split() with one capture group alternates: text, note, text, note, ...
    return pieces.map((piece, i) =>
      i % 2 ? (
        <mark key={`${index}-${i}`} className="verify-mark">
          <span className="verify-mark-label">{t('content.verify')}</span>
          {piece.trim()}
        </mark>
      ) : (
        piece
      ),
    )
  })
}
