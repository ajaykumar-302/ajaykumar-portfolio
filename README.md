# Ajay Kumar - AI & Data Science Portfolio

A modern, full-stack personal portfolio website built with Next.js 14, TypeScript, Tailwind CSS, and Prisma. Features a secure admin dashboard for content management, magic link authentication, and Cloudinary integration for file uploads.

## ✨ Features

### Public Portfolio
- **Hero Section** - Animated introduction with profile photo, download resume, and social links
- **About Me** - Detailed bio, technical interests, core values, and current focus areas
- **Education Timeline** - Interactive timeline with degrees, institutions, achievements
- **Skills Showcase** - Animated proficiency bars organized by category (Programming, Technical, Tools)
- **Projects Gallery** - Filterable project cards with tech stack, features, and links
- **Certifications** - Categorized certificates with verification and download options
- **Experience Timeline** - Professional journey with internships, hackathons, workshops, leadership
- **Documents** - Public document downloads (resume, certificates) with privacy controls
- **Contact Form** - Functional contact form with email notifications via Resend
- **Dark/Light Mode** - System preference detection with manual toggle
- **Responsive Design** - Mobile-first, works on all devices
- **SEO Optimized** - Meta tags, Open Graph, Twitter Cards, sitemap
- **Accessible** - Semantic HTML, ARIA labels, keyboard navigation

### Admin Dashboard
- **Magic Link Authentication** - Passwordless, secure email-based login
- **Profile Management** - Update personal info, bio, contact details, profile photo
- **Education CRUD** - Add/edit/delete education entries with timeline ordering
- **Skills Management** - Categorized skills with proficiency levels and icons
- **Projects CRUD** - Full project management with images, tech stack, features
- **Certifications** - Upload certificates with images, PDFs, verification URLs
- **Experience** - Manage internships, workshops, hackathons, volunteering, leadership
- **Documents** - Upload and manage files with public/private visibility
- **Settings** - Site configuration, analytics, appearance, deployment info

## 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | SQLite (Prisma ORM) |
| Authentication | JWT + Magic Links (jose) |
| File Storage | Cloudinary |
| Email | Resend |
| Forms | React Hook Form + Zod |
| Animations | Framer Motion |
| Icons | Lucide React |
| Notifications | React Hot Toast |
| Charts | Recharts (optional) |

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- npm or yarn
- Git

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd ajaykumar-portfolio

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration

# Initialize database
npm run db:push

# Seed default data
npm run db:seed

# Start development server
npm run dev
```

Visit `http://localhost:3000` for the portfolio and `http://localhost:3000/admin` for the admin dashboard.

## ⚙️ Environment Variables

Create a `.env` file with the following variables:

```env
# Database
DATABASE_URL="file:./dev.db"

# Authentication (generate secure random strings)
JWT_SECRET="your-super-secret-jwt-key-min-32-chars-long-change-in-production"
MAGIC_LINK_SECRET="your-magic-link-secret-min-32-chars-long-change-in-production"
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Email (Resend)
RESEND_API_KEY="re_XXXXXXXXXXXXXXXXXXXXXXXX"
EMAIL_FROM="Ajay Kumar Portfolio <onboarding@resend.dev>"
ADMIN_EMAIL="your-email@example.com"

# Cloudinary
CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your-cloud-name"
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET="portfolio_uploads"
```

### Getting API Keys

1. **Resend** - Sign up at [resend.com](https://resend.com), create API key, verify domain
2. **Cloudinary** - Sign up at [cloudinary.com](https://cloudinary.com), get cloud name, API key, and secret
3. **Create Upload Preset** - In Cloudinary dashboard, create an unsigned upload preset named `portfolio_uploads`

## 📦 Database Management

```bash
# Push schema changes to database
npm run db:push

# Open Prisma Studio (visual database editor)
npm run db:studio

# Generate Prisma client after schema changes
npm run db:generate

# Seed database with default data
npm run db:seed
```

## 🐳 Docker Deployment

```bash
# Build and run with Docker Compose
docker-compose up -d

# View logs
docker-compose logs -f app

# Stop containers
docker-compose down
```

## ☁️ Cloud Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel Dashboard](https://vercel.com/dashboard)
3. Add all environment variables from `.env`
4. Deploy!

Vercel automatically detects Next.js and configures the build. The `vercel.json` file handles headers and function configuration.

### Netlify

1. Connect your GitHub repository to [Netlify](https://netlify.com)
2. Build command: `npm run build`
3. Publish directory: `.next`
4. Add environment variables
5. Deploy!

The `netlify.toml` file configures headers and redirects.

### Docker (Any Platform)

```bash
# Build image
docker build -t ajaykumar-portfolio .

# Run container
docker run -d \
  -p 3000:3000 \
  -e DATABASE_URL="file:./dev.db" \
  -e JWT_SECRET="..." \
  -e MAGIC_LINK_SECRET="..." \
  -e NEXT_PUBLIC_APP_URL="https://yourdomain.com" \
  -e RESEND_API_KEY="..." \
  -e EMAIL_FROM="..." \
  -e ADMIN_EMAIL="..." \
  -e CLOUDINARY_CLOUD_NAME="..." \
  -e CLOUDINARY_API_KEY="..." \
  -e CLOUDINARY_API_SECRET="..." \
  -e NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="..." \
  -e NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET="portfolio_uploads" \
  -v $(pwd)/dev.db:/app/dev.db \
  ajaykumar-portfolio
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   │   ├── admin/         # Admin CRUD APIs
│   │   ├── auth/          # Authentication APIs
│   │   └── contact/       # Contact form API
│   ├── admin/             # Admin dashboard pages
│   ├── auth/              # Auth pages (login, check-email, error)
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── not-found.tsx      # 404 page
├── components/
│   ├── layout/            # Layout components (Navbar)
│   ├── providers/         # Context providers (Theme)
│   ├── sections/          # Homepage sections
│   └── ui/                # Reusable UI components
├── lib/
│   ├── auth.ts            # Authentication utilities
│   ├── cloudinary.ts      # Cloudinary upload helpers
│   ├── email.ts           # Email sending utilities
│   ├── prisma.ts          # Prisma client singleton
│   └── utils.ts           # Helper functions
└── types/                 # TypeScript types (if needed)
prisma/
├── schema.prisma          # Database schema
└── seed.ts                # Database seeding script
```

## 🔐 Security Features

- **Magic Link Auth** - No passwords stored, time-limited tokens
- **HTTP-only Cookies** - Secure session storage
- **Role-based Access** - Admin-only dashboard routes
- **Input Validation** - Zod schemas on all API routes
- **CORS Protection** - Same-origin policy enforcement
- **Security Headers** - CSP, X-Frame-Options, etc. via vercel.json/netlify.toml
- **Environment Variables** - Sensitive data never in code

## 🎨 Customization

### Colors
Edit `tailwind.config.ts` to customize the color palette:
- `primary` - Main brand color (blue)
- `accent` - Secondary brand color (purple)
- `dark` - Dark mode colors

### Fonts
Fonts are loaded via `next/font` in `app/layout.tsx`:
- **Inter** - Primary UI font
- **Cal Sans** - Display headings
- **JetBrains Mono** - Code snippets

### Sections
Each homepage section is a separate component in `components/sections/`. Add, remove, or reorder them in `app/page.tsx`.

## 📝 Content Management

All content is managed through the admin dashboard at `/admin`:
1. Sign in with your admin email (magic link)
2. Navigate to the relevant section
3. Add/edit/delete content
4. Changes appear instantly on the public site

### Making Content Public
- **Certificates/Documents** - Toggle "Published"/"Public" checkbox
- **Projects** - Toggle "Published" checkbox
- **Profile Info** - Automatically public once saved

## 🔧 Development

```bash
# Run development server
npm run dev

# Run linting
npm run lint

# Type checking
npx tsc --noEmit

# Format code
npx prettier --write .
```

## 📄 License

MIT License - feel free to use this for your own portfolio!

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For issues or questions:
- Open a GitHub issue
- Check the [Next.js docs](https://nextjs.org/docs)
- Check the [Prisma docs](https://www.prisma.io/docs)

---

Built with ❤️ by Ajay Kumar | Powered by Next.js, TypeScript, and Tailwind CSS