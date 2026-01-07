'use client'

import { OnboardingFlow } from '@/components/onboarding/onboarding-flow'
import type { BaselineData } from '@/types/onboarding'

export default function OnboardingPage() {
  const handleComplete = async (data: BaselineData) => {
    try {
      const response = await fetch('/api/onboarding/baseline', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        window.location.href = '/'
      }
    } catch (error) {
      console.error('Failed to save baseline:', error)
    }
  }

  return <OnboardingFlow onComplete={handleComplete} />
}

