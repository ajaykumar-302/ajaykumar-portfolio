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
    const { name, category, proficiency, icon, order } = body

    const skill = await prisma.skill.update({
      where: { id },
      data: {
        name,
        category,
        proficiency,
        icon,
        order,
      },
    })

    return NextResponse.json({ skill })
  } catch (error) {
    console.error('Skill update error:', error)
    return NextResponse.json({ error: 'Failed to update skill' }, { status: 500 })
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
    await prisma.skill.delete({ where: { id } })
    return NextResponse.json({ message: 'Skill deleted successfully' })
  } catch (error) {
    console.error('Skill delete error:', error)
    return NextResponse.json({ error: 'Failed to delete skill' }, { status: 500 })
  }
}