'use client'

import { motion } from 'framer-motion'
import { Github, ExternalLink, Star, Code, Database, Brain, Search } from 'lucide-react'
import { Card, Badge } from '@/components/ui'
import { useState } from 'react'

interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  imageUrl?: string
  githubUrl?: string
  liveUrl?: string
  features: string[]
  category?: string
}

const defaultProjects: Project[] = [
  {
    id: '1',
    title: 'MathruRaksha',
    description: 'AI-based maternal health monitoring and early warning system designed to predict pregnancy complications and provide timely alerts to healthcare providers and expectant mothers.',
    technologies: ['Python', 'TensorFlow', 'React', 'Node.js', 'MongoDB', 'Docker'],
    imageUrl: '',
    githubUrl: '',
    liveUrl: '',
    features: [
      'Real-time health parameter monitoring',
      'ML-based risk prediction for preeclampsia & gestational diabetes',
      'Automated alert system for healthcare providers',
      'Mobile-responsive dashboard for patients',
      'Secure data encryption and HIPAA compliance',
    ],
    category: 'AI/Healthcare',
  },
]

const allTechnologies = [
  'Python', 'TensorFlow', 'PyTorch', 'React', 'Next.js', 'Node.js',
  'MongoDB', 'PostgreSQL', 'Docker', 'AWS', 'Git', 'TypeScript',
  'Java', 'C', 'SQL', 'Pandas', 'NumPy', 'Scikit-learn',
]

export function Projects({ projects = defaultProjects }: { projects?: Project[] }) {
  const [filter, setFilter] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const uniqueTechnologies = ['all', ...new Set(projects.flatMap((p) => p.technologies))]

  const filteredProjects = projects.filter((project) => {
    const matchesFilter = filter === 'all' || project.technologies.includes(filter)
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.technologies.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesFilter && matchesSearch
  })

  return (
    <section id="projects" className="section relative">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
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
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 text-primary-400 text-sm font-medium mb-4">
            <Code className="w-4 h-4" />
            Projects
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-4">
            Featured Work
          </h2>
          <p className="text-lg text-dark-400 leading-relaxed">
            Building intelligent solutions for real-world problems
          </p>
        </motion.div>

        {/* Search & Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-4 mb-12"
        >
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input pl-12"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {uniqueTechnologies.map((tech) => (
              <button
                key={tech}
                onClick={() => setFilter(tech)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  filter === tech
                    ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg shadow-primary-500/25'
                    : 'bg-white/5 text-dark-300 border border-white/10 hover:border-primary-500/30 hover:text-white'
                }`}
              >
                {tech === 'all' ? 'All' : tech}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-8">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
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
                <Search className="w-12 h-12 text-dark-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">No projects found</h3>
                <p className="text-dark-400">Try adjusting your search or filter criteria</p>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Add Project Placeholder (for admin) */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12"
        >
          <Card className="glass-card border-dashed border-primary-500/30">
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-2xl bg-primary-500/20 flex items-center justify-center mx-auto mb-4">
                <Code className="w-8 h-8 text-primary-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Add More Projects</h3>
              <p className="text-dark-400 mb-6 max-w-md mx-auto">
                Manage your projects through the admin dashboard. Add new projects, update descriptions, upload images, and showcase your work.
              </p>
              <span className="text-sm text-primary-400">Admin access required</span>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Card className="glass-card card-hover h-full flex flex-col overflow-hidden">
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          {project.imageUrl ? (
            <img
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary-900/30 to-accent-900/30 flex items-center justify-center">
              <div className="text-center p-8">
                <Code className="w-12 h-12 text-primary-400/50 mx-auto mb-3" />
                <p className="text-dark-500">Project Image</p>
                <p className="text-dark-600 text-xs mt-1">Upload via Admin Dashboard</p>
              </div>
            </div>
          )}
          {project.category && (
            <div className="absolute top-4 left-4">
              <Badge variant="primary" size="sm">
                {project.category}
              </Badge>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
          <p className="text-dark-400 text-sm mb-4 leading-relaxed flex-1">{project.description}</p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.technologies.slice(0, 6).map((tech) => (
              <Badge key={tech} variant="outline" size="sm">
                {tech}
              </Badge>
            ))}
            {project.technologies.length > 6 && (
              <Badge variant="outline" size="sm">
                +{project.technologies.length - 6} more
              </Badge>
            )}
          </div>

          {/* Features */}
          <div className="mb-4">
            <h4 className="text-sm font-medium text-dark-300 mb-2">Key Features</h4>
            <ul className="space-y-1.5">
              {project.features.slice(0, 3).map((feature, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-dark-400">
                  <span className="w-1.5 h-1.5 bg-primary-400 rounded-full mt-2 flex-shrink-0" />
                  <span className="line-clamp-1">{feature}</span>
                </li>
              ))}
              {project.features.length > 3 && (
                <li className="text-sm text-primary-400">+{project.features.length - 3} more features</li>
              )}
            </ul>
          </div>

          {/* Links */}
          <div className="flex items-center gap-3 pt-4 border-t border-white/10">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-dark-400 hover:text-primary-400 transition-colors"
              >
                <Github className="w-4 h-4" />
                Code
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-dark-400 hover:text-accent-400 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
            )}
            {!project.githubUrl && !project.liveUrl && (
              <span className="text-sm text-dark-500">Links to be added</span>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  )
}