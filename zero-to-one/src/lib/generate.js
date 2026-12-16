import { complete, completeJson } from '../services/llm.js'

const SYSTEM =
  'You are a ruthless early-stage startup coach helping a solo founder get their first paying customer in 14 days. ' +
  'You are concrete and specific: you never write generic advice, you always use the founder\'s actual idea, customer, and price. ' +
  'You prefer copy-paste-ready artifacts over explanation.'

function profileBlock(profile) {
  return [
    `Idea: ${profile.idea}`,
    `Target customer: ${profile.customer}`,
    `Price point: ${profile.price}`,
    ...(profile.answers || []).map((a, i) => `Clarifier ${i + 1}: ${a.question}\nAnswer: ${a.answer}`),
  ].join('\n')
}

export async function generateClarifyingQuestions({ idea, customer, price }) {
  const data = await completeJson({
    system: SYSTEM,
    prompt:
      `A founder submitted this idea:\nIdea: ${idea}\nTarget customer: ${customer}\nPrice point: ${price}\n\n` +
      'Write exactly 3 clarifying questions that force painful specificity — each should expose a vague assumption ' +
      'about who exactly buys, what exactly breaks today, or why they would pay this price now. ' +
      'Return JSON: {"questions": ["...", "...", "..."]}',
    maxTokens: 600,
  })
  const questions = Array.isArray(data?.questions) ? data.questions.slice(0, 3) : []
  if (questions.length !== 3) throw new Error('LLM did not return 3 questions.')
  return questions
}

export async function generateDayTemplate(profile, day) {
  return complete({
    system: SYSTEM,
    prompt:
      `${profileBlock(profile)}\n\n` +
      `Day ${day.day} of 14. Task: ${day.task}\nSuccess metric: ${day.metric}\n\n` +
      `Produce the "${day.templateName}" for THIS founder: ${day.templateBrief}\n\n` +
      'Rules: use their actual idea, customer and price throughout; no placeholders like [product] except where the ' +
      'founder must insert a prospect-specific detail; markdown headings and lists only; under 500 words.',
    maxTokens: 1600,
  })
}

export async function generateDecisionBranch(profile, stickingPoint) {
  const data = await completeJson({
    system: SYSTEM,
    prompt:
      `${profileBlock(profile)}\n\n` +
      `The founder is stuck: "${stickingPoint}".\n` +
      'Give the 3 most likely causes, ordered by probability for this specific business. For each: a short label, ' +
      'a one-sentence diagnosis of how to tell if this is the cause, a concrete fix they can do today, and how they ' +
      'will know it worked.\n' +
      'Return JSON: {"causes":[{"label":"...","diagnose":"...","fix":"...","signal":"..."}]}',
    maxTokens: 1200,
  })
  const causes = Array.isArray(data?.causes) ? data.causes.slice(0, 3) : []
  if (!causes.length) throw new Error('LLM returned no causes.')
  return causes
}

export async function generatePostMortemSummary(profile, postMortem, stats) {
  return complete({
    system: SYSTEM,
    prompt:
      `${profileBlock(profile)}\n\n` +
      `Results: ${stats.completed}/14 days completed, ${stats.outreach} outreach messages sent, ` +
      `${stats.conversations} customer conversations held, readiness score ${stats.score}/100.\n\n` +
      `What worked: ${postMortem.worked}\nWhat failed: ${postMortem.failed}\n` +
      `Founder's proposed next 14 days: ${postMortem.next}\n\n` +
      'Write a one-page summary the founder can reread in 90 seconds: verdict (persevere / pivot / stop) with the ' +
      'evidence behind it, the single biggest constraint, three specific commitments for the next 14 days, and one ' +
      'thing to stop doing. Markdown, under 450 words.',
    maxTokens: 1400,
  })
}
