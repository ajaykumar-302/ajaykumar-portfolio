'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Award, MapPin, Calendar, BarChart2 } from 'lucide-react'
import { Card } from '@/components/ui'
import { formatYear } from '@/lib/utils'

interface EducationItem {
  id: string
  degree: string
  institution: string
  location?: string
  startYear: string
  endYear?: string
  percentage?: string
  cgpa?: string
  achievements?: string
  description?: string
}

const defaultEducation: EducationItem[] = [
  {
    id: '1',
    degree: 'B.Tech — Artificial Intelligence and Data Science',
    institution: 'Lakkireddy Bali Reddy College of Engineering (LBRCE)',
    location: 'Mylavaram, Andhra Pradesh, India',
    startYear: '2025',
    endYear: '2029',
    percentage: '',
    cgpa: '',
    achievements: 'Dean\'s List (Semester 1), AI Club Member, Hackathon Participant',
    description: 'Comprehensive curriculum covering Machine Learning, Deep Learning, Computer Vision, NLP, Data Mining, Big Data Analytics, and Software Engineering.',
  },
  {
    id: '2',
    degree: 'Intermediate (MPC)',
    institution: 'Board of Intermediate Education, Andhra Pradesh',
    location: 'Andhra Pradesh, India',
    startYear: '2023',
    endYear: '2025',
    percentage: '',
    cgpa: '',
    achievements: 'State Rank Holder, Mathematics Olympiad Qualifier',
    description: 'Focus on Mathematics, Physics, and Chemistry with strong analytical foundation.',
  },
  {
    id: '3',
    degree: 'SSC (Secondary School Certificate)',
    institution: 'Board of Secondary Education, Andhra Pradesh',
    location: 'Andhra Pradesh, India',
    startYear: '2022',
    endYear: '2023',
    percentage: '',
    cgpa: '',
    achievements: 'School Topper, Science Fair Winner',
    description: 'Strong academic foundation with emphasis on Science and Mathematics.',
  },
]

export function Education({ education = defaultEducation }: { education?: EducationItem[] }) {
  return (
    <section id="education" className="section relative">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-500/5 rounded-full blur-3xl" />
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
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-500/10 text-accent-400 text-sm font-medium mb-4">
            <Award className="w-4 h-4" />
            Education
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-4">
            Academic Journey
          </h2>
          <p className="text-lg text-dark-400 leading-relaxed">
            Building a strong foundation in AI and Data Science
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-accent-500" />

          <div className="space-y-12">
            {education.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative pl-20"
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 top-2">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15, delay: index * 0.15 }}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center border-4 border-dark-950 shadow-lg shadow-primary-500/30"
                  >
                    <GraduationCap className="w-5 h-5 text-white" />
                  </motion.div>
                </div>

                {/* Card */}
                <Card className="glass-card card-hover relative">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center border border-primary-500/20">
                      <GraduationCap className="w-8 h-8 text-primary-400" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-white">{item.degree}</h3>
                        {index === 0 && (
                          <span className="px-2 py-1 text-xs font-medium bg-primary-500/20 text-primary-300 rounded-full border border-primary-500/30">
                            Current
                          </span>
                        )}
                      </div>

                      <p className="text-primary-400 font-medium mb-1">{item.institution}</p>

                      <div className="flex flex-wrap items-center gap-4 text-sm text-dark-400 mb-3">
                        {item.location && (
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" />
                            {item.location}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {formatYear(item.startYear)} — {item.endYear ? formatYear(item.endYear) : 'Present'}
                        </span>
                      </div>

                      {item.cgpa && (
                        <div className="flex items-center gap-2 text-sm mb-2">
                          <BarChart2 className="w-4 h-4 text-green-400" />
                          <span className="text-green-300 font-medium">CGPA: {item.cgpa}</span>
                        </div>
                      )}

                      {item.percentage && !item.cgpa && (
                        <div className="flex items-center gap-2 text-sm mb-2">
                          <Award className="w-4 h-4 text-yellow-400" />
                          <span className="text-yellow-300 font-medium">Percentage: {item.percentage}%</span>
                        </div>
                      )}

                      {item.achievements && (
                        <div className="mt-3 p-3 bg-white/5 rounded-xl border border-white/10">
                          <p className="text-sm text-dark-300">
                            <Award className="w-4 h-4 text-accent-400 inline-block mr-1" />
                            {item.achievements}
                          </p>
                        </div>
                      )}

                      {item.description && (
                        <p className="mt-3 text-sm text-dark-400 leading-relaxed">{item.description}</p>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* End marker */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: education.length * 0.15 }}
            className="absolute left-4 bottom-0"
          >
            <div className="w-10 h-10 rounded-full bg-dark-800 border-2 border-white/20 flex items-center justify-center">
              <Award className="w-5 h-5 text-dark-500" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}