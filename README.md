# Christiano Property Management Platform

AI-powered luxury property management system built with Next.js 15, Puck 0.21, Payload CMS, and property integration APIs.

## 🏗️ Architecture

- **Frontend**: Next.js 15 App Router + React 19 + TypeScript
- **Page Builder**: Puck 0.21 (visual drag-and-drop editor)
- **CMS**: Payload CMS 3
- **Database**: Prisma + PostgreSQL
- **UI Components**: shadcn/ui + Radix UI
- **Styling**: Tailwind CSS + CSS Variables
- **APIs**: Guesty Bookings, NVIDIA NIM, OpenRouter
- **Caching**: Upstash Redis

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Setup environment
cp .env.example .env.local

# Run database migrations
npm run db:migrate

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── admin/             # Admin dashboard
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── PuckEditor.tsx     # Puck page builder
│   ├── ui/                # shadcn/ui components
│   └── ...
├── lib/                   # Utilities & services
│   ├── guesty.ts          # Guesty API client
│   ├── db.ts              # Prisma client
│   ├── puck/              # Puck configuration
│   └── ...
└── puck/                  # Vendored Puck library (0.21)
```

## 🔧 Environment Variables

```env
# Guesty
GUESTY_API_KEY=

# OpenRouter (AI)
OPENROUTER_API_KEY=

# NVIDIA NIM
NVIDIA_API_KEY=

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/christiano

# Redis
UPSTASH_REDIS_URL=
```

## 📋 Features

- ✅ Drag-and-drop page builder (Puck)
- ✅ Property listing management
- ✅ Booking calendar integration (Guesty)
- ✅ AI-powered content generation
- ✅ Responsive design (mobile-first)
- ✅ Dark mode support
- ✅ Admin dashboard
- ✅ API endpoints for all major operations

## 🛠️ Development

```bash
# Build
npm run build

# Production start
npm run start

# Lint
npm run lint

# Database
npm run db:generate    # Generate Prisma client
npm run db:push        # Sync schema
npm run db:migrate     # Create migration
npm run db:reset       # Reset database
```

## 📦 Key Dependencies

- `next@15.1.5` - Framework
- `react@19` - UI library
- `puck@0.21` - Page builder
- `prisma@6.11` - ORM
- `@prisma/client@6.11` - Database client
- `tailwindcss@3.4` - Styling
- `@radix-ui/*` - UI components
- `axios@1.7` - HTTP client
- `ai@6.0` - AI SDK
- `upstash/redis@1.35` - Caching

## 🚢 Deployment

Built for **Vercel** with standalone output configuration.

```bash
npm run build
# Deploy .next/standalone/
```

## 📝 License

Proprietary - Christiano Property Management

## 🤝 Support

For issues or questions, contact the development team.
