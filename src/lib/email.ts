import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

interface EmailOptions {
  to: string
  subject: string
  text?: string
  html?: string
  from?: string
}

export async function sendEmail({ to, subject, text, html, from }: EmailOptions) {
  const result = await resend.emails.send({
    from: from ?? process.env.EMAIL_FROM,
    to,
    subject,
    text,
    html,
  })
  console.log('Email result:', result)
  return result
}

export function createNotificationEmail(
  name: string,
  email: string,
  subject: string,
  message: string
) {
  const html = `<p>Hi admin,</p>
    <p><strong>${name}</strong> (${email}) submitted a message.</p>
    <p><strong>Subject:</strong> ${subject}</p>
    <p><strong>Message:</strong> ${message}</p>`
  return {
    to: process.env.ADMIN_EMAIL!,
    subject: `New contact from ${name}`,
    html,
    from: process.env.EMAIL_FROM,
  }
}

export function createMarketingEmail(body: string) {
  const html = `<h2>Get Started with Our Product</h2><p>${body}</p>`
  return {
    to: process.env.ADMIN_EMAIL!,
    subject: 'Marketing Campaign',
    html,
    from: process.env.EMAIL_FROM,
  }
}