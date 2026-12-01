'use client'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import { FileText, Download, Eye, Award, Calendar, Globe, Code2, Users, Trophy, Building2 } from 'lucide-react'
import { Card, Badge } from '@/components/ui'
import { formatDate } from '@/lib/utils'
import { useState } from 'react'

interface Certificate {
  id: string
  title: string
  issuer: string
  issueDate: string
  category: 'ONLINE_CERTIFICATION' | 'TECHNICAL_WORKSHOP' | 'HACKATHON' | 'COLLEGE_ACHIEVEMENT' | 'COMPETITION' | 'INTERNSHIP'
  imageUrl?: string
  pdfUrl?: string
  credentialUrl?: string
}

const categoryConfig = {
  ONLINE_CERTIFICATION: { label: 'Online Certification', icon: Globe, color: 'text-blue-400', bg: 'bg-blue-500/20' },
  TECHNICAL_WORKSHOP: { label: 'Technical Workshop', icon: Code2, color: 'text-purple-400', bg: 'bg-purple-500/20' },
  HACKATHON: { label: 'Hackathon', icon: Trophy, color: 'text-orange-400', bg: 'bg-orange-500/20' },
  COLLEGE_ACHIEVEMENT: { label: 'College Achievement', icon: Award, color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
  COMPETITION: { label: 'Competition', icon: Trophy, color: 'text-red-400', bg: 'bg-red-500/20' },
  INTERNSHIP: { label: 'Internship', icon: Building2, color: 'text-green-400', bg: 'bg-green-500/20' },
}

const defaultCertificates: Certificate[] = [
  {
    id: '1',
    title: 'Machine Learning Specialization',
    issuer: 'DeepLearning.AI / Coursera',
    issueDate: '2024-06-15',
    category: 'ONLINE_CERTIFICATION',
    credentialUrl: '',
  },
  {
    id: '2',
    title: 'TensorFlow Developer Certificate',
    issuer: 'TensorFlow / Google',
    issueDate: '2024-08-20',
    category: 'ONLINE_CERTIFICATION',
    credentialUrl: '',
  },
  {
    id: '3',
    title: 'AI for Healthcare Workshop',
    issuer: 'LBRCE AI Club',
    issueDate: '2024-03-10',
    category: 'TECHNICAL_WORKSHOP',
  },
  {
    id: '4',
    title: 'Smart India Hackathon 2024 - Finalist',
    issuer: 'Ministry of Education, India',
    issueDate: '2024-09-15',
    category: 'HACKATHON',
  },
]

export function Certifications({ certificates = defaultCertificates }: { certificates?: Certificate[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null)

  const categories = ['all', ...Object.keys(categoryConfig)] as const

  const filteredCerts = selectedCategory === 'all'
    ? certificates
    : certificates.filter((c) => c.category === selectedCategory)

  const sortedCerts = [...filteredCerts].sort(
    (a, b) => new Date(b.issueDate).getTime() - new Date(a.issueDate).getTime()
  )

  return (
    <section id="certifications" className="section relative">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 text-yellow-400 text-sm font-medium mb-4">
            <Award className="w-4 h-4" />
            Certifications & Achievements
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-4">
            Recognitions & Credentials
          </h2>
          <p className="text-lg text-dark-400 leading-relaxed">
            Continuous learning validated by industry leaders
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg shadow-yellow-500/25'
                  : 'bg-white/5 text-dark-300 border border-white/10 hover:border-yellow-500/30 hover:text-white'
              }`}
            >
              {cat === 'all' ? 'All' : categoryConfig[cat as keyof typeof categoryConfig].label}
            </button>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {Object.entries(categoryConfig).map(([key, config]) => {
            const count = certificates.filter((c) => c.category === key).length
            return (
              <Card key={key} className="glass-card text-center p-4">
                <config.icon className={cn('w-6 h-6 mx-auto mb-2', config.color)} />
                <div className="text-2xl font-display font-bold gradient-text">{count}</div>
                <div className="text-xs text-dark-400">{config.label}</div>
              </Card>
            )
          })}
        </motion.div>

        {/* Certificates Grid */}
        {sortedCerts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedCerts.map((cert, index) => (
              <CertificateCard
                key={cert.id}
                cert={cert}
                index={index}
                onClick={() => setSelectedCert(cert)}
              />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <Card className="glass-card max-w-md mx-auto">
              <div className="text-center py-8">
                <Award className="w-12 h-12 text-dark-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">No certificates found</h3>
                <p className="text-dark-400">Add certificates via the admin dashboard</p>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Add Certificate Placeholder */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12"
        >
          <Card className="glass-card border-dashed border-yellow-500/30">
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-2xl bg-yellow-500/20 flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-yellow-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Add Certificates</h3>
              <p className="text-dark-400 mb-6 max-w-md mx-auto">
                Upload your certificates (PDF, JPG, PNG) through the admin dashboard. They will appear here automatically with download and preview options.
              </p>
              <span className="text-sm text-yellow-400">Admin access required</span>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Certificate Modal */}
      {selectedCert && (
        <CertificateModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
      )}
    </section>
  )
}

function CertificateCard({ cert, index, onClick }: { cert: Certificate; index: number; onClick: () => void }) {
  const config = categoryConfig[cert.category]

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Card className="glass-card card-hover h-full flex flex-col cursor-pointer" onClick={onClick}>
        {/* Image/Preview */}
        <div className="relative h-48 overflow-hidden">
          {cert.imageUrl ? (
            <img
              src={cert.imageUrl}
              alt={cert.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary-900/30 to-accent-900/30 flex items-center justify-center">
              <div className="text-center p-8">
                <config.icon className={cn('w-12 h-12 mx-auto mb-3', config.color)} />
                <p className="text-dark-500">Certificate Preview</p>
                <p className="text-dark-600 text-xs mt-1">Upload via Admin Dashboard</p>
              </div>
            </div>
          )}
          <div className="absolute top-3 left-3">
            <Badge variant="outline" className={cn('gap-1', config.bg.replace('bg-', 'bg-'))}>
              <config.icon className="w-3 h-3" />
              {config.label}
            </Badge>
          </div>
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="w-9 h-9 rounded-xl bg-white/10 backdrop-blur text-white hover:bg-white/20 flex items-center justify-center">
              <Eye className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex-1 flex flex-col">
          <h3 className="font-semibold text-white mb-1 line-clamp-2">{cert.title}</h3>
          <p className="text-sm text-dark-400 mb-2">{cert.issuer}</p>
          <div className="flex items-center gap-2 text-xs text-dark-500 mb-4">
            <Calendar className="w-3.5 h-3.5" />
            <span>{formatDate(cert.issueDate)}</span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 mt-auto pt-4 border-t border-white/10">
            {cert.credentialUrl && (
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 text-sm text-dark-400 hover:text-primary-400 transition-colors px-3 py-2 rounded-lg border border-white/10 hover:border-primary-500/30"
              >
                <Globe className="w-4 h-4" />
                Verify
              </a>
            )}
            {cert.pdfUrl && (
              <a
                href={cert.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 text-sm text-dark-400 hover:text-green-400 transition-colors px-3 py-2 rounded-lg border border-white/10 hover:border-green-500/30"
              >
                <Download className="w-4 h-4" />
                Download
              </a>
            )}
            {!cert.credentialUrl && !cert.pdfUrl && (
              <span className="text-xs text-dark-500 px-3 py-2">Upload files in Admin</span>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  )
}

function CertificateModal({ cert, onClose }: { cert: Certificate; onClose: () => void }) {
  const config = categoryConfig[cert.category]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="glass-card max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <Badge variant="outline" className={cn('mb-2', config.bg.replace('bg-', 'bg-'))}>
                <config.icon className="w-3 h-3" />
                {config.label}
              </Badge>
              <h2 id="cert-title" className="text-2xl font-bold text-white">{cert.title}</h2>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-dark-400 hover:text-white transition-colors"
              aria-label="Close"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Certificate Preview */}
          <div className="mb-6 rounded-xl overflow-hidden border border-white/10 bg-dark-900">
            {cert.imageUrl ? (
              <img src={cert.imageUrl} alt={cert.title} className="w-full" />
            ) : (
              <div className="aspect-[4/3] flex items-center justify-center">
                <div className="text-center p-8">
                  <config.icon className={cn('w-16 h-16 mx-auto mb-4', config.color)} />
                  <p className="text-dark-400">No preview image uploaded</p>
                  <p className="text-dark-500 text-sm mt-1">Upload a JPG/PNG via Admin Dashboard</p>
                </div>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="space-y-4 mb-6">
            <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl">
              <Award className="w-6 h-6 text-yellow-400" />
              <div>
                <p className="text-xs text-dark-500">Issuer</p>
                <p className="text-white font-medium">{cert.issuer}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl">
              <Calendar className="w-6 h-6 text-primary-400" />
              <div>
                <p className="text-xs text-dark-500">Issue Date</p>
                <p className="text-white font-medium">{formatDate(cert.issueDate)}</p>
              </div>
            </div>
            {cert.credentialUrl && (
              <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl">
                <Globe className="w-6 h-6 text-blue-400" />
                <div>
                  <p className="text-xs text-dark-500">Credential URL</p>
                  <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer" className="text-primary-400 hover:underline text-sm">
                    View Credential
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3">
            {cert.credentialUrl && (
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex-1 sm:flex-none"
              >
                <Globe className="w-4 h-4" />
                Verify Credential
              </a>
            )}
            {cert.pdfUrl && (
              <a
                href={cert.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex-1 sm:flex-none"
              >
                <Download className="w-4 h-4" />
                Download PDF
              </a>
            )}
            <button onClick={onClose} className="btn-ghost flex-1 sm:flex-none">
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}