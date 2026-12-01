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

  const education = await prisma.education.findMany({
    orderBy: { order: 'asc' },
  })
  return NextResponse.json({ education })
}

export async function POST(request: NextRequest) {
  const user = await requireAuth()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const { degree, institution, location, startYear, endYear, percentage, cgpa, achievements, description, order } = body

    if (!degree || !institution || !startYear) {
      return NextResponse.json({ error: 'Degree, institution, and start year are required' }, { status: 400 })
    }

    const maxOrder = await prisma.education.findFirst({
      orderBy: { order: 'desc' },
      select: { order: true },
    })

    const education = await prisma.education.create({
      data: {
        degree,
        institution,
        location,
        startYear,
        endYear,
        percentage,
        cgpa,
        achievements,
        description,
        order: (maxOrder?.order ?? -1) + 1,
      },
    })

    return NextResponse.json({ education }, { status: 201 })
  } catch (error) {
    console.error('Education create error:', error)
    return NextResponse.json({ error: 'Failed to create education' }, { status: 500 })
  }
}