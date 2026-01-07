'use client'

import { useEffect, useState } from 'react'
import { CodeRedDecision } from '@/types/code-red'

interface CooldownTimerProps {
  decision: CodeRedDecision
  onComplete: () => void
}

export function CooldownTimer({ decision, onComplete }: CooldownTimerProps) {
  const [secondsRemaining, setSecondsRemaining] = useState(decision.cooldownDurationSeconds)
  const [currentBreathingStep, setCurrentBreathingStep] = useState(0)
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0)

  useEffect(() => {
    if (secondsRemaining <= 0) {
      onComplete()
      return
    }

    const interval = setInterval(() => {
      setSecondsRemaining((prev) => prev - 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [secondsRemaining, onComplete])

  useEffect(() => {
    // Cycle through breathing guidance every 12 seconds
    const breathingInterval = setInterval(() => {
      setCurrentBreathingStep((prev) => (prev + 1) % decision.breathingGuidance.length)
    }, 12000)

    return () => clearInterval(breathingInterval)
  }, [decision.breathingGuidance.length])

  useEffect(() => {
    // Cycle through self-talk prompts every 20 seconds
    const promptInterval = setInterval(() => {
      setCurrentPromptIndex((prev) => (prev + 1) % decision.selfTalkPrompts.length)
    }, 20000)

    return () => clearInterval(promptInterval)
  }, [decision.selfTalkPrompts.length])

  const minutes = Math.floor(secondsRemaining / 60)
  const seconds = secondsRemaining % 60

  return (
    <div className="p-6 space-y-8">
      <div className="text-center">
        <div className="text-4xl font-medium mb-2">
          {minutes}:{seconds.toString().padStart(2, '0')}
        </div>
        <p className="text-sm text-gray-600">Time remaining</p>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-sm font-medium mb-3">Breathing</h3>
          <p className="text-lg">{decision.breathingGuidance[currentBreathingStep]}</p>
        </div>

        <div>
          <h3 className="text-sm font-medium mb-3">Reminder</h3>
          <p className="text-lg">{decision.selfTalkPrompts[currentPromptIndex]}</p>
        </div>
      </div>
    </div>
  )
}

