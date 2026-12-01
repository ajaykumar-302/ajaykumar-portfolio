'use client'

import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { AlertCircle, RefreshCw, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui'
import Link from 'next/link'

const errors: Record<string, { title: string; message: string }> = {
  missing_token: {
    title: 'Missing Token',
    message: 'No authentication token was provided. Please request a new magic link.',
  },
  invalid_token: {
    title: 'Invalid Token',
    message: 'The authentication token is invalid. Please request a new magic link.',
  },
  expired_or_used: {
    title: 'Token Expired or Used',
    message: 'This magic link has expired or has already been used. Please request a new one.',
  },
  server_error: {
    title: 'Server Error',
    message: 'An error occurred during authentication. Please try again later.',
  },
}

export default function AuthErrorPage() {
  const searchParams = useSearchParams()
  const errorCode = searchParams.get('error') || 'server_error'
  const error = errors[errorCode] || errors.server_error

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-950 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1, type: 'spring' }}
          className="w-20 h-20 rounded-2xl bg-red-500/20 flex items-center justify-center mx-auto mb-6"
        >
          <AlertCircle className="w-10 h-10 text-red-400" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-3xl font-display font-bold text-white mb-4"
        >
          {error.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-dark-400 mb-8"
        >
          {error.message}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="space-y-4"
        >
          <Button className="w-full" asChild>
            <Link href="/auth/login">
              <RefreshCw className="w-4 h-4 mr-2" />
              Request New Magic Link
            </Link>
          </Button>

          <Button variant="ghost" className="w-full" asChild>
            <Link href="/">
              <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
              Back to Portfolio
            </Link>
          </Button>
        </motion.div>
      </motion.div>
    </div>
  )
}