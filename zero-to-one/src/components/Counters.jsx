import { useAppState } from '../state/appStateContext.js'
import { CONVERSATION_TARGET, OUTREACH_TARGET } from '../lib/score.js'

const FIELDS = [
  { name: 'outreach', label: 'Outreach sent', target: OUTREACH_TARGET, steps: [1, 5] },
  { name: 'conversations', label: 'Conversations held', target: CONVERSATION_TARGET, steps: [1] },
]

export default function Counters() {
  const { counters, bumpCounter } = useAppState()

  return (
    <div className="counters">
      {FIELDS.map((field) => (
        <div key={field.name} className="counter-card">
          <span className="counter-label">{field.label}</span>
          <strong className="counter-value">
            {counters[field.name] || 0}
            <small>/{field.target}</small>
          </strong>
          <div className="row tight">
            <button type="button" className="btn ghost" onClick={() => bumpCounter(field.name, -1)}>
              −1
            </button>
            {field.steps.map((step) => (
              <button
                key={step}
                type="button"
                className="btn primary"
                onClick={() => bumpCounter(field.name, step)}
              >
                +{step}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
