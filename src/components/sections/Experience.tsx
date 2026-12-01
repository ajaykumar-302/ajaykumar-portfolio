'use client'

import { motion } from 'framer-motion'
import { Briefcase, Code2, Users, Trophy, Heart, Calendar, MapPin, Zap } from 'lucide-react'
import { Card, Badge } from '@/components/ui'
import { formatYear } from '@/lib/utils'

interface ExperienceItem {
  id: string
  title: string
  organization: string
  type: 'INTERNSHIP' | 'WORKSHOP' | 'TECHNICAL_EVENT' | 'HACKATHON' | 'VOLUNTEERING' | 'LEADERSHIP'
  location?: string
  startDate: string
  endDate?: string
  description?: string
  technologies: string[]
  isCurrent: boolean
}

const typeConfig = {
  INTERNSHIP: { label: 'Internship', icon: Briefcase, color: 'text-blue-400', bg: 'bg-blue-500/20' },
  WORKSHOP: { label: 'Workshop', icon: Code2, color: 'text-purple-400', bg: 'bg-purple-500/20' },
  TECHNICAL_EVENT: { label: 'Technical Event', icon: Zap, color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
  HACKATHON: { label: 'Hackathon', icon: Trophy, color: 'text-orange-400', bg: 'bg-orange-500/20' },
  VOLUNTEERING: { label: 'Volunteering', icon: Heart, color: 'text-red-400', bg: 'bg-red-500/20' },
  LEADERSHIP: { label: 'Leadership', icon: Users, color: 'text-green-400', bg: 'bg-green-500/20' },
}

const defaultExperience: ExperienceItem[] = [
  {
    id: '1',
    title: 'AI Research Intern',
    organization: 'TechCorp Solutions',
    type: 'INTERNSHIP',
    location: 'Remote',
    startDate: '2024-06-01',
    endDate: '2024-08-31',
    description: 'Worked on computer vision models for automated quality inspection. Developed and optimized CNN architectures for defect detection.',
    technologies: ['Python', 'PyTorch', 'OpenCV', 'Docker', 'AWS'],
    isCurrent: false,
  },
  {
    id: '2',
    title: 'Smart India Hackathon 2024',
    organization: 'Ministry of Education',
    type: 'HACKATHON',
    location: 'New Delhi, India',
    startDate: '2024-09-15',
    endDate: '2024-09-17',
    description: 'Built MathruRaksha - AI-based maternal health monitoring system. Secured finalist position among 1000+ teams.',
    technologies: ['Python', 'TensorFlow', 'React', 'Node.js', 'MongoDB'],
    isCurrent: false,
  },
  {
    id: '3',
    title: 'AI/ML Workshop Coordinator',
    organization: 'LBRCE AI Club',
    type: 'LEADERSHIP',
    location: 'LBRCE, Mylavaram',
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    description: 'Led a team of 10 students organizing weekly AI/ML workshops and hackathons for 200+ participants.',
    technologies: ['Python', 'Jupyter', 'Git', 'Teaching'],
    isCurrent: true,
  },
  {
    id: '4',
    title: 'Deep Learning Workshop',
    organization: 'IIT Hyderabad',
    type: 'WORKSHOP',
    location: 'Hyderabad, India',
    startDate: '2024-03-10',
    endDate: '2024-03-12',
    description: 'Intensive 3-day workshop on advanced deep learning techniques including transformers, GANs, and reinforcement learning.',
    technologies: ['PyTorch', 'Transformers', 'GANs', 'RL'],
    isCurrent: false,
  },
]

export function Experience({ experience = defaultExperience }: { experience?: ExperienceItem[] }) {
  const sortedExp = [...experience].sort(
    (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
  )

  return (
    <section id="experience" className="section relative">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium mb-4">
            <Briefcase className="w-4 h-4" />
            Experience
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-4">
            Professional Journey
          </h2>
          <p className="text-lg text-dark-400 leading-relaxed">
            Hands-on experience building real-world AI solutions
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-green-500" />

          <div className="space-y-10">
            {sortedExp.map((item, index) => {
  const config = typeConfig[item.type]
const TypeIcon = config.icon

  return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                className="relative pl-20"
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 top-2">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15, delay: index * 0.12 }}
                    className="w-10 h-10 rounded-full flex items-center justify-center border-4 border-dark-950 shadow-lg"
                    style={{
                      background: `linear-gradient(135deg, ${getColorForType(item.type)} 0%, ${getColorForType(item.type)} 100%)`,
                      boxShadow: `0 0 20px ${getColorForType(item.type)}80`,
                    }}
                  >
                    <TypeIcon className="w-5 h-5 text-white" />
                  </motion.div>
                </div>

                {/* Card */}
                <Card className="glass-card card-hover relative">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center border"
                      style={{ background: `${getColorForType(item.type)}20`, borderColor: `${getColorForType(item.type)}30` }}
                    >
                      <TypeIcon className="w-8 h-8" style={{ color: getColorForType(item.type) }} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                        <Badge variant="outline" className="gap-1">
                          <TypeIcon className="w-3 h-3" />
                          {typeConfig[item.type].label}
                        </Badge>
                        {item.isCurrent && (
                          <span className="px-2 py-1 text-xs font-medium bg-green-500/20 text-green-300 rounded-full border border-green-500/30 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                            Current
                          </span>
                        )}
                      </div>

                      <p className="text-primary-400 font-medium mb-1">{item.organization}</p>

                      <div className="flex flex-wrap items-center gap-4 text-sm text-dark-400 mb-3">
                        {item.location && (
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" />
                            {item.location}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {formatYear(item.startDate)} — {item.isCurrent ? 'Present' : item.endDate ? formatYear(item.endDate) : ''}
                        </span>
                      </div>

                      {item.description && (
                        <p className="text-sm text-dark-300 leading-relaxed mb-3">{item.description}</p>
                      )}

                      {item.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {item.technologies.slice(0, 8).map((tech) => (
                            <Badge key={tech} variant="outline" size="sm">
                              {tech}
                            </Badge>
                          ))}
                          {item.technologies.length > 8 && (
                            <Badge variant="outline" size="sm">+{item.technologies.length - 8} more</Badge>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            )})}
          </div>

          {/* End marker */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: sortedExp.length * 0.12 }}
            className="absolute left-4 bottom-0"
          >
            <div className="w-10 h-10 rounded-full bg-dark-800 border-2 border-white/20 flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-dark-500" />
            </div>
          </motion.div>
        </div>

        {/* Add Experience Placeholder */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-16"
        >
          <Card className="glass-card border-dashed border-blue-500/30">
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-2xl bg-blue-500/20 flex items-center justify-center mx-auto mb-4">
                <Briefcase className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Add Experience</h3>
              <p className="text-dark-400 mb-6 max-w-md mx-auto">
                Add internships, workshops, hackathons, volunteering, and leadership roles through the admin dashboard.
              </p>
              <span className="text-sm text-blue-400">Admin access required</span>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}

function getColorForType(type: ExperienceItem['type']): string {
  const colors = {
    INTERNSHIP: '#3b82f6',
    WORKSHOP: '#a855f7',
    TECHNICAL_EVENT: '#eab308',
    HACKATHON: '#f97316',
    VOLUNTEERING: '#ef4444',
    LEADERSHIP: '#22c55e',
  }
  return colors[type]
}