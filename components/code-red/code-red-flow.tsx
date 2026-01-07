'use client'

import { useState } from 'react'
import { BinaryChoice } from './binary-choice'
import { OverwhelmChoice } from './overwhelm-choice'
import { CooldownTimer } from './cooldown-timer'
import { makeCodeRedDecision } from '@/lib/services/code-red-decision'
import type { CodeRedAssessment, CodeRedDecision, OverwhelmType } from '@/types/code-red'

interface CodeRedFlowProps {
  onComplete: (decision: CodeRedDecision) => void
  onClose: () => void
}

type FlowStep = 'crowded' | 'overwhelm' | 'remain' | 'cooldown' | 'complete'

export function CodeRedFlow({ onComplete, onClose }: CodeRedFlowProps) {
  const [step, setStep] = useState<FlowStep>('crowded')
  const [assessment, setAssessment] = useState<Partial<CodeRedAssessment>>({})
  const [decision, setDecision] = useState<CodeRedDecision | null>(null)

  const handleCrowdedYes = () => {
    setAssessment((prev) => ({ ...prev, isCrowded: true }))
    setStep('overwhelm')
  }

  const handleCrowdedNo = () => {
    setAssessment((prev) => ({ ...prev, isCrowded: false }))
    setStep('overwhelm')
  }

  const handleOverwhelmSelect = (type: OverwhelmType) => {
    setAssessment((prev) => ({ ...prev, overwhelmType: type }))
    setStep('remain')
  }

  const handleRemainYes = () => {
    const finalAssessment: CodeRedAssessment = {
      isCrowded: assessment.isCrowded ?? false,
      overwhelmType: assessment.overwhelmType ?? 'mental',
      canRemainInPlace: true,
    }
    const codeRedDecision = makeCodeRedDecision(finalAssessment)
    setDecision(codeRedDecision)
    setStep('cooldown')
  }

  const handleRemainNo = () => {
    const finalAssessment: CodeRedAssessment = {
      isCrowded: assessment.isCrowded ?? false,
      overwhelmType: assessment.overwhelmType ?? 'mental',
      canRemainInPlace: false,
    }
    const codeRedDecision = makeCodeRedDecision(finalAssessment)
    setDecision(codeRedDecision)
    setStep('cooldown')
  }

  const handleCooldownComplete = () => {
    if (decision) {
      onComplete(decision)
      setStep('complete')
    }
  }

  const handleClose = () => {
    onClose()
  }

  if (step === 'complete') {
    return (
      <div className="p-6 space-y-8">
        <h2 className="text-xl font-medium text-center">{decision?.recommendedAction}</h2>
        <button
          onClick={handleClose}
          className="w-full py-4 bg-black text-white text-lg font-medium"
        >
          Close
        </button>
      </div>
    )
  }

  if (step === 'cooldown' && decision) {
    return <CooldownTimer decision={decision} onComplete={handleCooldownComplete} />
  }

  return (
    <div className="min-h-screen bg-white">
      {step === 'crowded' && (
        <BinaryChoice
          question="Is your environment crowded?"
          onYes={handleCrowdedYes}
          onNo={handleCrowdedNo}
        />
      )}

      {step === 'overwhelm' && <OverwhelmChoice onSelect={handleOverwhelmSelect} />}

      {step === 'remain' && (
        <BinaryChoice
          question="Can you remain where you are?"
          onYes={handleRemainYes}
          onNo={handleRemainNo}
        />
      )}
    </div>
  )
}

