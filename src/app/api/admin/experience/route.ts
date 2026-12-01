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

  const experience = await prisma.experience.findMany({
    orderBy: { order: 'asc' },
  })
  return NextResponse.json({ experience })
}

export async function POST(request: NextRequest) {
  const user = await requireAuth()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const { title, organization, type, location, startDate, endDate, description, technologies, isCurrent, order } = body

    if (!title || !organization || !type || !startDate) {
      return NextResponse.json({ error: 'Title, organization, type, and start date are required' }, { status: 400 })
    }

    const maxOrder = await prisma.experience.findFirst({
      orderBy: { order: 'desc' },
      select: { order: true },
    })

    const experience = await prisma.experience.create({
      data: {
        title,
        organization,
        type,
        location,
        startDate: new Date(startDate),
        endDate: endDate ? new Date(endDate) : null,
        description,
        technologies: technologies || [],
        isCurrent: isCurrent || false,
        order: (maxOrder?.order ?? -1) + 1,
      },
    })

    return NextResponse.json({ experience }, { status: 201 })
  } catch (error) {
    console.error('Experience create error:', error)
    return NextResponse.json({ error: 'Failed to create experience' }, { status: 500 })
  }
}