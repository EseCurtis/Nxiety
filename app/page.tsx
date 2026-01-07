'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { CodeRedButton } from '@/components/code-red/code-red-button'
import { TaskList } from '@/components/exposure/task-list'

interface Task {
  id: string
  title: string
  description: string
  difficultyLevel: number
  durationMinutes?: number | null
  interactionCount?: number | null
  status: 'pending' | 'completed' | 'skipped' | 'downgraded'
}

export default function HomePage() {
  const router = useRouter()
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [hasBaseline, setHasBaseline] = useState<boolean | null>(null)

  useEffect(() => {
    checkBaselineAndLoadTasks()
  }, [])

  const checkBaselineAndLoadTasks = async () => {
    try {
      // Check if user has baseline
      const baselineResponse = await fetch('/api/user/baseline')
      if (baselineResponse.status === 404) {
        setHasBaseline(false)
        setLoading(false)
        return
      }

      setHasBaseline(true)

      // Load tasks
      const tasksResponse = await fetch('/api/exposure/tasks')
      if (tasksResponse.ok) {
        const tasksData = await tasksResponse.json()
        setTasks(tasksData)
      }
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCodeRed = () => {
    router.push('/code-red')
  }

  const handleTaskAttempt = async (taskId: string) => {
    try {
      await fetch(`/api/exposure/tasks/${taskId}/attempt`, {
        method: 'POST',
      })
      // Reload tasks
      checkBaselineAndLoadTasks()
    } catch (error) {
      console.error('Error recording attempt:', error)
    }
  }

  const handleTaskSkip = async (taskId: string) => {
    try {
      await fetch(`/api/exposure/tasks/${taskId}/skip`, {
        method: 'POST',
      })
      // Reload tasks
      checkBaselineAndLoadTasks()
    } catch (error) {
      console.error('Error skipping task:', error)
    }
  }

  const handleTaskDowngrade = async (taskId: string) => {
    try {
      await fetch(`/api/exposure/tasks/${taskId}/downgrade`, {
        method: 'POST',
      })
      // Reload tasks
      checkBaselineAndLoadTasks()
    } catch (error) {
      console.error('Error downgrading task:', error)
    }
  }

  if (loading) {
    return (
      <main className="p-6">
        <p className="text-center text-gray-700">Loading...</p>
      </main>
    )
  }

  if (hasBaseline === false) {
    router.push('/onboarding')
    return null
  }

  return (
    <main className="pb-24">
      <div className="p-6">
        <h1 className="text-2xl font-medium mb-6">Today&apos;s Tasks</h1>
        <TaskList
          tasks={tasks}
          onAttempt={handleTaskAttempt}
          onSkip={handleTaskSkip}
          onDowngrade={handleTaskDowngrade}
        />
      </div>
      <CodeRedButton onActivate={handleCodeRed} />
    </main>
  )
}
