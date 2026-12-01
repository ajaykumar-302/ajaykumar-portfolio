'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Sparkles, Heart, MapPin, Send } from 'lucide-react'
import { useTheme } from '@/components/providers/ThemeProvider'

interface FooterProps {
  name?: string
  email?: string
  linkedin?: string
  github?: string
  location?: string
}

export function Footer({ name = 'Bandi Ajaykumar', email, linkedin, github, location }: FooterProps) {
  const { theme, toggleTheme } = useTheme()

  const currentYear = new Date().getFullYear()

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Education', href: '#education' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Experience', href: '#experience' },
    { label: 'Documents', href: '#documents' },
    { label: 'Contact', href: '#contact' },
  ]

  const socialLinks = [
    { icon: Github, href: github || '#', label: 'GitHub', color: 'hover:text-white' },
    { icon: Linkedin, href: linkedin || '#', label: 'LinkedIn', color: 'hover:text-primary-400' },
    { icon: Mail, href: email ? `mailto:${email}` : '#', label: 'Email', color: 'hover:text-accent-400' },
  ].filter((link) => link.href !== '#')

  return (
    <footer className="relative border-t border-white/10">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-t from-primary-500/10 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="container py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-1"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-display font-bold text-white">{name.split(' ')[0]}</span>
            </div>
            <p className="text-dark-400 text-sm leading-relaxed mb-6 max-w-xs">
              B.Tech AI & Data Science student passionate about building intelligent solutions that make a difference.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-dark-400 transition-all ${social.color}`}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <nav className="space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex items-center gap-2 text-dark-400 hover:text-primary-400 transition-colors text-sm"
                >
                  <span className="w-1.5 h-1.5 bg-primary-500/50 rounded-full" />
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>

          {/* Connect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-semibold text-white mb-4">Connect</h4>
            <div className="space-y-3">
              {email && (
                <a href={`mailto:${email}`} className="flex items-center gap-3 text-dark-400 hover:text-accent-400 transition-colors text-sm group">
                  <Mail className="w-5 h-5 flex-shrink-0" />
                  <span>{email}</span>
                </a>
              )}
              {location && (
                <a href="#" className="flex items-center gap-3 text-dark-400 hover:text-primary-400 transition-colors text-sm group">
                  <MapPin className="w-5 h-5 flex-shrink-0" />
                  <span>{location}</span>
                </a>
              )}
              {linkedin && (
                <a href={linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-dark-400 hover:text-primary-400 transition-colors text-sm group">
                  <Linkedin className="w-5 h-5 flex-shrink-0" />
                  <span>LinkedIn Profile</span>
                </a>
              )}
              {github && (
                <a href={github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-dark-400 hover:text-white transition-colors text-sm group">
                  <Github className="w-5 h-5 flex-shrink-0" />
                  <span>GitHub Profile</span>
                </a>
              )}
            </div>
          </motion.div>

          {/* Newsletter / CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="font-semibold text-white mb-4">Stay Updated</h4>
            <p className="text-dark-400 text-sm mb-6 leading-relaxed">
              Get notified about new projects, blog posts, and achievements.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 input py-2.5 text-sm"
              />
              <button className="btn-primary px-4 py-2.5">
                <Send className="w-4 h-4" />
              </button>
            </form>
            <p className="text-xs text-dark-500 mt-3">No spam. Unsubscribe anytime.</p>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="pt-8 border-t border-white/10"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-dark-500 text-sm">
              © {currentYear} {name}. All rights reserved.
            </p>

            <div className="flex items-center gap-6 text-sm text-dark-500">
              <span>Built with Next.js & Tailwind CSS</span>
              <span className="flex items-center gap-1.5 text-primary-400">
                <Heart className="w-3.5 h-3.5" />
                Made with passion
              </span>
            </div>

            <button
              onClick={toggleTheme}
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-dark-400 hover:text-white hover:border-white/30 hover:bg-white/10 transition-all"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}