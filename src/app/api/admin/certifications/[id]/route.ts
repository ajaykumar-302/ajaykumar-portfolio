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
    const { title, issuer, issueDate, category, imageUrl, pdfUrl, credentialUrl, isPublished, order } = body

    const certificate = await prisma.certificate.update({
      where: { id },
      data: {
        title,
        issuer,
        issueDate: issueDate ? new Date(issueDate) : undefined,
        category,
        imageUrl,
        pdfUrl,
        credentialUrl,
        isPublished,
        order,
      },
    })

    return NextResponse.json({ certificate })
  } catch (error) {
    console.error('Certificate update error:', error)
    return NextResponse.json({ error: 'Failed to update certificate' }, { status: 500 })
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
    await prisma.certificate.delete({ where: { id } })
    return NextResponse.json({ message: 'Certificate deleted successfully' })
  } catch (error) {
    console.error('Certificate delete error:', error)
    return NextResponse.json({ error: 'Failed to delete certificate' }, { status: 500 })
  }
}