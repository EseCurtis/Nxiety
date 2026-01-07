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

