'use client'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import { FileText, Download, Eye, GraduationCap, Briefcase, Award, FolderOpen, Shield, Search } from 'lucide-react'
import { Card, Badge } from '@/components/ui'
import { formatDate, formatYear } from '@/lib/utils'
import { useState } from 'react'

interface Document {
  id: string
  title: string
  category: 'RESUME' | 'ACADEMIC_CERTIFICATE' | 'INTERNSHIP_CERTIFICATE' | 'WORKSHOP_CERTIFICATE' | 'ACHIEVEMENT' | 'OTHER'
  fileUrl: string
  fileType: string
  fileSize?: number
  isPublic: boolean
  uploadedAt: string
}

const categoryConfig = {
  RESUME: { label: 'Resume/CV', icon: FileText, color: 'text-primary-400', bg: 'bg-primary-500/20' },
  ACADEMIC_CERTIFICATE: { label: 'Academic Certificate', icon: GraduationCap, color: 'text-blue-400', bg: 'bg-blue-500/20' },
  INTERNSHIP_CERTIFICATE: { label: 'Internship Certificate', icon: Briefcase, color: 'text-green-400', bg: 'bg-green-500/20' },
  WORKSHOP_CERTIFICATE: { label: 'Workshop Certificate', icon: Award, color: 'text-purple-400', bg: 'bg-purple-500/20' },
  ACHIEVEMENT: { label: 'Achievement', icon: Award, color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
  OTHER: { label: 'Other', icon: FolderOpen, color: 'text-gray-400', bg: 'bg-gray-500/20' },
}

const defaultDocuments: Document[] = [
  {
    id: '1',
    title: 'Ajay Kumar - Resume (2024)',
    category: 'RESUME',
    fileUrl: '',
    fileType: 'pdf',
    fileSize: 245760,
    isPublic: true,
    uploadedAt: '2024-01-15',
  },
  {
    id: '2',
    title: 'B.Tech Provisional Certificate',
    category: 'ACADEMIC_CERTIFICATE',
    fileUrl: '',
    fileType: 'pdf',
    fileSize: 512000,
    isPublic: false,
    uploadedAt: '2024-06-01',
  },
  {
    id: '3',
    title: 'AI Research Internship Certificate',
    category: 'INTERNSHIP_CERTIFICATE',
    fileUrl: '',
    fileType: 'pdf',
    fileSize: 389120,
    isPublic: true,
    uploadedAt: '2024-09-01',
  },
]

export function Documents({ documents = defaultDocuments, resumeUrl }: { documents?: Document[]; resumeUrl?: string }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const categories = ['all', ...Object.keys(categoryConfig)] as const

  const publicDocs = documents.filter((d) => d.isPublic)
  const filteredDocs = publicDocs.filter((doc) => {
    const matchesCategory = selectedCategory === 'all' || doc.category === selectedCategory
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.category.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const sortedDocs = [...filteredDocs].sort(
    (a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
  )

  const resumeDoc = documents.find((d) => d.category === 'RESUME' && d.isPublic)

  return (
    <section id="documents" className="section relative">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-green-500/5 rounded-full blur-3xl" />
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
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 text-green-400 text-sm font-medium mb-4">
            <FolderOpen className="w-4 h-4" />
            Documents & Downloads
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-4">
            Available Documents
          </h2>
          <p className="text-lg text-dark-400 leading-relaxed">
            Publicly accessible documents for download and verification
          </p>
        </motion.div>

        {/* Resume Download Button */}
        {(resumeDoc || resumeUrl) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-12"
          >
            <div className="max-w-xl mx-auto">
              <Card className="gradient-border glass-card p-6">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-primary-500/20 flex items-center justify-center">
                      <FileText className="w-8 h-8 text-primary-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white">Resume / CV</h3>
                      <p className="text-sm text-dark-400">Latest version — Updated {resumeDoc ? formatDate(resumeDoc.uploadedAt) : 'Recently'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {resumeDoc?.fileUrl && (
                      <a
                        href={resumeDoc.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                      >
                        <Download className="w-4 h-4" />
                        Download Resume
                      </a>
                    )}
                    {resumeUrl && !resumeDoc?.fileUrl && (
                      <a
                        href={resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                      >
                        <Download className="w-4 h-4" />
                        Download Resume
                      </a>
                    )}
                    <button className="btn-secondary">
                      <Eye className="w-4 h-4" />
                      View Online
                    </button>
                  </div>
                </div>
              </Card>
            </div>
          </motion.div>
        )}

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 mb-8"
        >
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500" />
            <input
              type="text"
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input pl-12"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/25'
                    : 'bg-white/5 text-dark-300 border border-white/10 hover:border-green-500/30 hover:text-white'
                }`}
              >
                {cat === 'all' ? 'All' : categoryConfig[cat as keyof typeof categoryConfig].label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Documents Grid */}
        {sortedDocs.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedDocs.map((doc, index) => (
              <DocumentCard key={doc.id} doc={doc} index={index} />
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
                <FolderOpen className="w-12 h-12 text-dark-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">No public documents</h3>
                <p className="text-dark-400">Documents marked as public will appear here</p>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Private Documents Notice */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12"
        >
          <Card className="glass-card border-amber-500/30">
            <div className="p-6">
              <div className="flex items-start gap-4">
                <Shield className="w-6 h-6 text-amber-400 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-white mb-2">Private Documents</h3>
                  <p className="text-dark-400 text-sm">
                    Some documents are kept private and only accessible through the admin dashboard.
                    You can manage document visibility (public/private) in the admin panel.
                    <br />
                    <span className="text-amber-400">Never expose sensitive personal documents publicly.</span>
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Admin Placeholder */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8"
        >
          <Card className="glass-card border-dashed border-green-500/30">
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-2xl bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                <FolderOpen className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Manage Documents</h3>
              <p className="text-dark-400 mb-6 max-w-md mx-auto">
                Upload, organize, and control visibility of your resume, certificates, and other documents through the admin dashboard.
              </p>
              <span className="text-sm text-green-400">Admin access required</span>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}

function DocumentCard({ doc, index }: { doc: Document; index: number }) {
  const config = categoryConfig[doc.category]
  const fileSize = doc.fileSize ? formatFileSize(doc.fileSize) : 'Unknown size'

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Card className="glass-card card-hover h-full flex flex-col">
        <div className="p-5 flex-1 flex flex-col">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: config.bg }}>
              <config.icon className="w-6 h-6" style={{ color: config.color.replace('text-', '') }} />
            </div>
            <Badge variant="outline" className={cn('gap-1', config.bg.replace('bg-', 'bg-'))}>
              <config.icon className="w-3 h-3" />
              {config.label}
            </Badge>
          </div>

          {/* Title */}
          <h3 className="font-semibold text-white mb-2 line-clamp-2 flex-1">{doc.title}</h3>

          {/* Meta */}
          <div className="space-y-2 text-sm text-dark-400 mb-4">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              <span>{doc.fileType.toUpperCase()}</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              <span>{fileSize}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4" />
              <span>Uploaded {formatDate(doc.uploadedAt)}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 mt-auto pt-4 border-t border-white/10">
            {doc.fileUrl && (
              <a
                href={doc.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 text-sm text-dark-400 hover:text-green-400 transition-colors px-3 py-2 rounded-lg border border-white/10 hover:border-green-500/30"
              >
                <Download className="w-4 h-4" />
                Download
              </a>
            )}
            {doc.fileUrl && (
              <button className="flex-1 flex items-center justify-center gap-1.5 text-sm text-dark-400 hover:text-primary-400 transition-colors px-3 py-2 rounded-lg border border-white/10 hover:border-primary-500/30">
                <Eye className="w-4 h-4" />
                View
              </button>
            )}
            {!doc.fileUrl && (
              <span className="text-xs text-dark-500 px-3 py-2">File not uploaded</span>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  )
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}