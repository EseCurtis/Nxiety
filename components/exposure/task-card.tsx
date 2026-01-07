'use client'

interface TaskCardProps {
  title: string
  description: string
  difficultyLevel: number
  durationMinutes?: number | null
  interactionCount?: number | null
  onAttempt: () => void
  onSkip: () => void
  onDowngrade: () => void
}

export function TaskCard({
  title,
  description,
  difficultyLevel,
  durationMinutes,
  interactionCount,
  onAttempt,
  onSkip,
  onDowngrade,
}: TaskCardProps) {
  return (
    <div className="p-6 border-2 border-black space-y-6">
      <div>
        <h3 className="text-xl font-medium mb-2">{title}</h3>
        <p className="text-gray-700 mb-4">{description}</p>
        <div className="space-y-2 text-sm">
          <div>Difficulty: {difficultyLevel}/5</div>
          {durationMinutes && <div>Duration: {durationMinutes} minutes</div>}
          {interactionCount && <div>Interactions: {interactionCount}</div>}
        </div>
      </div>
      <div className="space-y-3">
        <button
          onClick={onAttempt}
          className="w-full py-4 bg-black text-white text-lg font-medium"
        >
          Attempt
        </button>
        <div className="flex space-x-3">
          <button
            onClick={onSkip}
            className="flex-1 py-3 border-2 border-black text-black text-base font-medium"
          >
            Skip
          </button>
          <button
            onClick={onDowngrade}
            className="flex-1 py-3 border-2 border-black text-black text-base font-medium"
          >
            Easier
          </button>
        </div>
      </div>
    </div>
  )
}

