import { useState } from 'react'
import { PROVIDER_NAME, getApiKey, hasApiKey, setApiKey } from '../services/llm.js'

/** Inline key entry shown wherever the app needs the LLM but no key is configured. */
export default function ApiKeyGate({ onSaved }) {
  const [key, setKey] = useState('')
  const [saved, setSaved] = useState(hasApiKey())

  if (saved) return null

  const submit = (event) => {
    event.preventDefault()
    if (!key.trim()) return
    setApiKey(key)
    setSaved(true)
    onSaved?.(getApiKey())
  }

  return (
    <form className="card key-gate" onSubmit={submit}>
      <h3>Connect your LLM key</h3>
      <p>
        This app generates everything with {PROVIDER_NAME}. Set <code>VITE_LLM_API_KEY</code> in a{' '}
        <code>.env</code> file, or paste a key here — it is stored only in this browser&apos;s localStorage.
      </p>
      <div className="row">
        <input
          type="password"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="sk-ant-..."
          autoComplete="off"
        />
        <button type="submit" className="btn primary">
          Save key
        </button>
      </div>
    </form>
  )
}
