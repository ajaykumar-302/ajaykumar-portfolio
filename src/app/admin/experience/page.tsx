'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, Loader2, Briefcase, Code2, Users, Trophy, Heart, Zap, Calendar, MapPin, Sparkles } from 'lucide-react'
import { Button, Input, Textarea, Badge } from '@/components/ui'
import { Card } from '@/components/ui'
import toast from 'react-hot-toast'

interface Experience {
  id: string
  title: string
  organization: string
  type: 'INTERNSHIP' | 'WORKSHOP' | 'TECHNICAL_EVENT' | 'HACKATHON' | 'VOLUNTEERING' | 'LEADERSHIP'
  location: string
  startDate: string
  endDate: string
  description: string
  technologies: string[]
  isCurrent: boolean
  order: number
}

const typeConfig = {
  INTERNSHIP: { label: 'Internship', icon: Briefcase, color: 'text-blue-400', bg: 'bg-blue-500/20' },
  WORKSHOP: { label: 'Workshop', icon: Code2, color: 'text-purple-400', bg: 'bg-purple-500/20' },
  TECHNICAL_EVENT: { label: 'Technical Event', icon: Zap, color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
  HACKATHON: { label: 'Hackathon', icon: Trophy, color: 'text-orange-400', bg: 'bg-orange-500/20' },
  VOLUNTEERING: { label: 'Volunteering', icon: Heart, color: 'text-red-400', bg: 'bg-red-500/20' },
  LEADERSHIP: { label: 'Leadership', icon: Users, color: 'text-green-400', bg: 'bg-green-500/20' },
}

export default function ExperiencePage() {
  const [experiences, setExperiences] = useState<Experience[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState<string | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [editingExp, setEditingExp] = useState<Experience | null>(null)
  const [formData, setFormData] = useState({
    title: '',
    organization: '',
    type: 'INTERNSHIP' as Experience['type'],
    location: '',
    startDate: '',
    endDate: '',
    description: '',
    technologies: '',
    isCurrent: false,
  })

  const fetchExperiences = async () => {
    try {
      const res = await fetch('/api/admin/experience')
      const data = await res.json()
      if (data.experience) setExperiences(data.experience)
    } catch (error) {
      toast.error('Failed to load experience')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchExperiences()
  }, [])

  const handleOpenModal = (exp?: Experience) => {
    if (exp) {
      setEditingExp(exp)
      setFormData({
        title: exp.title,
        organization: exp.organization,
        type: exp.type,
        location: exp.location,
        startDate: exp.startDate.split('T')[0],
        endDate: exp.endDate ? exp.endDate.split('T')[0] : '',
        description: exp.description,
        technologies: exp.technologies.join(', '),
        isCurrent: exp.isCurrent,
      })
    } else {
      setEditingExp(null)
      setFormData({
        title: '',
        organization: '',
        type: 'INTERNSHIP',
        location: '',
        startDate: new Date().toISOString().split('T')[0],
        endDate: '',
        description: '',
        technologies: '',
        isCurrent: false,
      })
    }
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setEditingExp(null)
    setFormData({
      title: '',
      organization: '',
      type: 'INTERNSHIP',
      location: '',
      startDate: new Date().toISOString().split('T')[0],
      endDate: '',
      description: '',
      technologies: '',
      isCurrent: false,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const id = editingExp?.id || 'new'
    setIsSaving(id)

    try {
      const url = editingExp ? `/api/admin/experience/${editingExp.id}` : '/api/admin/experience'
      const method = editingExp ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          technologies: formData.technologies.split(',').map(t => t.trim()).filter(Boolean),
        }),
      })

      const data = await res.json()

      if (!res.ok) throw new Error(data.error || 'Failed to save')

      toast.success(editingExp ? 'Experience updated!' : 'Experience added!')
      handleCloseModal()
      fetchExperiences()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to save')
    } finally {
      setIsSaving(null)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this experience?')) return
    try {
      const res = await fetch(`/api/admin/experience/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed to delete')
      toast.success('Deleted!')
      fetchExperiences()
    } catch (error) {
      toast.error('Failed to delete')
    }
  }

  const formatDate = (date: string) => new Date(date).toLocaleDateString('en-IN', { year: 'numeric', month: 'short' })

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
            Experience Management
          </h1>
          <p className="text-dark-400 mt-2">Manage internships, workshops, hackathons, and leadership roles</p>
        </div>
        <Button onClick={() => handleOpenModal()}>
          <Plus className="w-4 h-4" />
          Add Experience
        </Button>
      </motion.div>

      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          {experiences.length > 0 ? (
            <div className="space-y-4">
              {experiences.map((exp) => {
                const config = typeConfig[exp.type]
                return (
                  <motion.div
                    key={exp.id}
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
                              <h3 className="font-semibold text-white truncate">{exp.title}</h3>
                              <Badge variant="outline" size="sm" className={cn(config.bg.replace('bg-', 'bg-'))}>
                                <config.icon className="w-3 h-3" />
                                {config.label}
                              </Badge>
                              {exp.isCurrent && <Badge variant="primary" size="sm">Current</Badge>}
                            </div>
                            <p className="text-dark-400 text-sm truncate">{exp.organization}</p>
                            <div className="flex items-center gap-4 mt-1 text-xs text-dark-500">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {formatDate(exp.startDate)} — {exp.isCurrent ? 'Present' : exp.endDate ? formatDate(exp.endDate) : ''}
                              </span>
                              {exp.location && (
                                <span className="flex items-center gap-1">
                                  <MapPin className="w-3 h-3" />
                                  {exp.location}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="sm" onClick={() => handleOpenModal(exp)}>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDelete(exp.id)}>
                            <Trash2 className="w-4 h-4 text-red-400" />
                          </Button>
                        </div>
                      </div>

                      {exp.description && (
                        <p className="mt-3 text-sm text-dark-400">{exp.description}</p>
                      )}
                      {exp.technologies.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1">
                          {exp.technologies.slice(0, 6).map((tech) => (
                            <Badge key={tech} variant="outline" size="sm">{tech}</Badge>
                          ))}
                          {exp.technologies.length > 6 && (
                            <Badge variant="outline" size="sm">+{exp.technologies.length - 6} more</Badge>
                          )}
                        </div>
                      )}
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
                <Briefcase className="w-12 h-12 text-dark-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">No experience entries</h3>
                <p className="text-dark-400 mb-6">Add your first experience entry</p>
                <Button onClick={() => handleOpenModal()}>
                  <Plus className="w-4 h-4" />
                  Add Experience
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
                {editingExp ? 'Edit Experience' : 'Add New Experience'}
              </h2>
              <button onClick={handleCloseModal} className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-dark-400 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <Input label="Title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
                <Input label="Organization" value={formData.organization} onChange={(e) => setFormData({ ...formData, organization: e.target.value })} required />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="label">Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as Experience['type'] })}
                    className="input appearance-none"
                  >
                    <option value="INTERNSHIP">Internship</option>
                    <option value="WORKSHOP">Workshop</option>
                    <option value="TECHNICAL_EVENT">Technical Event</option>
                    <option value="HACKATHON">Hackathon</option>
                    <option value="VOLUNTEERING">Volunteering</option>
                    <option value="LEADERSHIP">Leadership</option>
                  </select>
                </div>
                <Input label="Location" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <Input label="Start Date" type="date" value={formData.startDate} onChange={(e) => setFormData({ ...formData, startDate: e.target.value })} required />
                <Input label="End Date" type="date" value={formData.endDate} onChange={(e) => setFormData({ ...formData, endDate: e.target.value })} />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isCurrent"
                  checked={formData.isCurrent}
                  onChange={(e) => setFormData({ ...formData, isCurrent: e.target.checked })}
                  className="w-4 h-4 rounded border-white/20 bg-white/5 accent-primary-500"
                />
                <label htmlFor="isCurrent" className="text-sm text-dark-300">Currently active</label>
              </div>

              <Textarea label="Description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={3} placeholder="Brief description of your role and achievements..." />
              <Input label="Technologies (comma separated)" value={formData.technologies} onChange={(e) => setFormData({ ...formData, technologies: e.target.value })} placeholder="Python, TensorFlow, Docker, AWS" />

              <div className="flex gap-3 pt-4">
                <Button variant="ghost" type="button" onClick={handleCloseModal} className="flex-1">Cancel</Button>
                <Button type="submit" isLoading={isSaving === (editingExp?.id || 'new')} className="flex-1">
                  {editingExp ? 'Update' : 'Add'} Experience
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