import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import '../globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})



const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const viewport: Viewport = {
  themeColor: '#020617',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  title: {
    default: 'Ajay Kumar | B.Tech AI & Data Science Student',
    template: '%s | Ajay Kumar',
  },
  description: 'Portfolio of Ajay Kumar - B.Tech Student specializing in Artificial Intelligence and Data Science at LBRCE. Exploring AI, ML, Data Science, and Software Development.',
  keywords: ['AI', 'Data Science', 'Machine Learning', 'Python', 'Portfolio', 'B.Tech', 'LBRCE', 'Artificial Intelligence'],
  authors: [{ name: 'Bandi Ajaykumar' }],
  creator: 'Ajay Kumar',
  publisher: 'Ajay Kumar',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://ajaykumar.dev',
    siteName: 'Ajay Kumar Portfolio',
    title: 'Ajay Kumar | AI & Data Science Student',
    description: 'Portfolio of Ajay Kumar - B.Tech Student specializing in Artificial Intelligence and Data Science',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Ajay Kumar Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ajay Kumar | AI & Data Science Student',
    description: 'Portfolio of Ajay Kumar - B.Tech Student specializing in Artificial Intelligence and Data Science',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable}  ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-dark-950 text-dark-50 antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}