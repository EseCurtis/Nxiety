import { NextResponse } from 'next/server'
import { getOrCreateUser, getUserBaseline } from '@/lib/utils/user'

export async function GET() {
  try {
    const userId = await getOrCreateUser()
    const baseline = await getUserBaseline(userId)

    if (!baseline) {
      return NextResponse.json({ error: 'Baseline not found' }, { status: 404 })
    }

    return NextResponse.json(baseline)
  } catch (error) {
    console.error('Error fetching baseline:', error)
    return NextResponse.json({ error: 'Failed to fetch baseline' }, { status: 500 })
  }
}

