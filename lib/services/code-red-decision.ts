export type OverwhelmType = 'mental' | 'physical' | 'both'

export type SeverityLevel = 'mild' | 'moderate' | 'severe'

export interface CodeRedAssessment {
  isCrowded: boolean
  overwhelmType: OverwhelmType
  canRemainInPlace: boolean
}

export interface CodeRedDecision {
  severityLevel: SeverityLevel
  recommendedAction: string
  cooldownDurationSeconds: number
  breathingGuidance: string[]
  selfTalkPrompts: string[]
}

export function makeCodeRedDecision(assessment: CodeRedAssessment): CodeRedDecision {
  const { isCrowded, overwhelmType, canRemainInPlace } = assessment

  // Deterministic decision flow based on assessment answers
  // Decision tree: severity increases with crowded + overwhelm + cannot remain

  let severityLevel: SeverityLevel = 'mild'
  let recommendedAction = ''
  let cooldownDurationSeconds = 120 // Default 2 minutes

  // Decision logic: assess severity based on combination of factors
  if (!canRemainInPlace) {
    // Cannot remain in place = severe, needs exit
    severityLevel = 'severe'
    recommendedAction = 'Leave this space safely when you can. Find a quiet place alone.'
    cooldownDurationSeconds = 300 // 5 minutes for severe
  } else if (isCrowded && overwhelmType === 'both') {
    // Crowded + both mental and physical overwhelm = severe
    severityLevel = 'severe'
    recommendedAction = 'Find a quieter corner or step outside briefly. Return when ready.'
    cooldownDurationSeconds = 300 // 5 minutes
  } else if (isCrowded || overwhelmType === 'both') {
    // Crowded OR both types of overwhelm = moderate
    severityLevel = 'moderate'
    recommendedAction = 'Sit down if possible. Take your time. No need to rush.'
    cooldownDurationSeconds = 180 // 3 minutes
  } else {
    // Single factor overwhelm = mild
    severityLevel = 'mild'
    recommendedAction = 'Continue where you are. Take slow breaths. This will pass.'
    cooldownDurationSeconds = 120 // 2 minutes
  }

  // Generate breathing guidance based on severity
  const breathingGuidance = generateBreathingGuidance(severityLevel)

  // Generate self-talk prompts based on severity
  const selfTalkPrompts = generateSelfTalkPrompts(severityLevel, overwhelmType)

  return {
    severityLevel,
    recommendedAction,
    cooldownDurationSeconds,
    breathingGuidance,
    selfTalkPrompts,
  }
}

function generateBreathingGuidance(severity: SeverityLevel): string[] {
  switch (severity) {
    case 'mild':
      return [
        'Breathe in slowly for 4 counts',
        'Hold for 2 counts',
        'Breathe out slowly for 6 counts',
        'Repeat',
      ]
    case 'moderate':
      return [
        'Breathe in slowly for 5 counts',
        'Hold for 3 counts',
        'Breathe out slowly for 7 counts',
        'Focus on the out-breath',
        'Repeat',
      ]
    case 'severe':
      return [
        'Breathe in slowly for 4 counts',
        'Hold for 4 counts',
        'Breathe out slowly for 8 counts',
        'Focus only on breathing',
        'Let thoughts pass',
        'Repeat',
      ]
  }
}

function generateSelfTalkPrompts(severity: SeverityLevel, overwhelmType: OverwhelmType): string[] {
  const basePrompts: string[] = []

  switch (severity) {
    case 'mild':
      basePrompts.push(
        'This feeling is temporary',
        'You have handled this before',
        'You can take your time',
      )
      break
    case 'moderate':
      basePrompts.push(
        'It is okay to feel overwhelmed',
        'You are safe right now',
        'This will pass',
        'You can rest when needed',
      )
      break
    case 'severe':
      basePrompts.push(
        'You are safe',
        'It is okay to leave',
        'Your needs matter',
        'Rest is important',
        'You can return later',
      )
      break
  }

  if (overwhelmType === 'physical' || overwhelmType === 'both') {
    basePrompts.push('Your body needs rest. That is normal.')
  }

  if (overwhelmType === 'mental' || overwhelmType === 'both') {
    basePrompts.push('Your mind needs space. That is okay.')
  }

  return basePrompts
}

