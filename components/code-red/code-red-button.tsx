'use client'

import { useState } from 'react'

interface CodeRedButtonProps {
  onActivate: () => void
}

export function CodeRedButton({ onActivate }: CodeRedButtonProps) {
  return (
    <button
      onClick={onActivate}
      className="fixed bottom-6 right-6 w-20 h-20 rounded-full bg-black text-white text-sm font-medium flex items-center justify-center z-50"
    >
      Code Red
    </button>
  )
}

