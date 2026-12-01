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

  const skills = await prisma.skill.findMany({
    orderBy: [{ category: 'asc' }, { order: 'asc' }],
  })
  return NextResponse.json({ skills })
}

export async function POST(request: NextRequest) {
  const user = await requireAuth()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const { name, category, proficiency, icon, order } = body

    if (!name || !category) {
      return NextResponse.json({ error: 'Name and category are required' }, { status: 400 })
    }

    const maxOrder = await prisma.skill.findFirst({
      where: { category },
      orderBy: { order: 'desc' },
      select: { order: true },
    })

    const skill = await prisma.skill.create({
      data: {
        name,
        category,
        proficiency: proficiency || 80,
        icon,
        order: (maxOrder?.order ?? -1) + 1,
      },
    })

    return NextResponse.json({ skill }, { status: 201 })
  } catch (error) {
    console.error('Skill create error:', error)
    return NextResponse.json({ error: 'Failed to create skill' }, { status: 500 })
  }
}