'use client'

import { TaskCard } from './task-card'

interface Task {
  id: string
  title: string
  description: string
  difficultyLevel: number
  durationMinutes?: number | null
  interactionCount?: number | null
  status: 'pending' | 'completed' | 'skipped' | 'downgraded'
}

interface TaskListProps {
  tasks: Task[]
  onAttempt: (taskId: string) => void
  onSkip: (taskId: string) => void
  onDowngrade: (taskId: string) => void
}

export function TaskList({ tasks, onAttempt, onSkip, onDowngrade }: TaskListProps) {
  const pendingTasks = tasks.filter((task) => task.status === 'pending')

  if (pendingTasks.length === 0) {
    return (
      <div className="p-6 text-center">
        <p className="text-gray-700">No tasks available. Check back tomorrow.</p>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {pendingTasks.map((task) => (
        <TaskCard
          key={task.id}
          title={task.title}
          description={task.description}
          difficultyLevel={task.difficultyLevel}
          durationMinutes={task.durationMinutes}
          interactionCount={task.interactionCount}
          onAttempt={() => onAttempt(task.id)}
          onSkip={() => onSkip(task.id)}
          onDowngrade={() => onDowngrade(task.id)}
        />
      ))}
    </div>
  )
}

