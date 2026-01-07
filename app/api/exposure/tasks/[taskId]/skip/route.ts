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

    await prisma.exposureTask.update({
      where: { id: taskId },
      data: {
        status: 'skipped',
        skippedAt: new Date(),
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error skipping task:', error)
    return NextResponse.json({ error: 'Failed to skip task' }, { status: 500 })
  }
}

