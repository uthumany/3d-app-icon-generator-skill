import { Fragment } from 'react'

/** Minimal markdown renderer: headings, bullets, numbered lists, bold, inline code. */
function inline(text, keyPrefix) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean)
  return parts.map((part, i) => {
    const key = `${keyPrefix}-${i}`
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={key}>{part.slice(2, -2)}</strong>
    if (part.startsWith('`') && part.endsWith('`')) return <code key={key}>{part.slice(1, -1)}</code>
    return <Fragment key={key}>{part}</Fragment>
  })
}

export default function Markdown({ text }) {
  if (!text) return null
  const blocks = []
  let list = null

  const flush = () => {
    if (list) {
      blocks.push(
        list.ordered ? (
          <ol key={`l${blocks.length}`}>
            {list.items.map((item, i) => (
              <li key={i}>{inline(item, `li${blocks.length}-${i}`)}</li>
            ))}
          </ol>
        ) : (
          <ul key={`l${blocks.length}`}>
            {list.items.map((item, i) => (
              <li key={i}>{inline(item, `li${blocks.length}-${i}`)}</li>
            ))}
          </ul>
        ),
      )
      list = null
    }
  }

  text.split('\n').forEach((rawLine) => {
    const line = rawLine.trimEnd()
    if (!line.trim()) {
      flush()
      return
    }
    const heading = line.match(/^(#{1,4})\s+(.*)$/)
    const bullet = line.match(/^\s*[-*]\s+(.*)$/)
    const numbered = line.match(/^\s*\d+[.)]\s+(.*)$/)

    if (heading) {
      flush()
      const level = Math.min(heading[1].length + 1, 5)
      const Tag = `h${level}`
      blocks.push(<Tag key={blocks.length}>{inline(heading[2], `h${blocks.length}`)}</Tag>)
    } else if (bullet) {
      if (!list || list.ordered) flush()
      list = list || { ordered: false, items: [] }
      list.items.push(bullet[1])
    } else if (numbered) {
      if (!list || !list.ordered) flush()
      list = list || { ordered: true, items: [] }
      list.items.push(numbered[1])
    } else {
      flush()
      blocks.push(<p key={blocks.length}>{inline(line, `p${blocks.length}`)}</p>)
    }
  })
  flush()

  return <div className="markdown">{blocks}</div>
}
