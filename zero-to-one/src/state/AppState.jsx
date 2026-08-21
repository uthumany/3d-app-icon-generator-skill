import { useCallback, useEffect, useMemo, useState } from 'react'
import { load, save, clearAll } from '../lib/storage.js'
import { readinessScore } from '../lib/score.js'
import { AppStateContext } from './appStateContext.js'

const emptyLog = { complete: false, happened: '', blocker: '' }
const emptyPostMortem = { worked: '', failed: '', next: '', summary: '' }

function usePersistentState(key, initial) {
  const [value, setValue] = useState(() => load(key, initial))
  useEffect(() => {
    save(key, value)
  }, [key, value])
  return [value, setValue]
}

function daysSince(iso) {
  if (!iso) return 0
  const start = new Date(iso)
  start.setHours(0, 0, 0, 0)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return Math.floor((today - start) / 86400000)
}

export function AppStateProvider({ children }) {
  const [profile, setProfile] = usePersistentState('profile', null)
  const [logs, setLogs] = usePersistentState('logs', {})
  const [templates, setTemplates] = usePersistentState('templates', {})
  const [branches, setBranches] = usePersistentState('branches', {})
  const [counters, setCounters] = usePersistentState('counters', { outreach: 0, conversations: 0 })
  const [postMortem, setPostMortem] = usePersistentState('postMortem', emptyPostMortem)

  const getLog = useCallback((day) => logs[day] || emptyLog, [logs])

  const updateLog = useCallback(
    (day, patch) => {
      setLogs((prev) => ({ ...prev, [day]: { ...emptyLog, ...prev[day], ...patch } }))
    },
    [setLogs],
  )

  const setTemplate = useCallback(
    (day, text) => setTemplates((prev) => ({ ...prev, [day]: text })),
    [setTemplates],
  )

  const setBranch = useCallback(
    (key, causes) => setBranches((prev) => ({ ...prev, [key]: causes })),
    [setBranches],
  )

  const bumpCounter = useCallback(
    (name, delta) =>
      setCounters((prev) => ({ ...prev, [name]: Math.max(0, (prev[name] || 0) + delta) })),
    [setCounters],
  )

  const reset = useCallback(() => {
    clearAll()
    setProfile(null)
    setLogs({})
    setTemplates({})
    setBranches({})
    setCounters({ outreach: 0, conversations: 0 })
    setPostMortem(emptyPostMortem)
  }, [setProfile, setLogs, setTemplates, setBranches, setCounters, setPostMortem])

  const completedDays = useMemo(
    () => Object.values(logs).filter((entry) => entry.complete).length,
    [logs],
  )

  const currentDay = useMemo(() => {
    if (!profile?.startedAt) return 1
    return Math.min(14, Math.max(1, daysSince(profile.startedAt) + 1))
  }, [profile])

  const stats = useMemo(
    () => ({
      completedDays,
      outreach: counters.outreach || 0,
      conversations: counters.conversations || 0,
    }),
    [completedDays, counters],
  )

  const score = useMemo(() => readinessScore(stats), [stats])

  const value = useMemo(
    () => ({
      profile,
      setProfile,
      logs,
      getLog,
      updateLog,
      templates,
      setTemplate,
      branches,
      setBranch,
      counters,
      bumpCounter,
      postMortem,
      setPostMortem,
      completedDays,
      currentDay,
      stats,
      score,
      reset,
    }),
    [
      profile,
      setProfile,
      logs,
      getLog,
      updateLog,
      templates,
      setTemplate,
      branches,
      setBranch,
      counters,
      bumpCounter,
      postMortem,
      setPostMortem,
      completedDays,
      currentDay,
      stats,
      score,
      reset,
    ],
  )

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
}
