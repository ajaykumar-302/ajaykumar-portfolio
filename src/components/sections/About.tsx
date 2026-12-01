'use client'

import { motion } from 'framer-motion'
import { Brain, Code2, BookOpen, Lightbulb, Target, Zap, Heart, Users } from 'lucide-react'
import { Card } from '@/components/ui'
import { cn } from '@/lib/utils'

interface AboutProps {
  bio?: string
  interests?: string[]
  values?: Array<{ icon: string; title: string; description: string }>
}

const interests = [
  { icon: Brain, label: 'Artificial Intelligence', color: 'text-primary-400' },
  { icon: Code2, label: 'Machine Learning', color: 'text-accent-400' },
  { icon: BookOpen, label: 'Data Science', color: 'text-green-400' },
  { icon: Lightbulb, label: 'Deep Learning', color: 'text-yellow-400' },
  { icon: Zap, label: 'Neural Networks', color: 'text-orange-400' },
  { icon: Target, label: 'Computer Vision', color: 'text-red-400' },
  { icon: Heart, label: 'NLP', color: 'text-pink-400' },
  { icon: Users, label: 'Collaborative Research', color: 'text-cyan-400' },
]

const values = [
  {
    icon: Lightbulb,
    title: 'Continuous Learning',
    description: 'Embracing new technologies and methodologies to stay at the forefront of AI innovation.',
  },
  {
    icon: Target,
    title: 'Problem Solving',
    description: 'Approaching complex challenges with analytical thinking and creative solutions.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'Believing in the power of teamwork and knowledge sharing to build better solutions.',
  },
  {
    icon: Heart,
    title: 'Ethical AI',
    description: 'Committed to developing responsible AI systems that benefit society.',
  },
]

export function About({ bio, interests: customInterests, values: customValues }: AboutProps) {
  const displayBio = bio || `I'm a passionate B.Tech student at Lakkireddy Bali Reddy College of Engineering (LBRCE), specializing in Artificial Intelligence and Data Science. My journey in technology began with curiosity about how machines can learn and make decisions, which evolved into a deep interest in building intelligent systems that solve real-world problems.

Throughout my academic journey, I've developed a strong foundation in mathematics, statistics, and computer science fundamentals. I enjoy exploring the intersection of theory and practice — implementing cutting-edge algorithms, experimenting with new architectures, and contributing to open-source projects.

My technical interests span across machine learning, deep learning, computer vision, natural language processing, and data analytics. I'm particularly fascinated by how AI can be applied to healthcare, education, and sustainability challenges.

Beyond code, I'm an active participant in hackathons, technical workshops, and community events. I believe in the power of collaboration and love sharing knowledge with fellow students and developers. My goal is to become a skilled AI professional who creates meaningful impact through technology.`

  const displayInterests = customInterests?.length ? customInterests : interests
  const displayValues = customValues?.length ? customValues : values

  return (
    <section id="about" className="section relative">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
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
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 text-primary-400 text-sm font-medium mb-4">
            <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse" />
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-4">
            Get to Know Me
          </h2>
          <p className="text-lg text-dark-400 leading-relaxed">
            A blend of technology, creativity, and continuous learning
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Bio Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-6">
              <Card className="glass-card h-full">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                      <Brain className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white">Ajay Kumar</h3>
                      <p className="text-sm text-dark-400">B.Tech AI & Data Science • LBRCE</p>
                    </div>
                  </div>

                  <div className="prose prose-dark max-w-none">
                    {displayBio.split('\n\n').map((paragraph, i) => (
                      <p key={i} className="text-dark-300 leading-relaxed text-base mb-4">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </Card>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4">
                <Card className="glass-card text-center p-4">
                  <div className="text-3xl font-display font-bold gradient-text">2029</div>
                  <div className="text-sm text-dark-400">Expected Graduation</div>
                </Card>
                <Card className="glass-card text-center p-4">
                  <div className="text-3xl font-display font-bold gradient-text">LBRCE</div>
                  <div className="text-sm text-dark-400">College</div>
                </Card>
                <Card className="glass-card text-center p-4">
                  <div className="text-3xl font-display font-bold gradient-text">AI/DS</div>
                  <div className="text-sm text-dark-400">Specialization</div>
                </Card>
                <Card className="glass-card text-center p-4">
                  <div className="text-3xl font-display font-bold gradient-text">AP</div>
                  <div className="text-sm text-dark-400">Location</div>
                </Card>
              </div>
            </div>
          </motion.div>

          {/* Interests & Values */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="space-y-8">
              {/* Technical Interests */}
              <Card className="glass-card">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center">
                    <Code2 className="w-5 h-5 text-primary-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Technical Interests</h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {displayInterests.map((interest, i) => (
                    <motion.div
                      key={interest.label}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.05 }}
                      className="glass p-4 rounded-xl group hover:border-primary-500/30 transition-all"
                    >
                      <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center mb-3', interest.color)}>
                        <interest.icon className="w-5 h-5" />
                      </div>
                      <span className="text-sm font-medium text-white">{interest.label}</span>
                    </motion.div>
                  ))}
                </div>
              </Card>

              {/* Core Values */}
              <Card className="glass-card">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-accent-500/20 flex items-center justify-center">
                    <Heart className="w-5 h-5 text-accent-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Core Values</h3>
                </div>
                <div className="space-y-4">
                  {displayValues.map((value, i) => (
                    <motion.div
                      key={value.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      className="flex items-start gap-4 p-4 glass rounded-xl group hover:border-accent-500/30 transition-all"
                    >
                      <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0', value.icon === Lightbulb ? 'bg-yellow-500/20' : value.icon === Target ? 'bg-red-500/20' : value.icon === Users ? 'bg-cyan-500/20' : 'bg-green-500/20')}>
                        <value.icon className={cn('w-5 h-5', value.icon === Lightbulb ? 'text-yellow-400' : value.icon === Target ? 'text-red-400' : value.icon === Users ? 'text-cyan-400' : 'text-green-400')} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white mb-1">{value.title}</h4>
                        <p className="text-sm text-dark-400">{value.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Card>

              {/* Current Focus */}
              <Card className="gradient-border glass-card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-primary-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Currently Exploring</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Transformer Architectures', 'MLOps & Model Deployment', 'Generative AI', 'Edge AI Optimization', 'Responsible AI Practices'].map((topic, i) => (
                    <span key={topic} className="px-3 py-1.5 rounded-full bg-primary-500/10 text-primary-300 text-sm font-medium border border-primary-500/20">
                      {topic}
                    </span>
                  ))}
                </div>
              </Card>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}