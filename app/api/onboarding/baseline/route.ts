import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getOrCreateUser } from '@/lib/utils/user'
import { cookies } from 'next/headers'
import type { BaselineData } from '@/types/onboarding'

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies()
    let userId = cookieStore.get('userId')?.value
    
    if (!userId) {
      userId = await getOrCreateUser()
    }
    
    const data: BaselineData = await request.json()

    // Check if baseline already exists
    const existingBaseline = await prisma.baseline.findUnique({
      where: { userId },
    })

    if (existingBaseline) {
      // Update existing baseline
      await prisma.baseline.update({
        where: { userId },
        data: {
          crowdedSpacesTrigger: data.crowdedSpacesTrigger,
          socialInteractionTrigger: data.socialInteractionTrigger,
          performanceTrigger: data.performanceTrigger,
          avoidsCrowds: data.avoidsCrowds,
          avoidsConversations: data.avoidsConversations,
          avoidsPublicPlaces: data.avoidsPublicPlaces,
          maxSocialDurationMinutes: data.maxSocialDurationMinutes,
          recoveryTimeHours: data.recoveryTimeHours,
          codeRedThresholdMild: data.codeRedThresholdMild,
          codeRedThresholdSevere: data.codeRedThresholdSevere,
          initialDifficultyLevel: data.initialDifficultyLevel,
        },
      })
    } else {
      // Create new baseline
      await prisma.baseline.create({
        data: {
          userId,
          crowdedSpacesTrigger: data.crowdedSpacesTrigger,
          socialInteractionTrigger: data.socialInteractionTrigger,
          performanceTrigger: data.performanceTrigger,
          avoidsCrowds: data.avoidsCrowds,
          avoidsConversations: data.avoidsConversations,
          avoidsPublicPlaces: data.avoidsPublicPlaces,
          maxSocialDurationMinutes: data.maxSocialDurationMinutes,
          recoveryTimeHours: data.recoveryTimeHours,
          codeRedThresholdMild: data.codeRedThresholdMild,
          codeRedThresholdSevere: data.codeRedThresholdSevere,
          initialDifficultyLevel: data.initialDifficultyLevel,
        },
      })
    }

    const response = NextResponse.json({ success: true })
    if (!cookieStore.get('userId')) {
      response.cookies.set('userId', userId, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 365,
      })
    }
    return response
  } catch (error) {
    console.error('Error saving baseline:', error)
    return NextResponse.json({ error: 'Failed to save baseline' }, { status: 500 })
  }
}

