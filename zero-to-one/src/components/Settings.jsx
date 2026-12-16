import { useState } from 'react'
import { PROVIDER_NAME, getApiKey, setApiKey } from '../services/llm.js'
import { useAppState } from '../state/appStateContext.js'

export default function Settings() {
  const { profile, reset } = useAppState()
  const [key, setKey] = useState(getApiKey())
  const [status, setStatus] = useState('')

  const saveKey = (event) => {
    event.preventDefault()
    setApiKey(key)
    setStatus(key ? 'Key saved to localStorage.' : 'Key cleared.')
  }

  const hardReset = () => {
    if (window.confirm('Delete your idea, playbook, templates and logs? This cannot be undone.')) reset()
  }

  return (
    <div className="settings">
      <h2 className="section-title">Settings</h2>

      <form className="card" onSubmit={saveKey}>
        <h3>LLM provider</h3>
        <p className="muted">
          Provider: <strong>{PROVIDER_NAME}</strong>. The key falls back to the <code>VITE_LLM_API_KEY</code>{' '}
          environment variable when nothing is stored here.
        </p>
        <label>
          API key
          <input type="password" value={key} onChange={(e) => setKey(e.target.value)} autoComplete="off" />
        </label>
        <div className="row tight">
          <button type="submit" className="btn primary">
            Save key
          </button>
          <button
            type="button"
            className="btn ghost"
            onClick={() => {
              setKey('')
              setApiKey('')
              setStatus('Key cleared.')
            }}
          >
            Clear key
          </button>
        </div>
        {status && <p className="muted">{status}</p>}
      </form>

      {profile && (
        <section className="card">
          <h3>Your idea profile</h3>
          <p>
            <strong>Idea:</strong> {profile.idea}
          </p>
          <p>
            <strong>Customer:</strong> {profile.customer}
          </p>
          <p>
            <strong>Price:</strong> {profile.price}
          </p>
          {(profile.answers || []).map((entry) => (
            <p key={entry.question}>
              <strong>{entry.question}</strong>
              <br />
              {entry.answer}
            </p>
          ))}
        </section>
      )}

      <section className="card danger">
        <h3>Start over</h3>
        <p className="muted">Clears everything stored in this browser: idea, templates, logs, counters.</p>
        <button type="button" className="btn danger" onClick={hardReset}>
          Reset all data
        </button>
      </section>
    </div>
  )
}
