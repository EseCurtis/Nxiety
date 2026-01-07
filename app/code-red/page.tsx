'use client'

import { useState } from 'react'
import { CodeRedFlow } from '@/components/code-red/code-red-flow'
import type { CodeRedDecision } from '@/types/code-red'

export default function CodeRedPage() {
  const [isActive, setIsActive] = useState(true)

  const handleComplete = async (decision: CodeRedDecision) => {
    // Save session to database
    try {
      await fetch('/api/code-red/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(decision),
      })
    } catch (error) {
      // Silent fail - user can still proceed
      console.error('Failed to save session:', error)
    }
  }

  const handleClose = () => {
    setIsActive(false)
    // Redirect to home
    window.location.href = '/'
  }

  if (!isActive) {
    return null
  }

  return <CodeRedFlow onComplete={handleComplete} onClose={handleClose} />
}

