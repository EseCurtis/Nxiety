import { prisma } from '@/lib/prisma'
import { cookies } from 'next/headers'

export async function getOrCreateUser(): Promise<string> {
  // For now, use a simple cookie-based user ID
  // In production, this would use proper authentication
  const cookieStore = await cookies()
  let userId = cookieStore.get('userId')?.value

  if (!userId) {
    const user = await prisma.user.create({
      data: {},
    })
    userId = user.id
    // Note: Setting cookies in API routes requires using NextResponse
    // This will be handled in the API routes that call this function
  }

  return userId
}

export async function setUserIdCookie(userId: string) {
  const cookieStore = await cookies()
  cookieStore.set('userId', userId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 365, // 1 year
  })
}

export async function getUserBaseline(userId: string) {
  return await prisma.baseline.findUnique({
    where: { userId },
  })
}

