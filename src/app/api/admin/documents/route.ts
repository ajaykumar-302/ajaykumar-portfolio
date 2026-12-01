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

  const documents = await prisma.document.findMany({
    orderBy: { uploadedAt: 'desc' },
  })
  return NextResponse.json({ documents })
}

export async function POST(request: NextRequest) {
  const user = await requireAuth()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const { title, category, fileUrl, fileType, fileSize, isPublic } = body

    if (!title || !category || !fileUrl || !fileType) {
      return NextResponse.json({ error: 'Title, category, file URL, and file type are required' }, { status: 400 })
    }

    const document = await prisma.document.create({
      data: {
        title,
        category,
        fileUrl,
        fileType,
        fileSize,
        isPublic: isPublic ?? false,
      },
    })

    return NextResponse.json({ document }, { status: 201 })
  } catch (error) {
    console.error('Document create error:', error)
    return NextResponse.json({ error: 'Failed to create document' }, { status: 500 })
  }
}