/**
 * Single LLM integration point for the whole app.
 *
 * Provider: Anthropic (Claude). To swap providers, reimplement `callProvider`
 * below — nothing else in the app talks to an LLM directly.
 *
 * Key resolution order: localStorage setting -> VITE_LLM_API_KEY env var.
 */

const API_URL = 'https://api.anthropic.com/v1/messages'
const KEY_STORAGE = 'z21.apiKey'
const MODEL = import.meta.env.VITE_LLM_MODEL || 'claude-sonnet-4-5'

export const PROVIDER_NAME = 'Anthropic (Claude)'

export function getApiKey() {
  return localStorage.getItem(KEY_STORAGE) || import.meta.env.VITE_LLM_API_KEY || ''
}

export function setApiKey(key) {
  if (key) localStorage.setItem(KEY_STORAGE, key.trim())
  else localStorage.removeItem(KEY_STORAGE)
}

export function hasApiKey() {
  return Boolean(getApiKey())
}

async function callProvider({ system, prompt, maxTokens }) {
  const apiKey = getApiKey()
  if (!apiKey) throw new Error('No LLM API key configured. Add one in Settings.')

  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: maxTokens,
      system,
      messages: [{ role: 'user', content: prompt }],
    }),
  })

  if (!res.ok) {
    const detail = await res.text()
    throw new Error(`LLM request failed (${res.status}): ${detail.slice(0, 300)}`)
  }

  const data = await res.json()
  return (data.content || [])
    .filter((block) => block.type === 'text')
    .map((block) => block.text)
    .join('')
    .trim()
}

export async function complete({ system, prompt, maxTokens = 1200 }) {
  return callProvider({ system, prompt, maxTokens })
}

/** Completion that must return JSON. Tolerates fenced code blocks. */
export async function completeJson({ system, prompt, maxTokens = 1600 }) {
  const raw = await callProvider({
    system: `${system}\n\nRespond with raw JSON only. No prose, no markdown fences.`,
    prompt,
    maxTokens,
  })
  const cleaned = raw
    .replace(/^```(?:json)?/i, '')
    .replace(/```$/, '')
    .trim()
  const start = cleaned.search(/[[{]/)
  const end = Math.max(cleaned.lastIndexOf(']'), cleaned.lastIndexOf('}'))
  const slice = start >= 0 && end > start ? cleaned.slice(start, end + 1) : cleaned
  try {
    return JSON.parse(slice)
  } catch {
    throw new Error('LLM returned malformed JSON. Try again.')
  }
}
