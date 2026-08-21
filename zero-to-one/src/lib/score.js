export const OUTREACH_TARGET = 50
export const CONVERSATION_TARGET = 8

const WEIGHTS = { days: 50, outreach: 30, conversations: 20 }

/** 0-100 composite: day completions, outreach volume, real conversations. */
export function readinessScore({ completedDays, outreach, conversations }) {
  const dayPart = Math.min(completedDays / 14, 1) * WEIGHTS.days
  const outreachPart = Math.min(outreach / OUTREACH_TARGET, 1) * WEIGHTS.outreach
  const convoPart = Math.min(conversations / CONVERSATION_TARGET, 1) * WEIGHTS.conversations
  return Math.round(dayPart + outreachPart + convoPart)
}

export function scoreBreakdown({ completedDays, outreach, conversations }) {
  return [
    {
      label: 'Days completed',
      value: `${completedDays}/14`,
      points: Math.round(Math.min(completedDays / 14, 1) * WEIGHTS.days),
      max: WEIGHTS.days,
    },
    {
      label: 'Outreach sent',
      value: `${outreach}/${OUTREACH_TARGET}`,
      points: Math.round(Math.min(outreach / OUTREACH_TARGET, 1) * WEIGHTS.outreach),
      max: WEIGHTS.outreach,
    },
    {
      label: 'Conversations held',
      value: `${conversations}/${CONVERSATION_TARGET}`,
      points: Math.round(Math.min(conversations / CONVERSATION_TARGET, 1) * WEIGHTS.conversations),
      max: WEIGHTS.conversations,
    },
  ]
}

export function scoreLabel(score) {
  if (score >= 85) return 'Launch ready'
  if (score >= 60) return 'In the market'
  if (score >= 35) return 'Gaining traction'
  if (score >= 15) return 'Getting moving'
  return 'Not started'
}
