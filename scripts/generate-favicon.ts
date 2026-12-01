#!/usr/bin/env node

import fs from 'fs'
import path from 'path'

// This script generates a simple SVG favicon with initials "AJ"
// You can replace this with actual favicon generation using sharp or similar

const svgFavicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#3b82f6;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#a855f7;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="100" height="100" rx="20" fill="url(#grad)"/>
  <text x="50" y="68" font-family="system-ui, sans-serif" font-size="50" font-weight="bold" fill="white" text-anchor="middle">AJ</text>
</svg>`

const pngSizes = [16, 32, 48, 96, 192, 512]

console.log('🎨 Generating favicon files...')

// Create public directory if it doesn't exist
const publicDir = path.join(process.cwd(), 'public')
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true })
}

// Write SVG favicon
fs.writeFileSync(path.join(publicDir, 'favicon.svg'), svgFavicon)
console.log('✅ Created favicon.svg')

// For PNG files, you would typically use a tool like sharp or ImageMagick
// This is a placeholder - replace with actual PNG generation
console.log('📝 Note: PNG favicons need to be generated from the SVG.')
console.log('   You can use: https://realfavicongenerator.net/ or')
console.log('   npx @tailwindcss/cli to generate all sizes')

// Create a simple HTML file showing how to generate PNGs
const htmlGenerator = `<!DOCTYPE html>
<html>
<head>
  <title>Favicon Generator</title>
</head>
<body>
  <h1>Favicon Generator</h1>
  <p>Open this in a browser and right-click the SVG to save as PNG at different sizes.</p>
  <svg id="favicon" width="512" height="512" viewBox="0 0 100 100">
    <defs>
      <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#3b82f6;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#a855f7;stop-opacity:1" />
      </linearGradient>
    </defs>
    <rect width="100" height="100" rx="20" fill="url(#grad)"/>
    <text x="50" y="68" font-family="system-ui, sans-serif" font-size="50" font-weight="bold" fill="white" text-anchor="middle">AJ</text>
  </svg>
  <script>
    // Helper to download SVG as PNG at different sizes
    const sizes = [16, 32, 48, 96, 192, 512];
    console.log('To generate PNGs, use an online tool or ImageMagick:');
    console.log('convert favicon.svg -resize 16x16 favicon-16x16.png');
    console.log('convert favicon.svg -resize 32x32 favicon-32x32.png');
    console.log('etc...');
  </script>
</body>
</html>`

fs.writeFileSync(path.join(publicDir, 'generate-favicons.html'), htmlGenerator)
console.log('✅ Created generate-favicons.html helper')

console.log('\\n📋 To complete favicon setup:')
console.log('1. Open public/generate-favicons.html in browser')
console.log('2. Use an online favicon generator (realfavicongenerator.net)')
console.log('3. Place generated files in public/ folder:')
console.log('   - favicon.ico')
console.log('   - favicon-16x16.png')
console.log('   - favicon-32x32.png')
console.log('   - favicon-192x192.png')
console.log('   - favicon-512x512.png')
console.log('   - apple-touch-icon.png')