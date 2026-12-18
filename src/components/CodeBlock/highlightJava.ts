export type TokenKind = 'comment' | 'string' | 'annotation' | 'number' | 'keyword' | 'type' | 'method' | 'plain'
export interface Token { text: string; kind: TokenKind }

const KEYWORDS = [
  'abstract', 'assert', 'boolean', 'break', 'byte', 'case', 'catch', 'char', 'class', 'continue', 'default', 'do',
  'double', 'else', 'enum', 'extends', 'false', 'final', 'finally', 'float', 'for', 'if', 'implements', 'import',
  'instanceof', 'int', 'interface', 'long', 'new', 'null', 'package', 'permits', 'private', 'protected', 'public',
  'record', 'return', 'sealed', 'short', 'static', 'super', 'switch', 'synchronized', 'this', 'throw', 'throws',
  'transient', 'true', 'try', 'var', 'void', 'volatile', 'while', 'yield',
].join('|')

// Capture groups, in order, map to KINDS.
const PATTERN = new RegExp(
  String.raw`(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])+')|(@\w+)|\b(\d[\d_]*(?:\.\d+)?[lLfFdD]?)\b|\b(${KEYWORDS})\b|\b([A-Z]\w*)\b|\b([a-z_]\w*)(?=\s*\()`,
  'g',
)
const KINDS: TokenKind[] = ['comment', 'string', 'annotation', 'number', 'keyword', 'type', 'method']

/** Minimal Java tokenizer. Returns tokens grouped by line, so callers can number and highlight lines. */
export function highlightJava(code: string): Token[][] {
  const lines: Token[][] = [[]]
  const push = (text: string, kind: TokenKind) =>
    text.split('\n').forEach((part, index) => {
      if (index > 0) lines.push([])
      if (part) lines[lines.length - 1].push({ text: part, kind })
    })

  let last = 0
  for (const match of code.matchAll(PATTERN)) {
    const index = match.index ?? 0
    if (index > last) push(code.slice(last, index), 'plain')
    const group = match.findIndex((value, i) => i > 0 && value !== undefined)
    push(match[0], KINDS[group - 1])
    last = index + match[0].length
  }
  if (last < code.length) push(code.slice(last), 'plain')
  return lines
}
