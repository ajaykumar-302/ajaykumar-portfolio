'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, Loader2, Award, Globe, Download, Eye, Sparkles, Calendar } from 'lucide-react'
import { Button, Input, Badge } from '@/components/ui'
import { Card } from '@/components/ui'
import toast from 'react-hot-toast'

interface Certificate {
  id: string
  title: string
  issuer: string
  issueDate: string
  category: string
  imageUrl: string
  pdfUrl: string
  credentialUrl: string
  isPublished: boolean
  order: number
}

const categoryConfig = {
  ONLINE_CERTIFICATION: { label: 'Online Certification', icon: Globe, color: 'text-blue-400', bg: 'bg-blue-500/20' },
  TECHNICAL_WORKSHOP: { label: 'Technical Workshop', icon: Award, color: 'text-purple-400', bg: 'bg-purple-500/20' },
  HACKATHON: { label: 'Hackathon', icon: Award, color: 'text-orange-400', bg: 'bg-orange-500/20' },
  COLLEGE_ACHIEVEMENT: { label: 'College Achievement', icon: Award, color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
  COMPETITION: { label: 'Competition', icon: Award, color: 'text-red-400', bg: 'bg-red-500/20' },
  INTERNSHIP: { label: 'Internship', icon: Award, color: 'text-green-400', bg: 'bg-green-500/20' },
}

export default function CertificationsPage() {
  const [certificates, setCertificates] = useState<Certificate[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState<string | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [editingCert, setEditingCert] = useState<Certificate | null>(null)
  const [formData, setFormData] = useState({
    title: '',
    issuer: '',
    issueDate: '',
    category: 'ONLINE_CERTIFICATION',
    imageUrl: '',
    pdfUrl: '',
    credentialUrl: '',
    isPublished: true,
  })

  const fetchCertificates = async () => {
    try {
      const res = await fetch('/api/admin/certifications')
      const data = await res.json()
      if (data.certificates) setCertificates(data.certificates)
    } catch (error) {
      toast.error('Failed to load certificates')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchCertificates()
  }, [])

  const handleOpenModal = (cert?: Certificate) => {
    if (cert) {
      setEditingCert(cert)
      setFormData({
        title: cert.title,
        issuer: cert.issuer,
        issueDate: cert.issueDate.split('T')[0],
        category: cert.category,
        imageUrl: cert.imageUrl,
        pdfUrl: cert.pdfUrl,
        credentialUrl: cert.credentialUrl,
        isPublished: cert.isPublished,
      })
    } else {
      setEditingCert(null)
      setFormData({
        title: '',
        issuer: '',
        issueDate: new Date().toISOString().split('T')[0],
        category: 'ONLINE_CERTIFICATION',
        imageUrl: '',
        pdfUrl: '',
        credentialUrl: '',
        isPublished: true,
      })
    }
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setEditingCert(null)
    setFormData({
      title: '',
      issuer: '',
      issueDate: new Date().toISOString().split('T')[0],
      category: 'ONLINE_CERTIFICATION',
      imageUrl: '',
      pdfUrl: '',
      credentialUrl: '',
      isPublished: true,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const id = editingCert?.id || 'new'
    setIsSaving(id)

    try {
      const url = editingCert ? `/api/admin/certifications/${editingCert.id}` : '/api/admin/certifications'
      const method = editingCert ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (!res.ok) throw new Error(data.error || 'Failed to save')

      toast.success(editingCert ? 'Certificate updated!' : 'Certificate added!')
      handleCloseModal()
      fetchCertificates()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to save')
    } finally {
      setIsSaving(null)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this certificate?')) return
    try {
      const res = await fetch(`/api/admin/certifications/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed to delete')
      toast.success('Deleted!')
      fetchCertificates()
    } catch (error) {
      toast.error('Failed to delete')
    }
  }

  const formatDate = (date: string) => new Date(date).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })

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
            Certifications Management
          </h1>
          <p className="text-dark-400 mt-2">Manage your certifications, workshops, and achievements</p>
        </div>
        <Button onClick={() => handleOpenModal()}>
          <Plus className="w-4 h-4" />
          Add Certificate
        </Button>
      </motion.div>

      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          {certificates.length > 0 ? (
            <div className="space-y-4">
              {certificates.map((cert) => {
                const config = categoryConfig[cert.category as keyof typeof categoryConfig] || categoryConfig.ONLINE_CERTIFICATION
                return (
                  <motion.div
                    key={cert.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <Card className="glass-card p-5">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-4 flex-1 min-w-0">
                          <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', config.bg)}>
                            <config.icon className={cn('w-6 h-6', config.color)} />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold text-white truncate">{cert.title}</h3>
                              <Badge variant="outline" size="sm" className={cn(config.bg.replace('bg-', 'bg-'))}>
                                <config.icon className="w-3 h-3" />
                                {config.label}
                              </Badge>
                              {cert.isPublished && <Badge variant="primary" size="sm">Published</Badge>}
                              {!cert.isPublished && <Badge variant="outline" size="sm">Draft</Badge>}
                            </div>
                            <p className="text-dark-400 text-sm truncate">{cert.issuer}</p>
                            <div className="flex items-center gap-4 mt-1 text-xs text-dark-500">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {formatDate(cert.issueDate)}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          {cert.credentialUrl && (
                            <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer" className="text-dark-400 hover:text-blue-400 p-2" title="Verify">
                              <Globe className="w-4 h-4" />
                            </a>
                          )}
                          {cert.pdfUrl && (
                            <a href={cert.pdfUrl} target="_blank" rel="noopener noreferrer" className="text-dark-400 hover:text-green-400 p-2" title="Download PDF">
                              <Download className="w-4 h-4" />
                            </a>
                          )}
                          <Button variant="ghost" size="sm" onClick={() => handleOpenModal(cert)}>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDelete(cert.id)}>
                            <Trash2 className="w-4 h-4 text-red-400" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                )
              })}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <Card className="glass-card max-w-md mx-auto p-8">
                <Award className="w-12 h-12 text-dark-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">No certificates yet</h3>
                <p className="text-dark-400 mb-6">Add your first certification or achievement</p>
                <Button onClick={() => handleOpenModal()}>
                  <Plus className="w-4 h-4" />
                  Add Certificate
                </Button>
              </Card>
            </motion.div>
          )}
        </>
      )}

      {/* Modal */}
      {showModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={handleCloseModal}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="glass-card w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white">
                {editingCert ? 'Edit Certificate' : 'Add New Certificate'}
              </h2>
              <button onClick={handleCloseModal} className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-dark-400 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input label="Certificate Title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
              <Input label="Issuing Organization" value={formData.issuer} onChange={(e) => setFormData({ ...formData, issuer: e.target.value })} required />

              <div className="grid md:grid-cols-2 gap-4">
                <Input label="Issue Date" type="date" value={formData.issueDate} onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })} required />
                <div>
                  <label className="label">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="input appearance-none"
                  >
                    <option value="ONLINE_CERTIFICATION">Online Certification</option>
                    <option value="TECHNICAL_WORKSHOP">Technical Workshop</option>
                    <option value="HACKATHON">Hackathon</option>
                    <option value="COLLEGE_ACHIEVEMENT">College Achievement</option>
                    <option value="COMPETITION">Competition</option>
                    <option value="INTERNSHIP">Internship</option>
                  </select>
                </div>
              </div>

              <Input label="Certificate Image URL" value={formData.imageUrl} onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })} placeholder="https://example.com/cert.jpg" />
              <Input label="PDF Download URL" value={formData.pdfUrl} onChange={(e) => setFormData({ ...formData, pdfUrl: e.target.value })} placeholder="https://example.com/cert.pdf" />
              <Input label="Credential Verification URL" value={formData.credentialUrl} onChange={(e) => setFormData({ ...formData, credentialUrl: e.target.value })} placeholder="https://credly.com/..." />

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isPublished"
                  checked={formData.isPublished}
                  onChange={(e) => setFormData({ ...formData, isPublished: e.target.checked })}
                  className="w-4 h-4 rounded border-white/20 bg-white/5 accent-primary-500"
                />
                <label htmlFor="isPublished" className="text-sm text-dark-300">Published (visible on site)</label>
              </div>

              <div className="flex gap-3 pt-4">
                <Button variant="ghost" type="button" onClick={handleCloseModal} className="flex-1">Cancel</Button>
                <Button type="submit" isLoading={isSaving === (editingCert?.id || 'new')} className="flex-1">
                  {editingCert ? 'Update' : 'Add'} Certificate
                </Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}

// Need to import cn
import { cn } from '@/lib/utils'