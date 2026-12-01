import 'dotenv/config'
import { execSync } from 'child_process'

try {
  execSync('npx tsx prisma/seed.ts', { stdio: 'inherit' })
  console.log('✅ Seeding completed successfully')
} catch (error) {
  console.error('❌ Seeding failed:', error)
  process.exit(1)
}