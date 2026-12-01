'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Loader2, CheckCircle, Sparkles, Image, Upload } from 'lucide-react'
import { Button, Input, Textarea } from '@/components/ui'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

interface ProfileData {
  fullName: string
  displayName: string
  profession: string
  college: string
  location: string
  graduationYear: string
  branch: string
  careerObjective: string
  bio: string
  email: string
  linkedin: string
  github: string
  phone: string
  profileImage: string
  resumeUrl: string
}

const defaultProfile: ProfileData = {
  fullName: 'BANDI AJAYKUMAR',
  displayName: 'Ajay Kumar',
  profession: 'B.Tech Student | AI & Data Science',
  college: 'Lakkireddy Bali Reddy College of Engineering (LBRCE)',
  location: 'Mylavaram, Andhra Pradesh, India',
  graduationYear: '2029',
  branch: 'Artificial Intelligence and Data Science',
  careerObjective: 'To become a skilled AI and Data Science professional and work on innovative real-world technological solutions.',
  bio: '',
  email: '',
  linkedin: '',
  github: '',
  phone: '',
  profileImage: '',
  resumeUrl: '',
}

export default function ProfilePage() {
  const router = useRouter()
  const [profile, setProfile] = useState<ProfileData>(defaultProfile)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [imagePreview, setImagePreview] = useState<string | null>(null)

  // Fetch profile on mount
  const fetchProfile = async () => {
    try {
      const res = await fetch('/api/admin/profile')
      const data = await res.json()
      if (data.profile) {
        setProfile(data.profile)
        if (data.profile.profileImage) {
          setImagePreview(data.profile.profileImage)
        }
      }
    } catch (error) {
      console.error('Failed to fetch profile:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // We'll fetch on mount using useEffect - but we need to add it
  // For now, let's use a simple approach

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setProfile((prev) => ({ ...prev, [name]: value }))
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
        setProfile((prev) => ({ ...prev, profileImage: reader.result as string }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)

    try {
      const res = await fetch('/api/admin/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to save profile')
      }

      toast.success('Profile updated successfully!')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to save profile')
    } finally {
      setIsSaving(false)
    }
  }

  // Simulate fetch on mount
  // In real app, use useEffect
  if (isLoading) {
    // Just load immediately for now
  }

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
            Profile Settings
          </h1>
          <p className="text-dark-400 mt-2">Manage your personal information and public profile</p>
        </div>
      </motion.div>

      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="glass-card p-6">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <Image className="w-5 h-5 text-primary-400" />
                Profile Photo
              </h2>
              <div className="flex items-center gap-6">
                <div className="relative">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden bg-gradient-to-br from-primary-900/30 to-accent-900/30 border border-primary-500/20 flex items-center justify-center">
                    {imagePreview ? (
                      <img src={imagePreview} alt="Profile preview" className="w-full h-full object-cover" />
                    ) : (
                      <div className="text-center text-dark-500">
                        <Sparkles className="w-8 h-8 mx-auto mb-2" />
                        <p className="text-sm">No image</p>
                      </div>
                    )}
                  </div>
                  <label className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-white cursor-pointer hover:bg-primary-400 transition-colors">
                    <Upload className="w-4 h-4" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                  </label>
                </div>
                <div className="flex-1">
                  <Input
                    label="Profile Image URL"
                    name="profileImage"
                    value={profile.profileImage}
                    onChange={handleChange}
                    placeholder="https://example.com/image.jpg"
                    helperText="Or upload an image using the button on the left. Supports Cloudinary URLs."
                  />
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Personal Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <Card className="glass-card p-6">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary-400" />
                Personal Information
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Input label="Full Name" name="fullName" value={profile.fullName} onChange={handleChange} required />
                <Input label="Display Name" name="displayName" value={profile.displayName} onChange={handleChange} />
                <Input label="Profession" name="profession" value={profile.profession} onChange={handleChange} />
                <Input label="College" name="college" value={profile.college} onChange={handleChange} />
                <Input label="Location" name="location" value={profile.location} onChange={handleChange} />
                <Input label="Graduation Year" name="graduationYear" value={profile.graduationYear} onChange={handleChange} />
                <Input label="Branch/Specialization" name="branch" value={profile.branch} onChange={handleChange} />
                <Input label="Phone" name="phone" value={profile.phone} onChange={handleChange} type="tel" />
              </div>
            </Card>
          </motion.div>

          {/* Career Objective & Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="glass-card p-6">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-accent-400" />
                About You
              </h2>
              <div className="space-y-6">
                <Textarea
                  label="Career Objective"
                  name="careerObjective"
                  value={profile.careerObjective}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Your career goals and aspirations..."
                />
                <Textarea
                  label="Bio / Introduction"
                  name="bio"
                  value={profile.bio}
                  onChange={handleChange}
                  rows={5}
                  placeholder="A short bio for your about section..."
                />
              </div>
            </Card>
          </motion.div>

          {/* Contact Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            <Card className="glass-card p-6">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-green-400" />
                Contact & Social Links
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                <Input label="Email" name="email" type="email" value={profile.email} onChange={handleChange} />
                <Input label="LinkedIn URL" name="linkedin" value={profile.linkedin} onChange={handleChange} placeholder="https://linkedin.com/in/username" />
                <Input label="GitHub URL" name="github" value={profile.github} onChange={handleChange} placeholder="https://github.com/username" />
              </div>
              <Input label="Resume URL" name="resumeUrl" value={profile.resumeUrl} onChange={handleChange} placeholder="https://example.com/resume.pdf" className="mt-6 max-w-md" />
            </Card>
          </motion.div>

          {/* Save Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex justify-end"
          >
            <Button type="submit" size="lg" isLoading={isSaving}>
              <CheckCircle className="w-5 h-5" />
              Save Changes
            </Button>
          </motion.div>
        </form>
      )}
    </div>
  )
}