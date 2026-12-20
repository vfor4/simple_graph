import { motion } from 'motion/react'
import { useEffect, useMemo, useRef, useState, type Ref } from 'react'
import { useTranslation } from 'react-i18next'
import { RichText } from '../RichText/RichText'
import { highlightJava } from './highlightJava'
import './CodeBlock.css'

const LINE_HEIGHT = 22
const PADDING_TOP = 12

interface Props {
  code: string
  title?: string
  description?: string
  /** 1-based line to highlight, e.g. the line matching the current animation step. */
  highlightLine?: number
  ref?: Ref<HTMLElement>
  className?: string
}

export function CodeBlock({ code, title, description, highlightLine, ref, className }: Props) {
  const { t } = useTranslation()
  const lines = useMemo(() => highlightJava(code), [code])
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <figure ref={ref} className={`code-block${className ? ` ${className}` : ''}`}>
      <figcaption className="code-header">
        <span className="code-heading">
          {title && <span className="code-title">{title}</span>}
          {description && <span className="code-description"><RichText text={description} /></span>}
        </span>
        <span className="code-actions">
          <span className="code-language">Java</span>
          <button
            type="button"
            className={`code-copy${copied ? ' is-copied' : ''}`}
            onClick={copy}
            aria-label={t('code.copyLabel', { title: title ?? t('code.related') })}
          >
            {copied ? t('code.copied') : t('code.copy')}
          </button>
        </span>
      </figcaption>
      <div className="code-body">
        {highlightLine !== undefined && (
          <motion.div
            className="code-highlight"
            aria-hidden="true"
            initial={false}
            animate={{ y: PADDING_TOP + (highlightLine - 1) * LINE_HEIGHT }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          />
        )}
        <pre>
          <code>
            {lines.map((tokens, index) => (
              <span key={index} className={`code-line${index + 1 === highlightLine ? ' is-active' : ''}`}>
                <span className="code-gutter">{index + 1}</span>
                {tokens.map((token, i) => <span key={i} className={`tok-${token.kind}`}>{token.text}</span>)}
                {'\n'}
              </span>
            ))}
          </code>
        </pre>
      </div>
    </figure>
  )
}
