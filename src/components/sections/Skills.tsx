'use client'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import { Code2, Brain, Database, Wrench, Terminal, Layers } from 'lucide-react'
import { Card, Badge } from '@/components/ui'
import { useInView } from 'react-intersection-observer'
import { useEffect, useState } from 'react'

interface Skill {
  name: string
  category: 'PROGRAMMING' | 'TECHNICAL' | 'TOOLS'
  proficiency: number
  icon?: string
}

const defaultSkills: Skill[] = [
  // Programming
  { name: 'Python', category: 'PROGRAMMING', proficiency: 90 },
  { name: 'C', category: 'PROGRAMMING', proficiency: 85 },
  { name: 'Java', category: 'PROGRAMMING', proficiency: 80 },
  // Technical
  { name: 'Artificial Intelligence', category: 'TECHNICAL', proficiency: 85 },
  { name: 'Data Science', category: 'TECHNICAL', proficiency: 88 },
  { name: 'Machine Learning', category: 'TECHNICAL', proficiency: 85 },
  { name: 'Database Management', category: 'TECHNICAL', proficiency: 75 },
  { name: 'Data Structures', category: 'TECHNICAL', proficiency: 85 },
  // Tools
  { name: 'Git', category: 'TOOLS', proficiency: 90 },
  { name: 'GitHub', category: 'TOOLS', proficiency: 90 },
  { name: 'VS Code', category: 'TOOLS', proficiency: 95 },
  { name: 'Canva', category: 'TOOLS', proficiency: 70 },
  { name: 'Microsoft Office', category: 'TOOLS', proficiency: 85 },
]

const categories: {
  key: Skill['category']
  label: string
  icon: any
  color: string
  bg: string
}[] = [
  { key: 'PROGRAMMING', label: 'Programming', icon: Code2, color: 'text-primary-400', bg: 'bg-primary-500/20' },
  { key: 'TECHNICAL', label: 'Technical', icon: Brain, color: 'text-accent-400', bg: 'bg-accent-500/20' },
  { key: 'TOOLS', label: 'Tools & Platforms', icon: Wrench, color: 'text-green-400', bg: 'bg-green-500/20' },
]

export function Skills({ skills = defaultSkills }: { skills?: Skill[] }) {
  const [animatedSkills, setAnimatedSkills] = useState<Set<string>>(new Set())
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  useEffect(() => {
    if (inView) {
      skills.forEach((skill, index) => {
        setTimeout(() => {
          setAnimatedSkills((prev) => new Set(prev).add(skill.name))
        }, index * 80)
      })
    }
  }, [inView, skills])

  const getCategorySkills = (category: Skill['category']) =>
    skills.filter((s) => s.category === category).sort((a, b) => b.proficiency - a.proficiency)

  return (
    <section id="skills" className="section relative" ref={ref}>
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-500/5 rounded-full blur-3xl" />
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
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 text-green-400 text-sm font-medium mb-4">
            <Layers className="w-4 h-4" />
            Technical Skills
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-4">
            Technologies & Expertise
          </h2>
          <p className="text-lg text-dark-400 leading-relaxed">
            A diverse toolkit for building intelligent solutions
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12" role="tablist">
          {categories.map((cat, i) => (
            <button
              key={cat.key}
              role="tab"
              aria-selected={i === 0}
              className="px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 glass border border-white/10 hover:border-primary-500/30 hover:text-white"
            >
              <span className="flex items-center gap-2">
                <cat.icon className={`w-4 h-4 ${cat.color}`} />
                {cat.label}
              </span>
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, catIndex) => (
            <motion.div
              key={cat.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
            >
              <Card className="glass-card h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', cat.bg)}>
                    <cat.icon className={cn('w-5 h-5', cat.color)} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{cat.label}</h3>
                  <span className="ml-auto text-sm text-dark-500">
                    {getCategorySkills(cat.key).length} skills
                  </span>
                </div>

                <div className="space-y-5">
                  {getCategorySkills(cat.key).map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: catIndex * 0.1 + index * 0.05 }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-white">{skill.name}</span>
                        <span className="text-sm font-mono text-primary-400">
                          {animatedSkills.has(skill.name) ? skill.proficiency : 0}%
                        </span>
                      </div>
                      <div className="skill-bar relative overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: animatedSkills.has(skill.name) ? `${skill.proficiency}%` : 0 }}
                          transition={{ duration: 1.2, delay: catIndex * 0.1 + index * 0.05, ease: 'easeOut' }}
                          className="skill-bar-fill h-full"
                        />
                        {/* Shimmer effect */}
                        <div
                          className="absolute inset-0 shimmer"
                          style={{
                            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                            backgroundSize: '200% 100%',
                          }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Skills Cloud - Alternative View */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16"
        >
          <Card className="glass-card">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-yellow-500/20 flex items-center justify-center">
                <Terminal className="w-5 h-5 text-yellow-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">All Skills at a Glance</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills
                .sort((a, b) => b.proficiency - a.proficiency)
                .map((skill) => {
                  const cat = categories.find((c) => c.key === skill.category)
                  return (
                    <Badge
                      key={skill.name}
                      variant="outline"
                      className="gap-1.5 px-3 py-1.5"
                    >
                      {cat && <cat.icon className={cn('w-3.5 h-3.5', cat.color)} />}
                      {skill.name}
                      <span className="font-mono text-xs text-primary-400">{skill.proficiency}%</span>
                    </Badge>
                  )
                })}
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}