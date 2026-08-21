import { useState } from 'react'
import { useAppState } from '../state/appStateContext.js'
import { generatePostMortemSummary } from '../lib/generate.js'
import { hasApiKey } from '../services/llm.js'
import Markdown from './Markdown.jsx'
import ApiKeyGate from './ApiKeyGate.jsx'

const FIELDS = [
  {
    name: 'worked',
    label: 'What worked?',
    hint: 'Which channel, message or conversation produced real signal? Name the evidence.',
  },
  {
    name: 'failed',
    label: 'What failed?',
    hint: 'Where did people go quiet, say no, or where did you avoid the work?',
  },
  {
    name: 'next',
    label: 'What should the next 14 days focus on?',
    hint: 'One focus. What you will do differently, and what you will drop.',
  },
]

export default function PostMortem() {
  const { profile, postMortem, setPostMortem, stats, score } = useAppState()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [keyReady, setKeyReady] = useState(hasApiKey())

  const filled = FIELDS.every((field) => (postMortem[field.name] || '').trim().length > 20)

  const generate = async () => {
    setError('')
    setBusy(true)
    try {
      const summary = await generatePostMortemSummary(profile, postMortem, { ...stats, score })
      setPostMortem({ ...postMortem, summary })
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="postmortem">
      <h2 className="section-title">Day 14 post-mortem</h2>
      <p className="muted">
        {stats.completedDays}/14 days completed · {stats.outreach} outreach · {stats.conversations} conversations ·
        readiness {score}/100
      </p>

      {!keyReady && <ApiKeyGate onSaved={() => setKeyReady(true)} />}

      <div className="card">
        {FIELDS.map((field) => (
          <label key={field.name}>
            {field.label}
            <small className="hint">{field.hint}</small>
            <textarea
              rows={4}
              value={postMortem[field.name] || ''}
              onChange={(e) => setPostMortem({ ...postMortem, [field.name]: e.target.value })}
            />
          </label>
        ))}
        <button type="button" className="btn primary big" onClick={generate} disabled={!filled || busy || !keyReady}>
          {busy ? 'Writing your one-pager…' : 'Generate one-page summary'}
        </button>
        {!filled && <p className="muted">Answer all three (20+ characters each) to unlock the summary.</p>}
        {error && <p className="error">{error}</p>}
      </div>

      {postMortem.summary && (
        <section className="card summary">
          <div className="section-head">
            <h3>Your one-pager</h3>
            <button
              type="button"
              className="btn ghost"
              onClick={() => navigator.clipboard?.writeText(postMortem.summary)}
            >
              Copy
            </button>
          </div>
          <Markdown text={postMortem.summary} />
        </section>
      )}
    </div>
  )
}
