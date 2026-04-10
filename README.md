# Cloudcore Next.js Frontend

![CI](https://github.com/cloudcore-cms/cloudcore-next/actions/workflows/ci.yml/badge.svg)

A Next.js App Router starter for [Cloudcore CMS](https://github.com/cloudcore-cms/cloudcore-cms).

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/cloudcore-cms/cloudcore-next)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/cloudcore-cms/cloudcore-next)
[![Deploy to Cloudflare Pages](https://deploy.workers.cloudflare.com/button)](https://dash.cloudflare.com/?to=/:account/pages/new/provider/github)

## Quick Start

```bash
npm install
cp .env.example .env.local
# Edit .env.local: set your CMS or Public API URL
npm run dev
# http://localhost:3000
```

## Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_CMS_URL` | Cloudcore API URL (default: `http://localhost:8787/api/v1`) |

For production, point at the [Public API](https://github.com/cloudcore-cms/cloudcore-api) (e.g., `https://api.yourdomain.com`).

## Deploy

```bash
npm run build
```

**Vercel:** Click the button above or `npx vercel`

**Netlify:** Click the button above or `npx netlify deploy --build`

**Cloudflare Pages:** Requires `@cloudflare/next-on-pages`

## License

MIT
