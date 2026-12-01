import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { sendEmail, createNotificationEmail } from '@/lib/email'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, subject, message } = body

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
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

    // Save to database
    const submission = await prisma.contactSubmission.create({
      data: {
        name,
        email,
        subject,
        message,
      },
    })

    // Send notification email to admin
    if (process.env.RESEND_API_KEY && process.env.ADMIN_EMAIL) {
      try {
        await sendEmail(createNotificationEmail(name, email, subject, message))
      } catch (emailError) {
        console.error('Failed to send notification email:', emailError)
        // Don't fail the request if email fails
      }
    }

    // Send confirmation email to user
    if (process.env.RESEND_API_KEY) {
      try {
        await sendEmail({
          to: email,
          subject: 'Thanks for reaching out!',
          html: `
            <div style="font-family: system-ui, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #3b82f6;">Thanks for contacting me, ${name}!</h2>
              <p>I've received your message and will get back to you as soon as possible.</p>
              <div style="background: #f8fafc; padding: 16px; border-radius: 8px; margin: 16px 0;">
                <p style="margin: 0;"><strong>Subject:</strong> ${subject}</p>
                <p style="margin: 8px 0 0;"><strong>Your message:</strong></p>
                <p style="margin: 8px 0 0; white-space: pre-wrap;">${message}</p>
              </div>
              <p style="color: #64748b; font-size: 14px;">Best regards,<br/>Ajay Kumar</p>
            </div>
          `,
        })
      } catch (emailError) {
        console.error('Failed to send confirmation email:', emailError)
      }
    }

    return NextResponse.json(
      { message: 'Message sent successfully', id: submission.id },
      { status: 201 }
    )
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    )
  }
}