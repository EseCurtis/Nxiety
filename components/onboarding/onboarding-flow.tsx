'use client'

import { useState } from 'react'
import { ScaleQuestion } from './scale-question'
import { BooleanQuestion } from './boolean-question'
import { NumberInput } from './number-input'
import type { BaselineData } from '@/types/onboarding'

interface OnboardingFlowProps {
  onComplete: (data: BaselineData) => void
}

type OnboardingStep =
  | 'crowded-trigger'
  | 'social-trigger'
  | 'performance-trigger'
  | 'avoid-crowds'
  | 'avoid-conversations'
  | 'avoid-places'
  | 'max-duration'
  | 'recovery-time'
  | 'complete'

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState<OnboardingStep>('crowded-trigger')
  const [data, setData] = useState<Partial<BaselineData>>({})

  const handleCrowdedTrigger = (value: number) => {
    setData((prev) => ({ ...prev, crowdedSpacesTrigger: value }))
    setStep('social-trigger')
  }

  const handleSocialTrigger = (value: number) => {
    setData((prev) => ({ ...prev, socialInteractionTrigger: value }))
    setStep('performance-trigger')
  }

  const handlePerformanceTrigger = (value: number) => {
    setData((prev) => ({ ...prev, performanceTrigger: value }))
    setStep('avoid-crowds')
  }

  const handleAvoidCrowdsYes = () => {
    setData((prev) => ({ ...prev, avoidsCrowds: true }))
    setStep('avoid-conversations')
  }

  const handleAvoidCrowdsNo = () => {
    setData((prev) => ({ ...prev, avoidsCrowds: false }))
    setStep('avoid-conversations')
  }

  const handleAvoidConversationsYes = () => {
    setData((prev) => ({ ...prev, avoidsConversations: true }))
    setStep('avoid-places')
  }

  const handleAvoidConversationsNo = () => {
    setData((prev) => ({ ...prev, avoidsConversations: false }))
    setStep('avoid-places')
  }

  const handleAvoidPlacesYes = () => {
    setData((prev) => ({ ...prev, avoidsPublicPlaces: true }))
    setStep('max-duration')
  }

  const handleAvoidPlacesNo = () => {
    setData((prev) => ({ ...prev, avoidsPublicPlaces: false }))
    setStep('max-duration')
  }

  const handleMaxDuration = (value: number) => {
    setData((prev) => ({ ...prev, maxSocialDurationMinutes: value }))
    setStep('recovery-time')
  }

  const handleRecoveryTime = (value: number) => {
    const finalData: BaselineData = {
      crowdedSpacesTrigger: data.crowdedSpacesTrigger ?? 3,
      socialInteractionTrigger: data.socialInteractionTrigger ?? 3,
      performanceTrigger: data.performanceTrigger ?? 3,
      avoidsCrowds: data.avoidsCrowds ?? false,
      avoidsConversations: data.avoidsConversations ?? false,
      avoidsPublicPlaces: data.avoidsPublicPlaces ?? false,
      maxSocialDurationMinutes: data.maxSocialDurationMinutes ?? 60,
      recoveryTimeHours: value,
      codeRedThresholdMild: 3,
      codeRedThresholdSevere: 5,
      initialDifficultyLevel: 1,
    }
    onComplete(finalData)
  }

  return (
    <div className="min-h-screen bg-white">
      {step === 'crowded-trigger' && (
        <ScaleQuestion
          question="How much do crowded spaces affect you?"
          scaleLabels={[
            'Not at all',
            'Slightly',
            'Moderately',
            'Significantly',
            'Very much',
          ]}
          onSelect={handleCrowdedTrigger}
        />
      )}

      {step === 'social-trigger' && (
        <ScaleQuestion
          question="How much do social interactions affect you?"
          scaleLabels={[
            'Not at all',
            'Slightly',
            'Moderately',
            'Significantly',
            'Very much',
          ]}
          onSelect={handleSocialTrigger}
        />
      )}

      {step === 'performance-trigger' && (
        <ScaleQuestion
          question="How much does performing or speaking affect you?"
          scaleLabels={[
            'Not at all',
            'Slightly',
            'Moderately',
            'Significantly',
            'Very much',
          ]}
          onSelect={handlePerformanceTrigger}
        />
      )}

      {step === 'avoid-crowds' && (
        <BooleanQuestion
          question="Do you avoid crowded spaces?"
          onYes={handleAvoidCrowdsYes}
          onNo={handleAvoidCrowdsNo}
        />
      )}

      {step === 'avoid-conversations' && (
        <BooleanQuestion
          question="Do you avoid conversations?"
          onYes={handleAvoidConversationsYes}
          onNo={handleAvoidConversationsNo}
        />
      )}

      {step === 'avoid-places' && (
        <BooleanQuestion
          question="Do you avoid public places?"
          onYes={handleAvoidPlacesYes}
          onNo={handleAvoidPlacesNo}
        />
      )}

      {step === 'max-duration' && (
        <NumberInput
          question="What is your maximum comfortable social duration?"
          unit="minutes"
          min={15}
          max={240}
          onConfirm={handleMaxDuration}
        />
      )}

      {step === 'recovery-time' && (
        <NumberInput
          question="How many hours do you need to recover after social activity?"
          unit="hours"
          min={1}
          max={24}
          onConfirm={handleRecoveryTime}
        />
      )}
    </div>
  )
}

