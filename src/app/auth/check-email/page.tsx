'use client'

import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Mail, Sparkles, Loader2, ArrowRight, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui'
import Link from 'next/link'

export default function CheckEmailPage() {
  const searchParams = useSearchParams()
  const email = searchParams.get('email') || ''
  const callbackUrl = searchParams.get('callbackUrl') || '/admin'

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
          className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mx-auto mb-6"
        >
          <Mail className="w-10 h-10 text-white" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-3xl font-display font-bold text-white mb-4"
        >
          Check Your Email
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-dark-400 mb-8"
        >
          We've sent a magic link to <strong className="text-white">{email}</strong>. Click the link in the email to sign in to your admin dashboard.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="glass-card p-6 mb-8"
        >
          <div className="space-y-4 text-left">
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
              <div className="w-8 h-8 rounded-lg bg-primary-500/20 flex items-center justify-center text-primary-400">
                <Loader2 className="w-4 h-4 animate-spin" />
              </div>
              <span className="text-sm text-dark-300">Check your inbox (and spam folder)</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
              <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center text-green-400">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="text-sm text-dark-300">Click the magic link in the email</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
              <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">
                <ArrowRight className="w-4 h-4" />
              </div>
              <span className="text-sm text-dark-300">You'll be redirected to the dashboard</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="space-y-4"
        >
          <Button variant="secondary" className="w-full" asChild>
            <Link href={`/auth/login?callbackUrl=${encodeURIComponent(callbackUrl)}`}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Resend Magic Link
            </Link>
          </Button>

          <Button variant="ghost" className="w-full" asChild>
            <Link href="/">
              <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
              Back to Portfolio
            </Link>
          </Button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-8 text-xs text-dark-500"
        >
          Link expires in 15 minutes. Didn't receive it? Check spam or request a new one.
        </motion.p>
      </motion.div>
    </div>
  )
}