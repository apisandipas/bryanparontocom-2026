import { createHighlighter } from 'shiki'

let highlighterPromise: ReturnType<typeof createHighlighter> | null = null

function getHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ['everforest-light', 'everforest-dark'],
      langs: ['typescript', 'javascript', 'tsx', 'jsx', 'bash', 'json', 'css', 'html', 'markdown', 'lisp', 'common-lisp', 'elisp'],
    })
  }
  return highlighterPromise
}

export async function renderMarkdown(content: string): Promise<string> {
  const highlighter = await getHighlighter()

  // Simple markdown-to-HTML conversion with syntax highlighting
  let html = content

  // Code blocks with language
  html = html.replace(/```(\w+)\n([\s\S]*?)```/g, (_match, lang, code) => {
    try {
      return highlighter.codeToHtml(code.trim(), {
        lang,
        themes: { light: 'everforest-light', dark: 'everforest-dark' },
      })
    } catch {
      return `<pre><code>${escapeHtml(code.trim())}</code></pre>`
    }
  })

  // Code blocks without language
  html = html.replace(/```\n([\s\S]*?)```/g, (_match, code) => {
    return `<pre><code>${escapeHtml(code.trim())}</code></pre>`
  })

  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>')

  // Headers
  html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>')
  html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>')
  html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>')

  // Bold and italic
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>')

  // Links
  html = html.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>',
  )

  // Unordered lists
  html = html.replace(/^- (.+)$/gm, '<li>$1</li>')
  html = html.replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>')

  // Blockquotes
  html = html.replace(/^> (.+)$/gm, '<blockquote><p>$1</p></blockquote>')

  // Horizontal rules
  html = html.replace(/^---$/gm, '<hr />')

  // Paragraphs (lines that aren't already wrapped in tags)
  html = html
    .split('\n\n')
    .map((block) => {
      const trimmed = block.trim()
      if (!trimmed) return ''
      if (trimmed.startsWith('<')) return trimmed
      return `<p>${trimmed.replace(/\n/g, '<br />')}</p>`
    })
    .join('\n')

  return html
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}
