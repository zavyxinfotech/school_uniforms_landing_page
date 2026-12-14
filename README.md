# TeesZone School Uniforms 2027–28 Landing Page

B2B institutional apparel landing page for **TeesZone Clothing Private Limited** (`https://www.teeszone.in/`), built to generate qualified school uniform quotation enquiries for the 2027–28 academic year.

## Features

- **Navy & Yellow Brand Identity**: Tailored corporate apparel manufacturing design system.
- **Conversion-Focused Sections**: Split Hero, Trust Strip, 4 School Apparel Solutions Cards, Why Choose TeesZone, 5-Step Process Timeline, 2027–28 Campaign Panel + Quotation Form, Accessible FAQ Accordion, Contact CTA Strip, and 4-Column Corporate Footer.
- **Validated Quotation Form**: React Hook Form + Zod validation with multi-select apparel requirements, student strength ranges, honeypot spam protection, and transparent Demo/Production submission modes.
- **Responsive & Accessible**: Mobile-first layouts tested across 320px–1920px viewports, semantic HTML5, keyboard-accessible drawer and accordion, and `prefers-reduced-motion` support.
- **SEO Ready**: Canonical URL, Open Graph, Twitter Card, `robots.txt`, `sitemap.xml`, and `LocalBusiness` JSON-LD structured data.

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v3
- Lucide React
- React Hook Form + Zod

## Folder Structure

```text
├── public/
│   ├── favicon.png
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images/
├── src/
│   ├── components/
│   │   ├── floating/
│   │   ├── forms/
│   │   ├── layout/
│   │   ├── sections/
│   │   └── ui/
│   ├── config/
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   ├── services/
│   ├── styles/
│   ├── types/
│   ├── App.tsx
│   └── main.tsx
├── docs/
│   ├── DESIGN_SYSTEM.md
│   ├── FORM_INTEGRATION.md
│   └── DEPLOYMENT.md
├── .env.example
├── vercel.json
└── package.json
```

## Getting Started

### Prerequisites
- Node.js `>= 20`
- npm `>= 10`

### Installation & Commands
```bash
npm install
npm run dev       # Start local development server
npm run build     # Type-check and build production bundle into dist/
npm run preview   # Preview production build locally
npm run lint      # Run ESLint
```

## Environment Variables

Copy `.env.example` to `.env` and configure:

| Variable | Description | Required |
| :--- | :--- | :--- |
| `VITE_SITE_URL` | Canonical site URL (`https://www.teeszone.in`) | Recommended |
| `VITE_ENQUIRY_API_URL` | POST endpoint for quotation enquiries (runs in Demo Mode if unset) | For production form |
| `VITE_WHATSAPP_NUMBER` | Verified WhatsApp business number (e.g. `917550067704`); floating button stays hidden until set | Optional |
| `VITE_ANALYTICS_ID` | Google Analytics measurement ID | Optional |
| `VITE_SOCIAL_*` | Social profile URLs (Instagram, Facebook, YouTube, LinkedIn) | Optional |

## Asset Replacement

Replace photography in `public/images/` while preserving filenames (`hero-school-students.jpg`, `school-uniforms.jpg`, `sports-house-uniforms.jpg`, `event-tshirts.jpg`, `custom-branding.jpg`, `why-teeszone-student.jpg`, `campaign-students.jpg`). Logo assets (`teeszone-logo.png`, `teeszone-logo-stacked.png`, `favicon.png`) are the official TeesZone brand files.

## Deployment

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for Vercel, Netlify, and custom domain setup.

## Attribution

Developed with ❤️ by [ZAVYX InfoTech](https://zavyx.in).
