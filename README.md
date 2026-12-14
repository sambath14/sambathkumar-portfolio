# Sambathkumar S — Developer Portfolio

Production-ready React + Vite + TypeScript portfolio for **Sambathkumar S**, Full Stack & React Native Developer based in Chennai, India.

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4 with custom tokens (`tailwind.config.ts`)
- Self-hosted fonts (`@fontsource/plus-jakarta-sans` & `@fontsource/jetbrains-mono`)
- Lazy-loaded Three.js 3D hero scene (`HeroThreeCanvas.tsx`) with reduced-motion & low-power fallback
- Motion scroll reveals (`MotionConfig reducedMotion="user"`) and Lucide icons

## Updating Portfolio Content

All profile details, store links, case studies, skills, experience, and optional links live in one file:

- `src/data/portfolio.ts`

Buttons whose URLs are empty strings (`githubUrl`, `resumePdfUrl`, `demoVideoUrl`, `liveCrmUrl`, `githubRepoUrl`, `apkDownloadUrl`) are hidden automatically until populated.

### Adding Assets & Setting Your Domain

1. **Production Domain (`SITE_URL`)**: Update `SITE_URL` in `src/config/site.ts`. Canonical URL, `og:url`, `og:image`, `twitter:image`, JSON-LD `url`, `robots.txt`, and `sitemap.xml` all read from this single constant during dev & build.
2. **Avatar**: Drop your headshot at `public/avatar.jpg`. While missing, the header renders a neutral `SS` initials badge with zero 404 requests.
3. **App Screenshots**: Drop PNG/WebP screenshots into `public/screens/` and set `screenshotUrl` in `src/data/portfolio.ts`.
4. **Resume PDF**: Place your resume at `public/resume.pdf` and set `resumePdfUrl: '/resume.pdf'`.
5. **Open Graph Social Image**: Replace `public/og-image.svg` (or update `index.html`) with a `1200x630` PNG (`public/og-image.png`) once exported.

## Commands

```bash
npm install        # install dependencies
npm run dev        # start dev server on port 3000
npm run verify     # run content-safety check (no placeholders, forbidden words, or unverified claims)
npm run lint       # TypeScript type-check
npm run build      # runs content-safety verification + production Vite build
```

## Deploying (Vercel / Netlify)

Both `vercel.json` and `netlify.toml` are preconfigured with:
- SPA fallback routing to `/index.html`
- Long-lived immutable caching on `/assets/*`
- Security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Content-Security-Policy`)

### Optional Privacy-Friendly Analytics

Analytics is disabled by default. To enable Plausible or Umami without cookies:
1. Set `VITE_ANALYTICS_SRC` and `VITE_ANALYTICS_DOMAIN` in your hosting environment variables.
2. Add your analytics script domain to `script-src` and `connect-src` in `vercel.json` / `netlify.toml`.
