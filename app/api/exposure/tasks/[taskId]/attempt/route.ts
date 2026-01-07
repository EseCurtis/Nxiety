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

    // Create attempt record
    await prisma.taskAttempt.create({
      data: {
        taskId,
        userId,
      },
    })

    // Mark task as completed
    await prisma.exposureTask.update({
      where: { id: taskId },
      data: {
        status: 'completed',
        completedAt: new Date(),
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error recording attempt:', error)
    return NextResponse.json({ error: 'Failed to record attempt' }, { status: 500 })
  }
}

