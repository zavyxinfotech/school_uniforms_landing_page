# Deployment Guide

## Prerequisites
- Node.js 20+ and npm 10+
- Verified environment variables (see `.env.example`)

## Local Build Verification
```bash
npm ci
npm run build
npm run preview
```

## Deploying to Vercel (Recommended)
1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in **Vercel**.
3. Framework Preset: **Vite** (`npm run build`, output directory `dist`).
4. Add Environment Variables in Vercel Project Settings:
   - `VITE_SITE_URL=https://www.teeszone.in`
   - `VITE_ENQUIRY_API_URL=<your-production-api-url>`
   - `VITE_WHATSAPP_NUMBER=<verified-whatsapp-number-with-country-code>`
   - `VITE_ANALYTICS_ID=<optional-ga4-measurement-id>`
5. `vercel.json` is included for SPA fallback routing.
6. Attach your custom domain (`www.teeszone.in`) in Vercel **Settings -> Domains** and configure DNS (`CNAME` / `A` records).

## Deploying to Netlify
1. Connect the repository in **Netlify**.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add the same `VITE_*` environment variables under **Site configuration -> Environment variables**.
5. For SPA routing on Netlify, add a `_redirects` file in `public/` with `/* /index.html 200` if adding client-side routes later.
