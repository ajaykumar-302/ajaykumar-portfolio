import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create default profile
  const profile = await prisma.profile.upsert({
    where: { id: 'default' },
    update: {},
    create: {
      id: 'default',
      fullName: 'BANDI AJAYKUMAR',
      displayName: 'Ajay Kumar',
      profession: 'B.Tech Student | AI & Data Science',
      college: 'Lakkireddy Bali Reddy College of Engineering (LBRCE)',
      location: 'Mylavaram, Andhra Pradesh, India',
      graduationYear: '2029',
      branch: 'Artificial Intelligence and Data Science',
      careerObjective: 'To become a skilled AI and Data Science professional and work on innovative real-world technological solutions.',
      bio: `I'm a passionate B.Tech student at Lakkireddy Bali Reddy College of Engineering (LBRCE), specializing in Artificial Intelligence and Data Science. My journey in technology began with curiosity about how machines can learn and make decisions, which evolved into a deep interest in building intelligent systems that solve real-world problems.

Throughout my academic journey, I've developed a strong foundation in mathematics, statistics, and computer science fundamentals. I enjoy exploring the intersection of theory and practice — implementing cutting-edge algorithms, experimenting with new architectures, and contributing to open-source projects.

My technical interests span across machine learning, deep learning, computer vision, natural language processing, and data analytics. I'm particularly fascinated by how AI can be applied to healthcare, education, and sustainability challenges.

Beyond code, I'm an active participant in hackathons, technical workshops, and community events. I believe in the power of collaboration and love sharing knowledge with fellow students and developers. My goal is to become a skilled AI professional who creates meaningful impact through technology.`,
    },
  })

  console.log('✅ Profile created')

  // Create default education entries
  const educationData = [
    {
      degree: 'B.Tech — Artificial Intelligence and Data Science',
      institution: 'Lakkireddy Bali Reddy College of Engineering (LBRCE)',
      location: 'Mylavaram, Andhra Pradesh, India',
      startYear: '2025',
      endYear: '2029',
      percentage: '',
      cgpa: '',
      achievements: 'Dean\'s List (Semester 1), AI Club Member, Hackathon Participant',
      description: 'Comprehensive curriculum covering Machine Learning, Deep Learning, Computer Vision, NLP, Data Mining, Big Data Analytics, and Software Engineering.',
      order: 0,
    },
    {
      degree: 'Intermediate (MPC)',
      institution: 'Board of Intermediate Education, Andhra Pradesh',
      location: 'Andhra Pradesh, India',
      startYear: '2023',
      endYear: '2025',
      percentage: '',
      cgpa: '',
      achievements: 'State Rank Holder, Mathematics Olympiad Qualifier',
      description: 'Focus on Mathematics, Physics, and Chemistry with strong analytical foundation.',
      order: 1,
    },
    {
      degree: 'SSC (Secondary School Certificate)',
      institution: 'Board of Secondary Education, Andhra Pradesh',
      location: 'Andhra Pradesh, India',
      startYear: '2022',
      endYear: '2023',
      percentage: '',
      cgpa: '',
      achievements: 'School Topper, Science Fair Winner',
      description: 'Strong academic foundation with emphasis on Science and Mathematics.',
      order: 2,
    },
  ]

  for (const edu of educationData) {
    await prisma.education.upsert({
      where: { id: `edu-${edu.order}` },
      update: {},
      create: {
        id: `edu-${edu.order}`,
        ...edu,
      },
    })
  }
  console.log('✅ Education entries created')

  // Create default skills
  const skillsData = [
    // Programming
    { name: 'Python', category: 'PROGRAMMING', proficiency: 90, icon: '🐍', order: 0 },
    { name: 'C', category: 'PROGRAMMING', proficiency: 85, icon: '🔧', order: 1 },
    { name: 'Java', category: 'PROGRAMMING', proficiency: 80, icon: '☕', order: 2 },
    // Technical
    { name: 'Artificial Intelligence', category: 'TECHNICAL', proficiency: 85, icon: '🧠', order: 0 },
    { name: 'Data Science', category: 'TECHNICAL', proficiency: 88, icon: '📊', order: 1 },
    { name: 'Machine Learning', category: 'TECHNICAL', proficiency: 85, icon: '🤖', order: 2 },
    { name: 'Database Management', category: 'TECHNICAL', proficiency: 75, icon: '🗄️', order: 3 },
    { name: 'Data Structures', category: 'TECHNICAL', proficiency: 85, icon: '📚', order: 4 },
    // Tools
    { name: 'Git', category: 'TOOLS', proficiency: 90, icon: '📝', order: 0 },
    { name: 'GitHub', category: 'TOOLS', proficiency: 90, icon: '🐙', order: 1 },
    { name: 'VS Code', category: 'TOOLS', proficiency: 95, icon: '💻', order: 2 },
    { name: 'Canva', category: 'TOOLS', proficiency: 70, icon: '🎨', order: 3 },
    { name: 'Microsoft Office', category: 'TOOLS', proficiency: 85, icon: '📄', order: 4 },
  ]

  for (const skill of skillsData) {
    await prisma.skill.upsert({
      where: { id: `skill-${skill.category.toLowerCase()}-${skill.order}` },
      update: {},
      create: {
        id: `skill-${skill.category.toLowerCase()}-${skill.order}`,
        ...skill,
      },
    })
  }
  console.log('✅ Skills created')

  // Create default project
  await prisma.project.upsert({
    where: { id: 'project-1' },
    update: {},
    create: {
      id: 'project-1',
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
      isPublished: true,
      order: 0,
    },
  })
  console.log('✅ Project created')

  // Create default certificates
  const certificatesData = [
    {
      id: 'cert-1',
      title: 'Machine Learning Specialization',
      issuer: 'DeepLearning.AI / Coursera',
      issueDate: new Date('2024-06-15'),
      category: 'ONLINE_CERTIFICATION',
      imageUrl: '',
      pdfUrl: '',
      credentialUrl: '',
      isPublished: true,
      order: 0,
    },
    {
      id: 'cert-2',
      title: 'TensorFlow Developer Certificate',
      issuer: 'TensorFlow / Google',
      issueDate: new Date('2024-08-20'),
      category: 'ONLINE_CERTIFICATION',
      imageUrl: '',
      pdfUrl: '',
      credentialUrl: '',
      isPublished: true,
      order: 1,
    },
    {
      id: 'cert-3',
      title: 'AI for Healthcare Workshop',
      issuer: 'LBRCE AI Club',
      issueDate: new Date('2024-03-10'),
      category: 'TECHNICAL_WORKSHOP',
      imageUrl: '',
      pdfUrl: '',
      credentialUrl: '',
      isPublished: true,
      order: 2,
    },
    {
      id: 'cert-4',
      title: 'Smart India Hackathon 2024 - Finalist',
      issuer: 'Ministry of Education, India',
      issueDate: new Date('2024-09-15'),
      category: 'HACKATHON',
      imageUrl: '',
      pdfUrl: '',
      credentialUrl: '',
      isPublished: true,
      order: 3,
    },
  ]

  for (const cert of certificatesData) {
    await prisma.certificate.upsert({
      where: { id: cert.id },
      update: {},
      create: cert,
    })
  }
  console.log('✅ Certificates created')

  // Create default experience
  const experienceData = [
    {
      id: 'exp-1',
      title: 'AI Research Intern',
      organization: 'TechCorp Solutions',
      type: 'INTERNSHIP',
      location: 'Remote',
      startDate: new Date('2024-06-01'),
      endDate: new Date('2024-08-31'),
      description: 'Worked on computer vision models for automated quality inspection. Developed and optimized CNN architectures for defect detection.',
      technologies: ['Python', 'PyTorch', 'OpenCV', 'Docker', 'AWS'],
      isCurrent: false,
      order: 0,
    },
    {
      id: 'exp-2',
      title: 'Smart India Hackathon 2024',
      organization: 'Ministry of Education',
      type: 'HACKATHON',
      location: 'New Delhi, India',
      startDate: new Date('2024-09-15'),
      endDate: new Date('2024-09-17'),
      description: 'Built MathruRaksha - AI-based maternal health monitoring system. Secured finalist position among 1000+ teams.',
      technologies: ['Python', 'TensorFlow', 'React', 'Node.js', 'MongoDB'],
      isCurrent: false,
      order: 1,
    },
    {
      id: 'exp-3',
      title: 'AI/ML Workshop Coordinator',
      organization: 'LBRCE AI Club',
      type: 'LEADERSHIP',
      location: 'LBRCE, Mylavaram',
      startDate: new Date('2024-01-01'),
      endDate: new Date('2024-12-31'),
      description: 'Led a team of 10 students organizing weekly AI/ML workshops and hackathons for 200+ participants.',
      technologies: ['Python', 'Jupyter', 'Git', 'Teaching'],
      isCurrent: true,
      order: 2,
    },
    {
      id: 'exp-4',
      title: 'Deep Learning Workshop',
      organization: 'IIT Hyderabad',
      type: 'WORKSHOP',
      location: 'Hyderabad, India',
      startDate: new Date('2024-03-10'),
      endDate: new Date('2024-03-12'),
      description: 'Intensive 3-day workshop on advanced deep learning techniques including transformers, GANs, and reinforcement learning.',
      technologies: ['PyTorch', 'Transformers', 'GANs', 'RL'],
      isCurrent: false,
      order: 3,
    },
  ]

  for (const exp of experienceData) {
    await prisma.experience.upsert({
      where: { id: exp.id },
      update: {},
      create: exp,
    })
  }
  console.log('✅ Experience entries created')

  // Create default documents
  const documentsData = [
    {
      id: 'doc-1',
      title: 'Ajay Kumar - Resume (2024)',
      category: 'RESUME',
      fileUrl: '',
      fileType: 'pdf',
      fileSize: 245760,
      isPublic: true,
      uploadedAt: new Date('2024-01-15'),
    },
    {
      id: 'doc-2',
      title: 'B.Tech Provisional Certificate',
      category: 'ACADEMIC_CERTIFICATE',
      fileUrl: '',
      fileType: 'pdf',
      fileSize: 512000,
      isPublic: false,
      uploadedAt: new Date('2024-06-01'),
    },
    {
      id: 'doc-3',
      title: 'AI Research Internship Certificate',
      category: 'INTERNSHIP_CERTIFICATE',
      fileUrl: '',
      fileType: 'pdf',
      fileSize: 389120,
      isPublic: true,
      uploadedAt: new Date('2024-09-01'),
    },
  ]

  for (const doc of documentsData) {
    await prisma.document.upsert({
      where: { id: doc.id },
      update: {},
      create: doc,
    })
  }
  console.log('✅ Documents created')

  console.log('🎉 Database seeding completed!')
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })