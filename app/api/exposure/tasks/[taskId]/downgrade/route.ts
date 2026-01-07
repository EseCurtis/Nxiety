import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getOrCreateUser } from '@/lib/utils/user'

export async function POST(
  request: NextRequest,
  { params }: { params: { taskId: string } },
) {
  try {
    const userId = await getOrCreateUser()
    const { taskId } = params

    const task = await prisma.exposureTask.findUnique({
      where: { id: taskId },
    })

    if (!task) {
      return NextResponse.json({ error: 'Task not found' }, { status: 404 })
    }

    // Reduce difficulty by 1, minimum 1
    const newDifficulty = Math.max(1, task.difficultyLevel - 1)

    await prisma.exposureTask.update({
      where: { id: taskId },
      data: {
        difficultyLevel: newDifficulty,
        status: 'downgraded',
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error downgrading task:', error)
    return NextResponse.json({ error: 'Failed to downgrade task' }, { status: 500 })
  }
}

