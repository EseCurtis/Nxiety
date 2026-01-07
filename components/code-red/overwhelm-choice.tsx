'use client'

import { OverwhelmType } from '@/types/code-red'

interface OverwhelmChoiceProps {
  onSelect: (type: OverwhelmType) => void
}

export function OverwhelmChoice({ onSelect }: OverwhelmChoiceProps) {
  return (
    <div className="p-6 space-y-8">
      <h2 className="text-xl font-medium text-center">
        Mental or physical overwhelm?
      </h2>
      <div className="space-y-4">
        <button
          onClick={() => onSelect('mental')}
          className="w-full py-4 bg-black text-white text-lg font-medium"
        >
          Mental
        </button>
        <button
          onClick={() => onSelect('physical')}
          className="w-full py-4 bg-black text-white text-lg font-medium"
        >
          Physical
        </button>
        <button
          onClick={() => onSelect('both')}
          className="w-full py-4 border-2 border-black text-black text-lg font-medium"
        >
          Both
        </button>
      </div>
    </div>
  )
}

