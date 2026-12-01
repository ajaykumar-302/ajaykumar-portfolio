'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, Loader2, GraduationCap, Award, Calendar, MapPin, Sparkles } from 'lucide-react'
import { Button, Input, Textarea, Badge } from '@/components/ui'
import { Card } from '@/components/ui'
import toast from 'react-hot-toast'

interface Education {
  id: string
  degree: string
  institution: string
  location: string
  startYear: string
  endYear: string
  percentage: string
  cgpa: string
  achievements: string
  description: string
  order: number
}

export default function EducationPage() {
  const [education, setEducation] = useState<Education[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState<string | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [editingItem, setEditingItem] = useState<Education | null>(null)
  const [formData, setFormData] = useState({
    degree: '',
    institution: '',
    location: '',
    startYear: '',
    endYear: '',
    percentage: '',
    cgpa: '',
    achievements: '',
    description: '',
  })

  const fetchEducation = async () => {
    try {
      const res = await fetch('/api/admin/education')
      const data = await res.json()
      if (data.education) setEducation(data.education)
    } catch (error) {
      toast.error('Failed to load education')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchEducation()
  }, [])

  const handleOpenModal = (item?: Education) => {
    if (item) {
      setEditingItem(item)
      setFormData({ ...item })
    } else {
      setEditingItem(null)
      setFormData({ degree: '', institution: '', location: '', startYear: '', endYear: '', percentage: '', cgpa: '', achievements: '', description: '' })
    }
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setEditingItem(null)
    setFormData({ degree: '', institution: '', location: '', startYear: '', endYear: '', percentage: '', cgpa: '', achievements: '', description: '' })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const id = editingItem?.id || 'new'
    setIsSaving(id)

    try {
      const url = editingItem ? `/api/admin/education/${editingItem.id}` : '/api/admin/education'
      const method = editingItem ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (!res.ok) throw new Error(data.error || 'Failed to save')

      toast.success(editingItem ? 'Education updated!' : 'Education added!')
      handleCloseModal()
      fetchEducation()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to save')
    } finally {
      setIsSaving(null)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this education entry?')) return
    try {
      const res = await fetch(`/api/admin/education/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed to delete')
      toast.success('Deleted!')
      fetchEducation()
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
            Education Management
          </h1>
          <p className="text-dark-400 mt-2">Manage your academic background and achievements</p>
        </div>
        <Button onClick={() => handleOpenModal()}>
          <Plus className="w-4 h-4" />
          Add Education
        </Button>
      </motion.div>

      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          {education.length > 0 ? (
            <div className="space-y-4">
              {education.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="glass-card p-5">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center">
                          <GraduationCap className="w-6 h-6 text-primary-400" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-white">{item.degree}</h3>
                          <p className="text-dark-400 text-sm">{item.institution}</p>
                          <div className="flex items-center gap-4 mt-1 text-xs text-dark-500">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {item.startYear} — {item.endYear || 'Present'}
                            </span>
                            {item.location && (
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {item.location}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="sm" onClick={() => handleOpenModal(item)}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDelete(item.id)}>
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </Button>
                      </div>
                    </div>

                    {item.cgpa && (
                      <div className="mt-3 flex items-center gap-2 text-sm">
                        <Award className="w-4 h-4 text-green-400" />
                        <span className="text-green-300">CGPA: {item.cgpa}</span>
                      </div>
                    )}
                    {item.percentage && !item.cgpa && (
                      <div className="mt-3 flex items-center gap-2 text-sm">
                        <Award className="w-4 h-4 text-yellow-400" />
                        <span className="text-yellow-300">Percentage: {item.percentage}%</span>
                      </div>
                    )}
                    {item.achievements && (
                      <div className="mt-3 p-3 bg-white/5 rounded-xl border border-white/10">
                        <p className="text-sm text-dark-300 flex items-center gap-1">
                          <Award className="w-3.5 h-3.5 text-accent-400" />
                          {item.achievements}
                        </p>
                      </div>
                    )}
                    {item.description && (
                      <p className="mt-3 text-sm text-dark-400">{item.description}</p>
                    )}
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <Card className="glass-card max-w-md mx-auto p-8">
                <GraduationCap className="w-12 h-12 text-dark-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">No education entries</h3>
                <p className="text-dark-400 mb-6">Add your first education entry</p>
                <Button onClick={() => handleOpenModal()}>
                  <Plus className="w-4 h-4" />
                  Add Education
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
                {editingItem ? 'Edit Education' : 'Add Education'}
              </h2>
              <button onClick={handleCloseModal} className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-dark-400 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <Input label="Degree" value={formData.degree} onChange={(e) => setFormData({ ...formData, degree: e.target.value })} required />
                <Input label="Institution" value={formData.institution} onChange={(e) => setFormData({ ...formData, institution: e.target.value })} required />
              </div>
              <Input label="Location" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} />
              <div className="grid md:grid-cols-2 gap-4">
                <Input label="Start Year" value={formData.startYear} onChange={(e) => setFormData({ ...formData, startYear: e.target.value })} required />
                <Input label="End Year" value={formData.endYear} onChange={(e) => setFormData({ ...formData, endYear: e.target.value })} placeholder="Present" />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <Input label="CGPA" value={formData.cgpa} onChange={(e) => setFormData({ ...formData, cgpa: e.target.value })} placeholder="8.5" />
                <Input label="Percentage %" value={formData.percentage} onChange={(e) => setFormData({ ...formData, percentage: e.target.value })} placeholder="85" />
              </div>
              <Input label="Achievements" value={formData.achievements} onChange={(e) => setFormData({ ...formData, achievements: e.target.value })} placeholder="Dean's List, Awards, etc." />
              <Textarea label="Description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={3} placeholder="Brief description of the program..." />

              <div className="flex gap-3 pt-4">
                <Button variant="ghost" type="button" onClick={handleCloseModal} className="flex-1">Cancel</Button>
                <Button type="submit" isLoading={isSaving === (editingItem?.id || 'new')} className="flex-1">
                  {editingItem ? 'Update' : 'Add'} Education
                </Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}