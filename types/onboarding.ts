export interface BaselineData {
  // Trigger assessment (1-5 scale)
  crowdedSpacesTrigger: number
  socialInteractionTrigger: number
  performanceTrigger: number

  // Avoidance patterns
  avoidsCrowds: boolean
  avoidsConversations: boolean
  avoidsPublicPlaces: boolean

  // Energy limits
  maxSocialDurationMinutes: number
  recoveryTimeHours: number

  // Code Red thresholds
  codeRedThresholdMild: number
  codeRedThresholdSevere: number

  // Initial exposure difficulty
  initialDifficultyLevel: number
}

