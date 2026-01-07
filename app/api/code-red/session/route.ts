import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getOrCreateUser } from '@/lib/utils/user'
import type { CodeRedDecision } from '@/types/code-red'

export async function POST(request: NextRequest) {
  try {
    const userId = await getOrCreateUser()
    const decision: CodeRedDecision = await request.json()

    await prisma.codeRedSession.create({
      data: {
        userId,
        isCrowded: false, // These would come from the assessment, but for now we'll use defaults
        overwhelmType: 'mental',
        canRemainInPlace: true,
        severityLevel: decision.severityLevel,
        recommendedAction: decision.recommendedAction,
        cooldownDurationSeconds: decision.cooldownDurationSeconds,
        completedAt: new Date(),
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error saving Code Red session:', error)
    return NextResponse.json({ error: 'Failed to save session' }, { status: 500 })
  }
}

