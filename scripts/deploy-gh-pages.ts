#!/usr/bin/env node

import { execSync } from 'child_process'
import fs from 'fs'
import path from 'path'

console.log('🚀 Preparing GitHub Pages deployment...')

try {
  // Build the application with output: 'export'
  console.log('📦 Building static export...')
  execSync('npx next build', { stdio: 'inherit', env: { ...process.env, NEXT_PUBLIC_APP_URL: 'https://ajaykumar.github.io' } })

  // Copy the out folder to docs (for GitHub Pages)
  const outDir = path.join(process.cwd(), 'out')
  const docsDir = path.join(process.cwd(), 'docs')

  if (fs.existsSync(outDir)) {
    // Remove existing docs folder
    if (fs.existsSync(docsDir)) {
      fs.rmSync(docsDir, { recursive: true })
    }

    // Copy out to docs
    fs.cpSync(outDir, docsDir, { recursive: true })

    // Create .nojekyll file to prevent Jekyll processing
    fs.writeFileSync(path.join(docsDir, '.nojekyll'), '')

    // Create CNAME file if custom domain is configured
    if (process.env.CUSTOM_DOMAIN) {
      fs.writeFileSync(path.join(docsDir, 'CNAME'), process.env.CUSTOM_DOMAIN)
    }

    console.log('✅ GitHub Pages files ready in /docs folder')
    console.log('📝 Next steps:')
    console.log('   1. Commit the docs folder to your repository')
    console.log('   2. Go to Settings > Pages in GitHub')
    console.log('   3. Select "Deploy from a branch" > "main" > "/docs"')
    console.log('   4. Your site will be live at https://yourusername.github.io/repo-name')
  } else {
    console.error('❌ Build output directory not found. Check next.config.mjs for output: "export"')
    process.exit(1)
  }
} catch (error) {
  console.error('❌ Deployment preparation failed:', error)
  process.exit(1)
}