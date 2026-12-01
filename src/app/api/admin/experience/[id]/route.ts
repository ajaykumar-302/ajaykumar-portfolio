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

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await requireAuth()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { id } = await params
    const body = await request.json()
    const { title, organization, type, location, startDate, endDate, description, technologies, isCurrent, order } = body

    const experience = await prisma.experience.update({
      where: { id },
      data: {
        title,
        organization,
        type,
        location,
        startDate: startDate ? new Date(startDate) : undefined,
        endDate: endDate ? new Date(endDate) : null,
        description,
        technologies,
        isCurrent,
        order,
      },
    })

    return NextResponse.json({ experience })
  } catch (error) {
    console.error('Experience update error:', error)
    return NextResponse.json({ error: 'Failed to update experience' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await requireAuth()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { id } = await params
    await prisma.experience.delete({ where: { id } })
    return NextResponse.json({ message: 'Experience deleted successfully' })
  } catch (error) {
    console.error('Experience delete error:', error)
    return NextResponse.json({ error: 'Failed to delete experience' }, { status: 500 })
  }
}