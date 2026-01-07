import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getOrCreateUser, getUserBaseline } from '@/lib/utils/user'
import { generateDailyTask } from '@/lib/services/exposure-engine'

export async function GET(request: NextRequest) {
  try {
    const userId = await getOrCreateUser()
    const baseline = await getUserBaseline(userId)

    if (!baseline) {
      return NextResponse.json({ error: 'Baseline not found' }, { status: 404 })
    }

    // Get today's date at midnight
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    // Check if tasks already exist for today
    const existingTasks = await prisma.exposureTask.findMany({
      where: {
        userId,
        assignedDate: {
          gte: today,
          lt: new Date(today.getTime() + 24 * 60 * 60 * 1000),
        },
      },
      include: {
        attempts: true,
      },
    })

    // If no tasks exist, generate one
    if (existingTasks.length === 0) {
      // Get task history for adaptive generation
      const allTasks = await prisma.exposureTask.findMany({
        where: { userId },
        include: { attempts: true },
        orderBy: { assignedDate: 'desc' },
        take: 10,
      })

      const completedTasks = allTasks.filter((t) => t.status === 'completed').length
      const skippedTasks = allTasks.filter((t) => t.status === 'skipped').length
      const lastDifficulty = allTasks[0]?.difficultyLevel ?? baseline.initialDifficultyLevel
      const recentTaskTypes = allTasks.slice(0, 3).map((t) => t.taskType as any)

      const taskTemplate = generateDailyTask(
        {
          crowdedSpacesTrigger: baseline.crowdedSpacesTrigger,
          socialInteractionTrigger: baseline.socialInteractionTrigger,
          performanceTrigger: baseline.performanceTrigger,
          avoidsCrowds: baseline.avoidsCrowds,
          avoidsConversations: baseline.avoidsConversations,
          avoidsPublicPlaces: baseline.avoidsPublicPlaces,
          maxSocialDurationMinutes: baseline.maxSocialDurationMinutes,
          recoveryTimeHours: baseline.recoveryTimeHours,
          codeRedThresholdMild: baseline.codeRedThresholdMild,
          codeRedThresholdSevere: baseline.codeRedThresholdSevere,
          initialDifficultyLevel: baseline.initialDifficultyLevel,
        },
        {
          completedTasks,
          skippedTasks,
          lastDifficultyLevel: lastDifficulty,
          recentTaskTypes,
        },
      )

      const newTask = await prisma.exposureTask.create({
        data: {
          userId,
          title: taskTemplate.title,
          description: taskTemplate.description,
          difficultyLevel: taskTemplate.baseDifficulty,
          taskType: taskTemplate.taskType,
          durationMinutes: taskTemplate.durationMinutes ?? null,
          interactionCount: taskTemplate.interactionCount ?? null,
          assignedDate: today,
        },
      })

      return NextResponse.json([newTask])
    }

    return NextResponse.json(existingTasks)
  } catch (error) {
    console.error('Error fetching tasks:', error)
    return NextResponse.json({ error: 'Failed to fetch tasks' }, { status: 500 })
  }
}

