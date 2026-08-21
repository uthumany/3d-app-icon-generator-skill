import { useState } from 'react'
import { STICKING_POINTS } from '../lib/playbook.js'
import { useAppState } from '../state/appStateContext.js'
import { generateDecisionBranch } from '../lib/generate.js'
import { hasApiKey } from '../services/llm.js'
import ApiKeyGate from './ApiKeyGate.jsx'

function Cause({ cause, index }) {
  const [open, setOpen] = useState(index === 0)
  return (
    <div className={open ? 'cause open' : 'cause'}>
      <button type="button" className="cause-head" onClick={() => setOpen(!open)}>
        <span className="cause-rank">Reason {index + 1}</span>
        <span className="cause-label">{cause.label}</span>
        <span className="chevron">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div className="cause-body">
          <p>
            <strong>Is this you?</strong> {cause.diagnose}
          </p>
          <p>
            <strong>Fix today.</strong> {cause.fix}
          </p>
          <p className="signal">
            <strong>You&apos;ll know it worked when:</strong> {cause.signal}
          </p>
        </div>
      )}
    </div>
  )
}

export default function DecisionTree() {
  const { profile, branches, setBranch } = useAppState()
  const [active, setActive] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [keyReady, setKeyReady] = useState(hasApiKey())

  const open = async (point, force = false) => {
    setActive(point)
    setError('')
    if ((branches[point] && !force) || !keyReady) return
    setBusy(true)
    try {
      setBranch(point, await generateDecisionBranch(profile, point))
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const causes = active ? branches[active] : null

  return (
    <div className="tree">
      <h2 className="section-title">Where are you stuck?</h2>
      <p className="muted">Pick the sticking point. You get the three likeliest causes and the fix for each.</p>

      {!keyReady && <ApiKeyGate onSaved={() => setKeyReady(true)} />}

      <div className="tree-grid">
        {STICKING_POINTS.map((point) => (
          <button
            key={point}
            type="button"
            className={active === point ? 'branch active' : 'branch'}
            onClick={() => open(point)}
          >
            {point}
            <span className="arrow">→</span>
          </button>
        ))}
      </div>

      {active && (
        <section className="card branch-detail">
          <h3>{active}</h3>
          {busy && <p className="muted">Diagnosing…</p>}
          {error && <p className="error">{error}</p>}
          {causes?.map((cause, i) => (
            <Cause key={cause.label} cause={cause} index={i} />
          ))}
          {causes && (
            <button type="button" className="btn ghost" onClick={() => open(active, true)} disabled={busy}>
              Regenerate
            </button>
          )}
        </section>
      )}
    </div>
  )
}
