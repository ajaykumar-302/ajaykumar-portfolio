'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Loader2, Save, Globe, Search, Shield, Bell, Palette, Sparkles } from 'lucide-react'
import { Button, Input, Textarea } from '@/components/ui'
import { Card } from '@/components/ui'
import toast from 'react-hot-toast'

export default function SettingsPage() {
  const [isSaving, setIsSaving] = useState(false)
  const [settings, setSettings] = useState({
    siteTitle: 'Ajay Kumar | AI & Data Science Portfolio',
    siteDescription: 'Portfolio of Ajay Kumar - B.Tech Student specializing in Artificial Intelligence and Data Science',
    siteUrl: 'https://ajaykumar.dev',
    googleAnalyticsId: '',
    metaKeywords: 'AI, Data Science, Machine Learning, Python, Portfolio, B.Tech, LBRCE',
    ogImage: '',
    favicon: '/favicon.ico',
    enableDarkMode: true,
    enableAnimations: true,
    showVisitorCount: false,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement
    setSettings((prev) => ({ ...prev, [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value }))
  }

  const handleSave = async (section: string) => {
    setIsSaving(true)
    try {
      // In a real app, you'd save to database
      // For now, we'll just show success
      await new Promise(resolve => setTimeout(resolve, 500))
      toast.success(`${section} saved successfully!`)
    } catch (error) {
      toast.error('Failed to save settings')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-display font-bold text-white flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </span>
            Settings
          </h1>
          <p className="text-dark-400 mt-2">Configure your portfolio site settings</p>
        </div>
      </motion.div>

      {/* General Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card className="glass-card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center">
              <Globe className="w-5 h-5 text-primary-400" />
            </div>
            <h2 className="text-xl font-semibold text-white">General Settings</h2>
          </div>
          <div className="space-y-6">
            <Input
              label="Site Title"
              name="siteTitle"
              value={settings.siteTitle}
              onChange={handleChange}
              placeholder="Your Portfolio Title"
            />
            <Textarea
              label="Site Description"
              name="siteDescription"
              value={settings.siteDescription}
              onChange={handleChange}
              rows={3}
              placeholder="Brief description for SEO and social sharing"
            />
            <Input
              label="Site URL"
              name="siteUrl"
              value={settings.siteUrl}
              onChange={handleChange}
              placeholder="https://yourdomain.com"
            />
            <Input
              label="Meta Keywords"
              name="metaKeywords"
              value={settings.metaKeywords}
              onChange={handleChange}
              placeholder="keyword1, keyword2, keyword3"
            />
            <Input
              label="Open Graph Image URL"
              name="ogImage"
              value={settings.ogImage}
              onChange={handleChange}
              placeholder="https://example.com/og-image.png"
            />
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="enableDarkMode"
                name="enableDarkMode"
                checked={settings.enableDarkMode}
                onChange={handleChange}
                className="w-4 h-4 rounded border-white/20 bg-white/5 accent-primary-500"
              />
              <label htmlFor="enableDarkMode" className="text-sm text-dark-300">Enable Dark/Light Mode Toggle</label>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="enableAnimations"
                name="enableAnimations"
                checked={settings.enableAnimations}
                onChange={handleChange}
                className="w-4 h-4 rounded border-white/20 bg-white/5 accent-primary-500"
              />
              <label htmlFor="enableAnimations" className="text-sm text-dark-300">Enable Animations</label>
            </div>
          </div>
          <Button onClick={() => handleSave('General Settings')} isLoading={isSaving}>
            <Save className="w-4 h-4" />
            Save General Settings
          </Button>
        </Card>
      </motion.div>

      {/* Analytics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card className="glass-card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
              <Search className="w-5 h-5 text-green-400" />
            </div>
            <h2 className="text-xl font-semibold text-white">Analytics & Tracking</h2>
          </div>
          <div className="space-y-6">
            <Input
              label="Google Analytics Measurement ID"
              name="googleAnalyticsId"
              value={settings.googleAnalyticsId}
              onChange={handleChange}
              placeholder="G-XXXXXXXXXX"
            />
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="showVisitorCount"
                name="showVisitorCount"
                checked={settings.showVisitorCount}
                onChange={handleChange}
                className="w-4 h-4 rounded border-white/20 bg-white/5 accent-primary-500"
              />
              <label htmlFor="showVisitorCount" className="text-sm text-dark-300">Show Visitor Count</label>
            </div>
          </div>
          <Button onClick={() => handleSave('Analytics Settings')} isLoading={isSaving}>
            <Save className="w-4 h-4" />
            Save Analytics Settings
          </Button>
        </Card>
      </motion.div>

      {/* Security */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card className="glass-card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
              <Shield className="w-5 h-5 text-red-400" />
            </div>
            <h2 className="text-xl font-semibold text-white">Security</h2>
          </div>
          <div className="space-y-4 text-dark-400">
            <p>Admin authentication is handled via magic links sent to your registered email.</p>
            <p className="mt-2">To change your admin email, update the <code className="bg-white/5 px-2 py-1 rounded">ADMIN_EMAIL</code> environment variable.</p>
            <p className="mt-2">Session tokens are stored in HTTP-only cookies and expire after 30 days.</p>
            <p className="mt-2">Magic links expire after 15 minutes and can only be used once.</p>
          </div>
          <div className="mt-6 pt-6 border-t border-white/10">
            <Button variant="outline" onClick={() => fetch('/api/auth/logout', { method: 'POST' }).then(() => window.location.href = '/')}>
              Logout Everywhere
            </Button>
          </div>
        </Card>
      </motion.div>

      {/* Appearance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card className="glass-card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-accent-500/20 flex items-center justify-center">
              <Palette className="w-5 h-5 text-accent-400" />
            </div>
            <h2 className="text-xl font-semibold text-white">Appearance</h2>
          </div>
          <div className="space-y-6">
            <div>
              <label className="label">Primary Color Theme</label>
              <div className="flex flex-wrap gap-3">
                {[
                  { name: 'Blue-Purple (Default)', primary: '#3b82f6', accent: '#a855f7' },
                  { name: 'Emerald-Teal', primary: '#10b981', accent: '#14b8a6' },
                  { name: 'Rose-Pink', primary: '#f43f5e', accent: '#ec4899' },
                  { name: 'Orange-Amber', primary: '#f97316', accent: '#f59e0b' },
                  { name: 'Indigo-Violet', primary: '#6366f1', accent: '#8b5cf6' },
                ].map((theme) => (
                  <button
                    key={theme.name}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-primary-500/30 transition-all w-full md:w-auto"
                    style={{ background: `linear-gradient(135deg, ${theme.primary}20, ${theme.accent}20)` }}
                  >
                    <div className="w-6 h-6 rounded-full" style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})` }} />
                    <span className="text-sm text-dark-300">{theme.name}</span>
                  </button>
                ))}
              </div>
            </div>
            <Input
              label="Custom Favicon URL"
              name="favicon"
              value={settings.favicon}
              onChange={handleChange}
              placeholder="/favicon.ico"
            />
          </div>
          <Button onClick={() => handleSave('Appearance Settings')} isLoading={isSaving}>
            <Save className="w-4 h-4" />
            Save Appearance Settings
          </Button>
        </Card>
      </motion.div>

      {/* Deployment Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <Card className="glass-card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-yellow-500/20 flex items-center justify-center">
              <Bell className="w-5 h-5 text-yellow-400" />
            </div>
            <h2 className="text-xl font-semibold text-white">Deployment Information</h2>
          </div>
          <div className="space-y-4 text-dark-400">
            <h3 className="font-semibold text-white">Environment Variables Required</h3>
            <div className="bg-dark-900/50 p-4 rounded-xl font-mono text-sm overflow-x-auto">
              {`# Database
DATABASE_URL="file:./dev.db"

# Authentication
JWT_SECRET="your-super-secret-jwt-key-min-32-chars"
MAGIC_LINK_SECRET="your-magic-link-secret-min-32-chars"
NEXT_PUBLIC_APP_URL="https://yourdomain.com"

# Email (Resend)
RESEND_API_KEY="re_XXXXXXXXXXXXXXXXXXXXXXXX"
EMAIL_FROM="Your Name <onboarding@resend.dev>"
ADMIN_EMAIL="your-email@example.com"

# Cloudinary
CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your-cloud-name"
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET="portfolio_uploads"`}
            </div>
            <h3 className="font-semibold text-white mt-6">Deployment Platforms</h3>
            <ul className="list-disc list-inside space-y-2">
              <li><strong>Vercel (Recommended):</strong> Connect GitHub repo, add env vars, deploy automatically</li>
              <li><strong>Netlify:</strong> Similar to Vercel, great for static exports</li>
              <li><strong>Docker:</strong> Use the included Dockerfile for containerized deployment</li>
            </ul>
          </div>
        </Card>
      </motion.div>
    </div>
  )
}