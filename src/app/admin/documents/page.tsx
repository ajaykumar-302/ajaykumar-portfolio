'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, Loader2, FileText, GraduationCap, Briefcase, Award, FolderOpen, Shield, Eye, Download, Globe, Sparkles } from 'lucide-react'
import { Button, Input, Badge } from '@/components/ui'
import { Card } from '@/components/ui'
import toast from 'react-hot-toast'

interface Document {
  id: string
  title: string
  category: string
  fileUrl: string
  fileType: string
  fileSize: number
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

const formatFileSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

const formatDate = (date: string) => new Date(date).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<Document[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState<string | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [editingDoc, setEditingDoc] = useState<Document | null>(null)
  const [formData, setFormData] = useState({
    title: '',
    category: 'RESUME',
    fileUrl: '',
    fileType: 'pdf',
    fileSize: 0,
    isPublic: false,
  })

  const fetchDocuments = async () => {
    try {
      const res = await fetch('/api/admin/documents')
      const data = await res.json()
      if (data.documents) setDocuments(data.documents)
    } catch (error) {
      toast.error('Failed to load documents')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchDocuments()
  }, [])

  const handleOpenModal = (doc?: Document) => {
    if (doc) {
      setEditingDoc(doc)
      setFormData({
        title: doc.title,
        category: doc.category,
        fileUrl: doc.fileUrl,
        fileType: doc.fileType,
        fileSize: doc.fileSize,
        isPublic: doc.isPublic,
      })
    } else {
      setEditingDoc(null)
      setFormData({
        title: '',
        category: 'RESUME',
        fileUrl: '',
        fileType: 'pdf',
        fileSize: 0,
        isPublic: false,
      })
    }
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setEditingDoc(null)
    setFormData({
      title: '',
      category: 'RESUME',
      fileUrl: '',
      fileType: 'pdf',
      fileSize: 0,
      isPublic: false,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const id = editingDoc?.id || 'new'
    setIsSaving(id)

    try {
      const url = editingDoc ? `/api/admin/documents/${editingDoc.id}` : '/api/admin/documents'
      const method = editingDoc ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (!res.ok) throw new Error(data.error || 'Failed to save')

      toast.success(editingDoc ? 'Document updated!' : 'Document added!')
      handleCloseModal()
      fetchDocuments()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to save')
    } finally {
      setIsSaving(null)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this document?')) return
    try {
      const res = await fetch(`/api/admin/documents/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed to delete')
      toast.success('Deleted!')
      fetchDocuments()
    } catch (error) {
      toast.error('Failed to delete')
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
            Documents Management
          </h1>
          <p className="text-dark-400 mt-2">Manage resume, certificates, and other downloadable documents</p>
        </div>
        <Button onClick={() => handleOpenModal()}>
          <Plus className="w-4 h-4" />
          Add Document
        </Button>
      </motion.div>

      {/* Privacy Notice */}
      <Card className="glass-card border-amber-500/30 p-4">
        <div className="flex items-start gap-3">
          <Shield className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
          <div className="text-sm text-dark-300">
            <span className="font-semibold text-amber-400">Privacy Notice: </span>
            Only documents marked as <span className="font-medium">Public</span> will be visible and downloadable on your public portfolio.
            Sensitive documents (academic certificates, personal IDs, etc.) should be kept private.
          </div>
        </div>
      </Card>

      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          {documents.length > 0 ? (
            <div className="space-y-4">
              {documents.map((doc) => {
                const config = categoryConfig[doc.category as keyof typeof categoryConfig] || categoryConfig.OTHER
                return (
                  <motion.div
                    key={doc.id}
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
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="font-semibold text-white truncate">{doc.title}</h3>
                              <Badge variant="outline" size="sm" className={cn(config.bg.replace('bg-', 'bg-'))}>
                                <config.icon className="w-3 h-3" />
                                {config.label}
                              </Badge>
                              {doc.isPublic && <Badge variant="primary" size="sm">Public</Badge>}
                              {!doc.isPublic && <Badge variant="outline" size="sm">Private</Badge>}
                            </div>
                            <p className="text-dark-400 text-sm mt-1">
                              {doc.fileType.toUpperCase()} • {formatFileSize(doc.fileSize)} • Uploaded {formatDate(doc.uploadedAt)}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          {doc.fileUrl && (
                            <>
                              <a href={doc.fileUrl} target="_blank" rel="noopener noreferrer" className="text-dark-400 hover:text-green-400 p-2" title="Download">
                                <Download className="w-4 h-4" />
                              </a>
                              <a href={doc.fileUrl} target="_blank" rel="noopener noreferrer" className="text-dark-400 hover:text-blue-400 p-2" title="View">
                                <Eye className="w-4 h-4" />
                              </a>
                            </>
                          )}
                          <Button variant="ghost" size="sm" onClick={() => handleOpenModal(doc)}>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDelete(doc.id)}>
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
                <FileText className="w-12 h-12 text-dark-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">No documents yet</h3>
                <p className="text-dark-400 mb-6">Upload your first document</p>
                <Button onClick={() => handleOpenModal()}>
                  <Plus className="w-4 h-4" />
                  Add Document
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
                {editingDoc ? 'Edit Document' : 'Add New Document'}
              </h2>
              <button onClick={handleCloseModal} className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-dark-400 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input label="Document Title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="label">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="input appearance-none"
                  >
                    <option value="RESUME">Resume/CV</option>
                    <option value="ACADEMIC_CERTIFICATE">Academic Certificate</option>
                    <option value="INTERNSHIP_CERTIFICATE">Internship Certificate</option>
                    <option value="WORKSHOP_CERTIFICATE">Workshop Certificate</option>
                    <option value="ACHIEVEMENT">Achievement</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>
                <Input label="File Type" value={formData.fileType} onChange={(e) => setFormData({ ...formData, fileType: e.target.value })} placeholder="pdf, jpg, png" />
              </div>

              <Input label="File URL" value={formData.fileUrl} onChange={(e) => setFormData({ ...formData, fileUrl: e.target.value })} placeholder="https://cloudinary.com/... or /uploads/..." required />

              <div className="grid md:grid-cols-2 gap-4">
                <Input label="File Size (bytes)" type="number" value={formData.fileSize} onChange={(e) => setFormData({ ...formData, fileSize: parseInt(e.target.value) || 0 })} placeholder="245760" />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isPublic"
                  checked={formData.isPublic}
                  onChange={(e) => setFormData({ ...formData, isPublic: e.target.checked })}
                  className="w-4 h-4 rounded border-white/20 bg-white/5 accent-primary-500"
                />
                <label htmlFor="isPublic" className="text-sm text-dark-300">
                  Make public (visible and downloadable on portfolio)
                </label>
              </div>

              <div className="flex gap-3 pt-4">
                <Button variant="ghost" type="button" onClick={handleCloseModal} className="flex-1">Cancel</Button>
                <Button type="submit" isLoading={isSaving === (editingDoc?.id || 'new')} className="flex-1">
                  {editingDoc ? 'Update' : 'Add'} Document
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