'use client'

interface BooleanQuestionProps {
  question: string
  onYes: () => void
  onNo: () => void
}

export function BooleanQuestion({ question, onYes, onNo }: BooleanQuestionProps) {
  return (
    <div className="p-6 space-y-8">
      <h2 className="text-xl font-medium text-center">{question}</h2>
      <div className="space-y-4">
        <button
          onClick={onYes}
          className="w-full py-4 bg-black text-white text-lg font-medium"
        >
          Yes
        </button>
        <button
          onClick={onNo}
          className="w-full py-4 border-2 border-black text-black text-lg font-medium"
        >
          No
        </button>
      </div>
    </div>
  )
}

