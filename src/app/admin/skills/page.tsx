'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, Loader2, Code2, Brain, Wrench, Sparkles } from 'lucide-react'
import { Button, Input, Badge } from '@/components/ui'
import { Card } from '@/components/ui'
import toast from 'react-hot-toast'

interface Skill {
  id: string
  name: string
  category: 'PROGRAMMING' | 'TECHNICAL' | 'TOOLS'
  proficiency: number
  icon?: string
  order: number
}

const categoryConfig = {
  PROGRAMMING: { label: 'Programming', icon: Code2, color: 'text-primary-400', bg: 'bg-primary-500/20' },
  TECHNICAL: { label: 'Technical', icon: Brain, color: 'text-accent-400', bg: 'bg-accent-500/20' },
  TOOLS: { label: 'Tools', icon: Wrench, color: 'text-green-400', bg: 'bg-green-500/20' },
}

export default function SkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState<string | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    category: 'PROGRAMMING' as Skill['category'],
    proficiency: 80,
    icon: '',
  })

  const fetchSkills = async () => {
    try {
      const res = await fetch('/api/admin/skills')
      const data = await res.json()
      if (data.skills) setSkills(data.skills)
    } catch (error) {
      toast.error('Failed to load skills')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchSkills()
  }, [])

  const handleOpenModal = (skill?: Skill) => {
    if (skill) {
      setEditingSkill(skill)
      setFormData({ name: skill.name, category: skill.category, proficiency: skill.proficiency, icon: skill.icon || '' })
    } else {
      setEditingSkill(null)
      setFormData({ name: '', category: 'PROGRAMMING', proficiency: 80, icon: '' })
    }
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setEditingSkill(null)
    setFormData({ name: '', category: 'PROGRAMMING', proficiency: 80, icon: '' })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const id = editingSkill?.id || 'new'
    setIsSaving(id)

    try {
      const url = editingSkill ? `/api/admin/skills/${editingSkill.id}` : '/api/admin/skills'
      const method = editingSkill ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (!res.ok) throw new Error(data.error || 'Failed to save skill')

      toast.success(editingSkill ? 'Skill updated!' : 'Skill added!')
      handleCloseModal()
      fetchSkills()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to save skill')
    } finally {
      setIsSaving(null)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this skill?')) return

    try {
      const res = await fetch(`/api/admin/skills/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed to delete skill')
      toast.success('Skill deleted!')
      fetchSkills()
    } catch (error) {
      toast.error('Failed to delete skill')
    }
  }

  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = []
    acc[skill.category].push(skill)
    return acc
  }, {} as Record<Skill['category'], Skill[]>)

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-display font-bold text-white flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </span>
            Skills Management
          </h1>
          <p className="text-dark-400 mt-2">Manage your technical skills and proficiency levels</p>
        </div>
        <Button onClick={() => handleOpenModal()}>
          <Plus className="w-4 h-4" />
          Add Skill
        </Button>
      </motion.div>

      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          {Object.entries(categoryConfig).map(([categoryKey, config]) => (
            <motion.div
              key={categoryKey}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                  <config.icon className={cn('w-5 h-5', config.color)} />
                  {config.label} Skills
                  <Badge variant="outline" className="ml-2">
                    {groupedSkills[categoryKey as Skill['category']]?.length || 0}
                  </Badge>
                </h2>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {groupedSkills[categoryKey as Skill['category']]?.map((skill) => (
                  <Card key={skill.id} className="glass-card p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-semibold text-white">{skill.name}</h3>
                        <Badge variant="outline" size="sm" className={cn('mt-1', config.bg.replace('bg-', 'bg-'))}>
                          <config.icon className="w-3 h-3" />
                          {config.label}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="sm" onClick={() => handleOpenModal(skill)}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDelete(skill.id)}>
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </Button>
                      </div>
                    </div>
                    {skill.icon && <span className="text-2xl mb-2 block">{skill.icon}</span>}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-dark-400">Proficiency</span>
                        <span className="font-mono text-primary-400">{skill.proficiency}%</span>
                      </div>
                      <div className="skill-bar">
                        <div className="skill-bar-fill" style={{ width: `${skill.proficiency}%` }} />
                      </div>
                    </div>
                  </Card>
                ))}

                {/* Add Skill Card */}
                <Button
                  variant="outline"
                  className="h-32 flex flex-col items-center justify-center gap-2 border-dashed border-primary-500/30"
                  onClick={() => handleOpenModal()}
                >
                  <Plus className="w-6 h-6 text-primary-400" />
                  <span className="text-sm text-primary-400">Add {config.label} Skill</span>
                </Button>
              </div>
            </motion.div>
          ))}

          {skills.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <Card className="glass-card max-w-md mx-auto p-8">
                <Sparkles className="w-12 h-12 text-dark-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">No skills yet</h3>
                <p className="text-dark-400 mb-6">Add your first skill to get started</p>
                <Button onClick={() => handleOpenModal()}>
                  <Plus className="w-4 h-4" />
                  Add Skill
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
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={handleCloseModal}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="glass-card w-full max-w-md p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white">
                {editingSkill ? 'Edit Skill' : 'Add New Skill'}
              </h2>
              <button onClick={handleCloseModal} className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-dark-400 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input label="Skill Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />

              <div>
                <label className="label">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as Skill['category'] })}
                  className="input appearance-none"
                >
                  <option value="PROGRAMMING">Programming</option>
                  <option value="TECHNICAL">Technical</option>
                  <option value="TOOLS">Tools</option>
                </select>
              </div>

              <div>
                <label className="label">Proficiency: {formData.proficiency}%</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={formData.proficiency}
                  onChange={(e) => setFormData({ ...formData, proficiency: parseInt(e.target.value) })}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none accent-primary-500"
                />
              </div>

              <Input label="Icon (emoji or URL)" value={formData.icon} onChange={(e) => setFormData({ ...formData, icon: e.target.value })} placeholder="🐍 or https://..." />

              <div className="flex gap-3 pt-4">
                <Button variant="ghost" type="button" onClick={handleCloseModal} className="flex-1">
                  Cancel
                </Button>
                <Button type="submit" isLoading={isSaving === (editingSkill?.id || 'new')} className="flex-1">
                  {editingSkill ? 'Update' : 'Add'} Skill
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