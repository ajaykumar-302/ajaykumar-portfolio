import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

async function requireAuth() {
  const user = await getSession()
  if (!user || user.role !== 'ADMIN') {
    return null
  }
  return user
}

export async function GET() {
  const user = await requireAuth()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const profile = await prisma.profile.findFirst()
  return NextResponse.json({ profile })
}

export async function PUT(request: NextRequest) {
  const user = await requireAuth()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const {
      fullName,
      displayName,
      profession,
      college,
      location,
      graduationYear,
      branch,
      careerObjective,
      bio,
      email,
      linkedin,
      github,
      phone,
    } = body

    const profile = await prisma.profile.upsert({
      where: { id: 'default' },
      update: {
        fullName,
        displayName,
        profession,
        college,
        location,
        graduationYear,
        branch,
        careerObjective,
        bio,
        email,
        linkedin,
        github,
        phone,
      },
      create: {
        id: 'default',
        fullName: fullName || 'BANDI AJAYKUMAR',
        displayName: displayName || 'Ajay Kumar',
        profession: profession || 'B.Tech Student | AI & Data Science',
        college: college || 'Lakkireddy Bali Reddy College of Engineering (LBRCE)',
        location: location || 'Mylavaram, Andhra Pradesh, India',
        graduationYear: graduationYear || '2029',
        branch: branch || 'Artificial Intelligence and Data Science',
        careerObjective: careerObjective || 'To become a skilled AI and Data Science professional and work on innovative real-world technological solutions.',
        bio,
        email,
        linkedin,
        github,
        phone,
      },
    })

    return NextResponse.json({ profile })
  } catch (error) {
    console.error('Profile update error:', error)
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 })
  }
}