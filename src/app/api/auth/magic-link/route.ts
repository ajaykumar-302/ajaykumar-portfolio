import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { createMagicLinkToken, setSessionCookie, generateMagicLinkToken } from '@/lib/auth'
import { sendEmail } from '@/lib/email'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email } = body

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Check if user exists
    let user = await prisma.user.findUnique({
      where: { email },
    })

    // If user doesn't exist, create them (for first-time admin setup)
    if (!user) {
      // Only allow if it's the admin email from env
      if (email !== process.env.ADMIN_EMAIL) {
        return NextResponse.json(
          { error: 'User not found' },
          { status: 404 }
        )
      }

      user = await prisma.user.create({
        data: {
          email,
          name: 'Admin',
          role: 'ADMIN',
        },
      })
    }

    // Generate magic link token
    const token = await createMagicLinkToken(email)
    const rawToken = generateMagicLinkToken()

    // Save magic link to database
    await prisma.magicLink.create({
      data: {
        email,
        token: rawToken,
        expiresAt: new Date(Date.now() + 15 * 60 * 1000), // 15 minutes
      },
    })

    // Send magic link email
    const magicLinkUrl = `${process.env.NEXT_PUBLIC_APP_URL}/auth/verify?token=${rawToken}`

    if (process.env.RESEND_API_KEY) {
      try {
        await sendEmail({
          to: email,
          subject: 'Sign in to your Portfolio Admin',
          html: `
            <div style="font-family: system-ui, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #3b82f6;">Sign in to Portfolio Admin</h2>
              <p>Click the button below to sign in to your admin dashboard. This link expires in 15 minutes.</p>
              <div style="text-align: center; margin: 32px 0;">
                <a href="${magicLinkUrl}" style="background: linear-gradient(135deg, #3b82f6, #a855f7); color: white; padding: 16px 32px; border-radius: 12px; text-decoration: none; font-weight: 600; display: inline-block;">
                  Sign In to Admin Dashboard
                </a>
              </div>
              <p style="color: #64748b; font-size: 14px;">If you didn't request this, you can safely ignore this email.</p>
              <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
              <p style="color: #64748b; font-size: 12px;">Or copy this link: ${magicLinkUrl}</p>
            </div>
          `,
        })
      } catch (emailError) {
        console.error('Failed to send magic link email:', emailError)
        return NextResponse.json(
          { error: 'Failed to send magic link email' },
          { status: 500 }
        )
      }
    }

    return NextResponse.json(
      { message: 'Magic link sent to your email' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Magic link error:', error)
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    )
  }
}