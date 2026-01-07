'use client'

import { useState } from 'react'

interface NumberInputProps {
  question: string
  unit: string
  min: number
  max: number
  onConfirm: (value: number) => void
}

export function NumberInput({ question, unit, min, max, onConfirm }: NumberInputProps) {
  const [value, setValue] = useState<number>(min)

  const handleConfirm = () => {
    if (value >= min && value <= max) {
      onConfirm(value)
    }
  }

  return (
    <div className="p-6 space-y-8">
      <h2 className="text-xl font-medium text-center">{question}</h2>
      <div className="space-y-6">
        <div className="flex items-center justify-center space-x-4">
          <button
            onClick={() => setValue((prev) => Math.max(min, prev - 1))}
            className="w-12 h-12 border-2 border-black text-xl font-medium"
          >
            −
          </button>
          <div className="text-3xl font-medium min-w-[100px] text-center">
            {value} {unit}
          </div>
          <button
            onClick={() => setValue((prev) => Math.min(max, prev + 1))}
            className="w-12 h-12 border-2 border-black text-xl font-medium"
          >
            +
          </button>
        </div>
        <button
          onClick={handleConfirm}
          className="w-full py-4 bg-black text-white text-lg font-medium"
        >
          Continue
        </button>
      </div>
    </div>
  )
}

