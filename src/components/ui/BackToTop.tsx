'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronUp } from 'lucide-react'
import { cn } from '@/lib/utils'

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300)
    }
    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (!isVisible) return null

  return (
    <motion.button
      onClick={scrollToTop}
      className={cn(
        'fixed bottom-8 right-8 z-40 w-12 h-12 rounded-xl',
        'bg-gradient-to-br from-primary-500 to-accent-500',
        'text-white flex items-center justify-center',
        'shadow-lg shadow-primary-500/30',
        'hover:shadow-xl hover:shadow-primary-500/40',
        'transition-all duration-300',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:ring-offset-dark-950'
      )}
      whileHover={{ scale: 1.1, y: -2 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Scroll to top"
      initial={{ opacity: 0, scale: 0, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0, y: 20 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <ChevronUp className="w-6 h-6" />
    </motion.button>
  )
}