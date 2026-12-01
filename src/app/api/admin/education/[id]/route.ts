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
    const { degree, institution, location, startYear, endYear, percentage, cgpa, achievements, description, order } = body

    const education = await prisma.education.update({
      where: { id },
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
        order,
      },
    })

    return NextResponse.json({ education })
  } catch (error) {
    console.error('Education update error:', error)
    return NextResponse.json({ error: 'Failed to update education' }, { status: 500 })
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
    await prisma.education.delete({ where: { id } })
    return NextResponse.json({ message: 'Education deleted successfully' })
  } catch (error) {
    console.error('Education delete error:', error)
    return NextResponse.json({ error: 'Failed to delete education' }, { status: 500 })
  }
}