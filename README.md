# Cloudcore Next.js Frontend

A Next.js 14+ App Router starter for Cloudcore CMS.

## Quick Start

```bash
# Install dependencies
npm install

# Configure CMS URL
# Create .env.local file with:
NEXT_PUBLIC_CMS_URL=http://localhost:8787/api/v1

# Start development
npm run dev
```

## Structure

```
app/
├── layout.tsx           # Root layout
├── page.tsx             # Homepage
├── blog/
│   ├── page.tsx         # Blog listing
│   └── [slug]/
│       └── page.tsx     # Single post
└── [...slug]/
    └── page.tsx         # Dynamic pages
components/
└── BlockRenderer.tsx    # Renders CMS content blocks
lib/
└── api.ts               # CMS API client
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_CMS_URL` | Cloudcore CMS API URL (default: `http://localhost:8787/api/v1`) |

## Build & Deploy

```bash
# Build
npm run build

# Start production
npm run start
```

Deploy to Vercel, Netlify, or any Node.js hosting.

## Features

- Server-side rendering (SSR)
- Static site generation (SSG) ready
- SEO-friendly with metadata API
- TypeScript support
- Tailwind CSS styling
