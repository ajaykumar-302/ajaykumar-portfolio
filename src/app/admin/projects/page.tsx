'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, Loader2, FolderKanban, Github, ExternalLink, Eye, Sparkles, ArrowRight } from 'lucide-react'
import { Button, Input, Textarea, Badge } from '@/components/ui'
import { Card } from '@/components/ui'
import toast from 'react-hot-toast'

interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  imageUrl: string
  githubUrl: string
  liveUrl: string
  features: string[]
  isPublished: boolean
  order: number
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState<string | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    technologies: '' as string,
    imageUrl: '',
    githubUrl: '',
    liveUrl: '',
    features: '' as string,
    isPublished: true,
  })

  const fetchProjects = async () => {
    try {
      const res = await fetch('/api/admin/projects')
      const data = await res.json()
      if (data.projects) setProjects(data.projects)
    } catch (error) {
      toast.error('Failed to load projects')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchProjects()
  }, [])

  const handleOpenModal = (project?: Project) => {
    if (project) {
      setEditingProject(project)
      setFormData({
        title: project.title,
        description: project.description,
        technologies: project.technologies.join(', '),
        imageUrl: project.imageUrl,
        githubUrl: project.githubUrl,
        liveUrl: project.liveUrl,
        features: project.features.join('\n'),
        isPublished: project.isPublished,
      })
    } else {
      setEditingProject(null)
      setFormData({
        title: '',
        description: '',
        technologies: '',
        imageUrl: '',
        githubUrl: '',
        liveUrl: '',
        features: '',
        isPublished: true,
      })
    }
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setEditingProject(null)
    setFormData({
      title: '',
      description: '',
      technologies: '',
      imageUrl: '',
      githubUrl: '',
      liveUrl: '',
      features: '',
      isPublished: true,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const id = editingProject?.id || 'new'
    setIsSaving(id)

    try {
      const url = editingProject ? `/api/admin/projects/${editingProject.id}` : '/api/admin/projects'
      const method = editingProject ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          technologies: formData.technologies.split(',').map(t => t.trim()).filter(Boolean),
          features: formData.features.split('\n').map(f => f.trim()).filter(Boolean),
        }),
      })

      const data = await res.json()

      if (!res.ok) throw new Error(data.error || 'Failed to save project')

      toast.success(editingProject ? 'Project updated!' : 'Project added!')
      handleCloseModal()
      fetchProjects()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to save project')
    } finally {
      setIsSaving(null)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this project?')) return
    try {
      const res = await fetch(`/api/admin/projects/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed to delete')
      toast.success('Deleted!')
      fetchProjects()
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
            Projects Management
          </h1>
          <p className="text-dark-400 mt-2">Showcase your portfolio projects</p>
        </div>
        <Button onClick={() => handleOpenModal()}>
          <Plus className="w-4 h-4" />
          Add Project
        </Button>
      </motion.div>

      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          {projects.length > 0 ? (
            <div className="space-y-4">
              {projects.map((project) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <Card className="glass-card p-5">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4 flex-1 min-w-0">
                        <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                          <FolderKanban className="w-6 h-6 text-purple-400" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-white truncate">{project.title}</h3>
                            {project.isPublished && (
                              <Badge variant="primary" size="sm">Published</Badge>
                            )}
                            {!project.isPublished && (
                              <Badge variant="outline" size="sm">Draft</Badge>
                            )}
                          </div>
                          <p className="text-dark-400 text-sm truncate">{project.description}</p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {project.technologies.slice(0, 5).map((tech) => (
                              <Badge key={tech} variant="outline" size="sm">{tech}</Badge>
                            ))}
                            {project.technologies.length > 5 && (
                              <Badge variant="outline" size="sm">+{project.technologies.length - 5} more</Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="sm" onClick={() => handleOpenModal(project)}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        {project.githubUrl && (
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-dark-400 hover:text-primary-400 p-2">
                            <Github className="w-4 h-4" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-dark-400 hover:text-accent-400 p-2">
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                        <Button variant="ghost" size="sm" onClick={() => handleDelete(project.id)}>
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </Button>
                      </div>
                    </div>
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
                <FolderKanban className="w-12 h-12 text-dark-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">No projects yet</h3>
                <p className="text-dark-400 mb-6">Add your first project to showcase your work</p>
                <Button onClick={() => handleOpenModal()}>
                  <Plus className="w-4 h-4" />
                  Add Project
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
                {editingProject ? 'Edit Project' : 'Add New Project'}
              </h2>
              <button onClick={handleCloseModal} className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-dark-400 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input label="Project Title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
              <Textarea label="Description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={3} required />
              <Input label="Technologies (comma separated)" value={formData.technologies} onChange={(e) => setFormData({ ...formData, technologies: e.target.value })} placeholder="Python, TensorFlow, React, Node.js" />
              <Input label="Image URL" value={formData.imageUrl} onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })} placeholder="https://example.com/image.jpg" />
              <Input label="GitHub URL" value={formData.githubUrl} onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })} placeholder="https://github.com/username/repo" />
              <Input label="Live Demo URL" value={formData.liveUrl} onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })} placeholder="https://your-demo.com" />
              <Textarea label="Key Features (one per line)" value={formData.features} onChange={(e) => setFormData({ ...formData, features: e.target.value })} rows={4} placeholder="Real-time monitoring\nML-based predictions\nAutomated alerts" />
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
                <Button type="submit" isLoading={isSaving === (editingProject?.id || 'new')} className="flex-1">
                  {editingProject ? 'Update' : 'Add'} Project
                </Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}