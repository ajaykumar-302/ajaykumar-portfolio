import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyMagicLinkToken, createSessionToken, setSessionCookie } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const token = searchParams.get('token')

    if (!token) {
      return NextResponse.redirect(
        new URL('/auth/error?error=missing_token', request.url)
      )
    }

    // Verify the magic link token
    const verified = await verifyMagicLinkToken(token)

    if (!verified) {
      return NextResponse.redirect(
        new URL('/auth/error?error=invalid_token', request.url)
      )
    }

    // Check if magic link exists in database and is valid
    const magicLink = await prisma.magicLink.findUnique({
      where: { token },
    })

    if (!magicLink || magicLink.used || magicLink.expiresAt < new Date()) {
      return NextResponse.redirect(
        new URL('/auth/error?error=expired_or_used', request.url)
      )
    }

    // Mark magic link as used
    await prisma.magicLink.update({
      where: { token },
      data: { used: true },
    })

    // Find or create user
    let user = await prisma.user.findUnique({
      where: { email: magicLink.email },
    })

    if (!user) {
      user = await prisma.user.create({
        data: {
          email: magicLink.email,
          name: 'Admin',
          role: 'ADMIN',
        },
      })
    }

    // Create session token
    const sessionToken = await createSessionToken(user.id)

    // Set session cookie
    await setSessionCookie(sessionToken)

    // Redirect to admin dashboard
    return NextResponse.redirect(new URL('/admin', request.url))
  } catch (error) {
    console.error('Magic link verification error:', error)
    return NextResponse.redirect(
      new URL('/auth/error?error=server_error', request.url)
    )
  }
}