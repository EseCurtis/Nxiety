'use client'

interface ScaleQuestionProps {
  question: string
  scaleLabels: string[]
  onSelect: (value: number) => void
}

export function ScaleQuestion({ question, scaleLabels, onSelect }: ScaleQuestionProps) {
  return (
    <div className="p-6 space-y-8">
      <h2 className="text-xl font-medium text-center">{question}</h2>
      <div className="space-y-3">
        {scaleLabels.map((label, index) => {
          const value = index + 1
          return (
            <button
              key={value}
              onClick={() => onSelect(value)}
              className="w-full py-3 border-2 border-black text-black text-base font-medium"
            >
              {value}. {label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

