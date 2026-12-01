'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  User,
  GraduationCap,
  Code2,
  FolderKanban,
  Award,
  Briefcase,
  FileText,
  Settings,
  Sparkles,
  ArrowRight,
  Users,
  Eye,
  Plus,
} from 'lucide-react'
import { Card } from '@/components/ui'
import { formatDate, cn } from '@/lib/utils'

const stats = [
  { label: 'Profile Views', value: '1,234', change: '+12%', icon: Eye, color: 'text-blue-400', bg: 'bg-blue-500/20' },
  { label: 'Projects', value: '3', change: '+1', icon: FolderKanban, color: 'text-purple-400', bg: 'bg-purple-500/20' },
  { label: 'Certifications', value: '5', change: '+2', icon: Award, color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
  { label: 'Contact Messages', value: '7', change: '+3', icon: Users, color: 'text-green-400', bg: 'bg-green-500/20' },
]

const quickActions = [
  { href: '/admin/profile', label: 'Update Profile', icon: User, description: 'Edit your personal information', color: 'text-blue-400', bg: 'bg-blue-500/20' },
  { href: '/admin/projects', label: 'Add Project', icon: Plus, description: 'Showcase your latest work', color: 'text-purple-400', bg: 'bg-purple-500/20' },
  { href: '/admin/certifications', label: 'Upload Certificate', icon: Award, description: 'Add new certifications', color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
  { href: '/admin/skills', label: 'Manage Skills', icon: Code2, description: 'Update technical skills', color: 'text-green-400', bg: 'bg-green-500/20' },
  { href: '/admin/education', label: 'Edit Education', icon: GraduationCap, description: 'Update academic background', color: 'text-orange-400', bg: 'bg-orange-500/20' },
  { href: '/admin/documents', label: 'Upload Documents', icon: FileText, description: 'Manage resume & certificates', color: 'text-pink-400', bg: 'bg-pink-500/20' },
]

const sections = [
  { href: '/admin/profile', label: 'Profile', icon: User, count: 1, description: 'Personal info, bio, contact details' },
  { href: '/admin/education', label: 'Education', icon: GraduationCap, count: 3, description: 'Degrees, institutions, achievements' },
  { href: '/admin/skills', label: 'Skills', icon: Code2, count: 13, description: 'Programming, technical, tools' },
  { href: '/admin/projects', label: 'Projects', icon: FolderKanban, count: 1, description: 'Portfolio projects with details' },
  { href: '/admin/certifications', label: 'Certifications', icon: Award, count: 4, description: 'Online certs, workshops, hackathons' },
  { href: '/admin/experience', label: 'Experience', icon: Briefcase, count: 4, description: 'Internships, events, leadership' },
  { href: '/admin/documents', label: 'Documents', icon: FileText, count: 3, description: 'Resume, certificates, downloads' },
  { href: '/admin/settings', label: 'Settings', icon: Settings, count: 0, description: 'Site configuration, SEO, analytics' },
]

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6"
      >
        <div>
          <h1 className="text-3xl font-display font-bold text-white flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </span>
            Admin Dashboard
          </h1>
          <p className="text-dark-400 mt-2">Manage your portfolio content and settings</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/" target="_blank" className="btn-secondary">
            <Eye className="w-4 h-4" />
            View Live Site
          </Link>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 + index * 0.05 }}
          >
            <Card className="glass-card p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-dark-400 mb-1">{stat.label}</p>
                  <p className="text-3xl font-display font-bold text-white">{stat.value}</p>
                </div>
                <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', stat.bg)}>
                  <stat.icon className={cn('w-6 h-6', stat.color)} />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1 text-sm">
                <span className="text-green-400 font-medium">{stat.change}</span>
                <span className="text-dark-500">vs last month</span>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <h2 className="text-xl font-semibold text-white mb-4">Quick Actions</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickActions.map((action, index) => (
            <motion.div
              key={action.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 + index * 0.05 }}
            >
              <Link href={action.href}>
                <Card className="glass-card card-hover p-5 group">
                  <div className="flex items-start justify-between">
                    <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', action.bg)}>
                      <action.icon className={cn('w-6 h-6', action.color)} />
                    </div>
                    <ArrowRight className="w-5 h-5 text-dark-500 group-hover:text-primary-400 transition-colors" />
                  </div>
                  <h3 className="mt-4 font-semibold text-white">{action.label}</h3>
                  <p className="text-sm text-dark-400 mt-1">{action.description}</p>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Content Sections */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-white">Content Management</h2>
          <span className="text-sm text-dark-400">{sections.length} sections</span>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {sections.map((section, index) => (
            <motion.div
              key={section.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
            >
              <Link href={section.href}>
                <Card className="glass-card card-hover p-5 group">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-dark-400 group-hover:text-primary-400 transition-colors">
                      <section.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-white">{section.label}</h3>
                      <p className="text-xs text-dark-400">{section.count} items</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-dark-500 group-hover:text-primary-400 transition-colors" />
                  </div>
                  <p className="text-sm text-dark-500">{section.description}</p>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card className="glass-card">
          <div className="p-6 border-b border-white/10">
            <h2 className="text-xl font-semibold text-white">Recent Activity</h2>
          </div>
          <div className="divide-y divide-white/10">
            {[
              { action: 'Updated profile information', time: '2 hours ago', icon: User, color: 'text-blue-400' },
              { action: 'Added new project: MathruRaksha', time: '1 day ago', icon: FolderKanban, color: 'text-purple-400' },
              { action: 'Uploaded TensorFlow certificate', time: '3 days ago', icon: Award, color: 'text-yellow-400' },
              { action: 'Updated skills: Added PyTorch', time: '1 week ago', icon: Code2, color: 'text-green-400' },
              { action: 'Received new contact message', time: '2 days ago', icon: Users, color: 'text-red-400' },
            ].map((activity, index) => (
              <div key={index} className="p-6 flex items-center gap-4">
                <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center bg-white/5', activity.color)}>
                  <activity.icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-medium">{activity.action}</p>
                  <p className="text-sm text-dark-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  )
}