import { useState } from 'react'
import { useAppState } from '../state/appStateContext.js'
import { generateClarifyingQuestions } from '../lib/generate.js'
import ApiKeyGate from './ApiKeyGate.jsx'
import { hasApiKey } from '../services/llm.js'

export default function IdeaIntake() {
  const { setProfile } = useAppState()
  const [form, setForm] = useState({ idea: '', customer: '', price: '' })
  const [questions, setQuestions] = useState(null)
  const [answers, setAnswers] = useState(['', '', ''])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [keyReady, setKeyReady] = useState(hasApiKey())

  const update = (field) => (event) => setForm({ ...form, [field]: event.target.value })

  const askQuestions = async (event) => {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      setQuestions(await generateClarifyingQuestions(form))
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const startPlaybook = (event) => {
    event.preventDefault()
    setProfile({
      ...form,
      answers: questions.map((question, i) => ({ question, answer: answers[i] })),
      startedAt: new Date().toISOString(),
    })
  }

  const canStart = answers.every((a) => a.trim().length > 10)

  return (
    <div className="intake">
      <div className="hero">
        <span className="kicker">14 days. One paying customer.</span>
        <h1>
          Stop polishing. <em>Start selling.</em>
        </h1>
        <p>
          Describe your idea. We&apos;ll pressure-test it, then build a day-by-day playbook with the exact scripts,
          copy and emails for your customer — not generic startup advice.
        </p>
      </div>

      {!keyReady && <ApiKeyGate onSaved={() => setKeyReady(true)} />}

      <form className="card" onSubmit={questions ? startPlaybook : askQuestions}>
        <label>
          What&apos;s the idea?
          <textarea
            required
            rows={3}
            value={form.idea}
            onChange={update('idea')}
            placeholder="A bookkeeping service for independent barbershops that files their quarterly taxes."
            disabled={Boolean(questions)}
          />
        </label>
        <div className="row">
          <label>
            Who exactly buys it?
            <input
              required
              value={form.customer}
              onChange={update('customer')}
              placeholder="Owner-operators of 1–3 chair barbershops in the US"
              disabled={Boolean(questions)}
            />
          </label>
          <label>
            Price point
            <input
              required
              value={form.price}
              onChange={update('price')}
              placeholder="$149/month"
              disabled={Boolean(questions)}
            />
          </label>
        </div>

        {!questions && (
          <button type="submit" className="btn primary big" disabled={busy || !keyReady}>
            {busy ? 'Pressure-testing…' : 'Pressure-test my idea'}
          </button>
        )}

        {questions && (
          <div className="questions">
            <h3>Answer these before you get your playbook</h3>
            <p className="muted">Vague answers produce a vague playbook. Be specific — 10+ characters each.</p>
            {questions.map((question, i) => (
              <label key={question}>
                {i + 1}. {question}
                <textarea
                  rows={2}
                  required
                  value={answers[i]}
                  onChange={(e) => setAnswers(answers.map((a, j) => (j === i ? e.target.value : a)))}
                />
              </label>
            ))}
            <div className="row">
              <button
                type="button"
                className="btn ghost"
                onClick={() => {
                  setQuestions(null)
                  setAnswers(['', '', ''])
                }}
              >
                Edit idea
              </button>
              <button type="submit" className="btn primary big" disabled={!canStart}>
                Build my 14-day playbook
              </button>
            </div>
          </div>
        )}

        {error && <p className="error">{error}</p>}
      </form>
    </div>
  )
}
