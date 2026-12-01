'use client'

import { motion } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import {
  Hero,
  About,
  Education,
  Skills,
  Projects,
  Certifications,
  Experience,
  Documents,
  Contact,
  Footer,
} from '@/components/sections'
import { Navbar } from '@/components/layout/Navbar'
import { BackToTop } from '@/components/ui/BackToTop'

// Default data - replace with actual data from database/admin
const profileData = {
  name: 'BANDI AJAYKUMAR',
  displayName: 'Ajay Kumar',
  title: 'AI & Data Science Student | Aspiring AI Engineer | Creative Problem Solver',
  description: 'Passionate B.Tech student at LBRCE specializing in Artificial Intelligence and Data Science. Building intelligent solutions that combine technology, creativity, and continuous learning.',
  profileImage: '',
  email: '',
  linkedin: '',
  github: '',
  resumeUrl: '',
  location: 'Mylavaram, Andhra Pradesh, India',
}

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="hero" className="min-h-screen">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Hero {...profileData} />
          <About />
          <Education />
          <Skills />
          <Projects />
          <Certifications />
          <Experience />
          <Documents {...profileData} />
          <Contact {...profileData} />
        </motion.div>
        <Footer {...profileData} />
      </main>
      <BackToTop />
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'rgba(15, 23, 42, 0.95)',
            color: '#fff',
            border: '1px solid rgba(148, 163, 184, 0.2)',
            borderRadius: '12px',
            padding: '16px',
            backdropFilter: 'blur(10px)',
          },
          success: {
            iconTheme: {
              primary: '#22c55e',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
    </>
  )
}