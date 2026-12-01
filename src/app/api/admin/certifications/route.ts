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

  const certificates = await prisma.certificate.findMany({
    orderBy: { order: 'asc' },
  })
  return NextResponse.json({ certificates })
}

export async function POST(request: NextRequest) {
  const user = await requireAuth()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const { title, issuer, issueDate, category, imageUrl, pdfUrl, credentialUrl, isPublished, order } = body

    if (!title || !issuer || !issueDate || !category) {
      return NextResponse.json({ error: 'Title, issuer, issue date, and category are required' }, { status: 400 })
    }

    const maxOrder = await prisma.certificate.findFirst({
      orderBy: { order: 'desc' },
      select: { order: true },
    })

    const certificate = await prisma.certificate.create({
      data: {
        title,
        issuer,
        issueDate: new Date(issueDate),
        category,
        imageUrl,
        pdfUrl,
        credentialUrl,
        isPublished: isPublished ?? true,
        order: (maxOrder?.order ?? -1) + 1,
      },
    })

    return NextResponse.json({ certificate }, { status: 201 })
  } catch (error) {
    console.error('Certificate create error:', error)
    return NextResponse.json({ error: 'Failed to create certificate' }, { status: 500 })
  }
}