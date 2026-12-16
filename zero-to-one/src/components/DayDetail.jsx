import { useCallback, useEffect, useState } from 'react'
import { useAppState } from '../state/appStateContext.js'
import { generateDayTemplate } from '../lib/generate.js'
import { hasApiKey } from '../services/llm.js'
import Markdown from './Markdown.jsx'
import ApiKeyGate from './ApiKeyGate.jsx'

const MAX_CHARS = 150

export default function DayDetail({ day, onClose }) {
  const { profile, templates, setTemplate, getLog, updateLog } = useAppState()
  const template = templates[day.day]
  const log = getLog(day.day)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [keyReady, setKeyReady] = useState(hasApiKey())

  const build = useCallback(
    async (force) => {
      if (busy) return
      if (!force && templates[day.day]) return
      setError('')
      setBusy(true)
      try {
        setTemplate(day.day, await generateDayTemplate(profile, day))
      } catch (err) {
        setError(err.message)
      } finally {
        setBusy(false)
      }
    },
    [busy, day, profile, setTemplate, templates],
  )

  // Lazy generation: the template is built the first time this day is opened.
  useEffect(() => {
    if (keyReady && !templates[day.day]) build(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [day.day, keyReady])

  const copy = () => navigator.clipboard?.writeText(template || '')

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={`Day ${day.day}`}>
        <div className="modal-head">
          <div>
            <span className="day-num">Day {day.day}</span>
            <h2>{day.title}</h2>
          </div>
          <button type="button" className="btn ghost" onClick={onClose}>
            Close
          </button>
        </div>

        <p className="task">{day.task}</p>
        <p className="metric big">Success metric: {day.metric}</p>

        {!keyReady && <ApiKeyGate onSaved={() => setKeyReady(true)} />}

        <section className="template">
          <div className="section-head">
            <h3>{day.templateName}</h3>
            <div className="row tight">
              <button type="button" className="btn ghost" onClick={copy} disabled={!template}>
                Copy
              </button>
              <button type="button" className="btn ghost" onClick={() => build(true)} disabled={busy || !keyReady}>
                {template ? 'Regenerate' : 'Generate'}
              </button>
            </div>
          </div>
          {busy && <p className="muted">Writing your template…</p>}
          {error && <p className="error">{error}</p>}
          {template ? <Markdown text={template} /> : !busy && <p className="muted">No template yet.</p>}
        </section>

        <section className="log">
          <h3>Execution log</h3>
          <label className="toggle">
            <input
              type="checkbox"
              checked={log.complete}
              onChange={(e) => updateLog(day.day, { complete: e.target.checked })}
            />
            <span>Mark day {day.day} complete</span>
          </label>

          <label>
            What happened?
            <textarea
              rows={2}
              maxLength={MAX_CHARS}
              value={log.happened}
              onChange={(e) => updateLog(day.day, { happened: e.target.value })}
              placeholder="Sent 25 emails, 2 replies."
            />
            <small className="counter">
              {log.happened.length}/{MAX_CHARS}
            </small>
          </label>

          <label>
            What&apos;s the specific blocker if incomplete?
            <textarea
              rows={2}
              maxLength={MAX_CHARS}
              value={log.blocker}
              onChange={(e) => updateLog(day.day, { blocker: e.target.value })}
              placeholder="Could not find emails for 12 prospects."
            />
            <small className="counter">
              {log.blocker.length}/{MAX_CHARS}
            </small>
          </label>
        </section>
      </div>
    </div>
  )
}
