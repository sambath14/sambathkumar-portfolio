import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';
import { SITE_URL } from './src/config/site';

const normalizedSiteUrl = SITE_URL.replace(/\/+$/, '');

function buildRobotsTxt(siteUrl: string): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
}

function buildSitemapXml(siteUrl: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
}

export default defineConfig(() => {
  const hasPublicAvatar = fs.existsSync(path.resolve(__dirname, 'public/avatar.jpg'));

  return {
    define: {
      __AVATAR_EXISTS__: JSON.stringify(hasPublicAvatar),
    },
    plugins: [
      react(),
      tailwindcss(),
      // Single-source SITE_URL injection for index.html, robots.txt, and sitemap.xml
      {
        name: 'site-metadata-sync',
        transformIndexHtml(html) {
          return html.replace(/__SITE_URL__/g, normalizedSiteUrl);
        },
        configureServer(server) {
          server.middlewares.use('/robots.txt', (_req, res) => {
            res.setHeader('Content-Type', 'text/plain; charset=utf-8');
            res.end(buildRobotsTxt(normalizedSiteUrl));
          });
          server.middlewares.use('/sitemap.xml', (_req, res) => {
            res.setHeader('Content-Type', 'application/xml; charset=utf-8');
            res.end(buildSitemapXml(normalizedSiteUrl));
          });
        },
        generateBundle() {
          this.emitFile({
            type: 'asset',
            fileName: 'robots.txt',
            source: buildRobotsTxt(normalizedSiteUrl),
          });
          this.emitFile({
            type: 'asset',
            fileName: 'sitemap.xml',
            source: buildSitemapXml(normalizedSiteUrl),
          });
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rolldownOptions: {
        output: {
          manualChunks(id: string) {
            if (id.includes('node_modules/three/')) return 'vendor-three';
            if (id.includes('node_modules/motion') || id.includes('node_modules/framer-motion'))
              return 'vendor-motion';
            if (
              id.includes('node_modules/react/') ||
              id.includes('node_modules/react-dom/') ||
              id.includes('node_modules/scheduler/')
            ) {
              return 'vendor-react';
            }
            return undefined;
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
