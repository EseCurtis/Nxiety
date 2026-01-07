import type { BaselineData } from '@/types/onboarding'

export type TaskType = 'public_space' | 'social_interaction' | 'endurance' | 'communication'

export interface ExposureTaskTemplate {
  title: string
  description: string
  taskType: TaskType
  baseDifficulty: number // 1-5 scale
  durationMinutes?: number
  interactionCount?: number
}

const TASK_TEMPLATES: ExposureTaskTemplate[] = [
  {
    title: 'Enter a public space briefly',
    description: 'Go to a public space and remain there for a short time',
    taskType: 'public_space',
    baseDifficulty: 1,
    durationMinutes: 5,
  },
  {
    title: 'Stand in a line',
    description: 'Stand in a line at a store or cafe',
    taskType: 'public_space',
    baseDifficulty: 2,
    durationMinutes: 10,
  },
  {
    title: 'Make eye contact with one person',
    description: 'Make brief eye contact with one person',
    taskType: 'social_interaction',
    baseDifficulty: 1,
    interactionCount: 1,
  },
  {
    title: 'Speak to one person',
    description: 'Have a brief conversation with one person',
    taskType: 'communication',
    baseDifficulty: 2,
    interactionCount: 1,
  },
  {
    title: 'Remain in a noisy area',
    description: 'Stay in a noisy area for a set duration',
    taskType: 'endurance',
    baseDifficulty: 3,
    durationMinutes: 15,
  },
  {
    title: 'Ask a question in a store',
    description: 'Ask a store employee a question',
    taskType: 'communication',
    baseDifficulty: 3,
    interactionCount: 1,
  },
  {
    title: 'Sit in a busy cafe',
    description: 'Sit in a busy cafe for a set duration',
    taskType: 'endurance',
    baseDifficulty: 2,
    durationMinutes: 20,
  },
  {
    title: 'Order food in person',
    description: 'Order food at a counter',
    taskType: 'communication',
    baseDifficulty: 2,
    interactionCount: 1,
  },
  {
    title: 'Walk through a crowded area',
    description: 'Walk through a crowded area',
    taskType: 'public_space',
    baseDifficulty: 3,
    durationMinutes: 5,
  },
  {
    title: 'Have a brief group conversation',
    description: 'Participate in a brief group conversation',
    taskType: 'social_interaction',
    baseDifficulty: 4,
    interactionCount: 2,
  },
]

export interface TaskHistory {
  completedTasks: number
  skippedTasks: number
  lastDifficultyLevel: number
  recentTaskTypes: TaskType[]
}

export function generateDailyTask(
  baseline: BaselineData,
  history: TaskHistory,
): ExposureTaskTemplate {
  // Determine target difficulty based on history and baseline
  let targetDifficulty = baseline.initialDifficultyLevel

  // Increase difficulty if user has completed recent tasks
  if (history.completedTasks > 0 && history.completedTasks % 3 === 0) {
    targetDifficulty = Math.min(5, targetDifficulty + 1)
  }

  // Decrease difficulty if user has skipped many tasks
  if (history.skippedTasks > history.completedTasks) {
    targetDifficulty = Math.max(1, targetDifficulty - 1)
  }

  // Filter tasks by difficulty and avoid recently used types
  const availableTasks = TASK_TEMPLATES.filter((task) => {
    const difficultyMatch = Math.abs(task.baseDifficulty - targetDifficulty) <= 1
    const notRecentType = !history.recentTaskTypes.includes(task.taskType)
    return difficultyMatch && (notRecentType || history.recentTaskTypes.length === 0)
  })

  // If no tasks match criteria, use any task near target difficulty
  const fallbackTasks = availableTasks.length > 0
    ? availableTasks
    : TASK_TEMPLATES.filter((task) => Math.abs(task.baseDifficulty - targetDifficulty) <= 2)

  // Select a random task from available options
  const selectedTask = fallbackTasks[Math.floor(Math.random() * fallbackTasks.length)]

  // Adjust task parameters based on baseline
  const adjustedTask: ExposureTaskTemplate = {
    ...selectedTask,
    baseDifficulty: targetDifficulty,
  }

  // Adjust duration based on baseline max social duration
  if (adjustedTask.durationMinutes) {
    const maxDuration = baseline.maxSocialDurationMinutes
    adjustedTask.durationMinutes = Math.min(
      adjustedTask.durationMinutes,
      Math.floor(maxDuration * 0.3), // Start at 30% of max duration
    )
  }

  return adjustedTask
}

export function getTaskSuggestions(
  baseline: BaselineData,
  history: TaskHistory,
  count: number = 3,
): ExposureTaskTemplate[] {
  const suggestions: ExposureTaskTemplate[] = []
  const usedTypes: TaskType[] = []

  for (let i = 0; i < count; i++) {
    const tempHistory = {
      ...history,
      recentTaskTypes: usedTypes,
    }
    const task = generateDailyTask(baseline, tempHistory)
    suggestions.push(task)
    usedTypes.push(task.taskType)
  }

  return suggestions
}

