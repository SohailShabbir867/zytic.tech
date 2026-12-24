import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { SEO_PAGES } from './src/data/seo.js';

function searchPages() {
  let outDir;
  let origin;
  const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  return {
    name: 'search-page-metadata',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
      const configured = config.env.VITE_SITE_URL?.trim();
      if (configured) {
        const url = new URL(configured);
        if (!['http:', 'https:'].includes(url.protocol) || url.pathname !== '/' || url.search || url.hash) {
          throw new Error('VITE_SITE_URL must be an absolute site origin such as https://example.com');
        }
        origin = url.origin;
      }
    },
    async closeBundle() {
      const template = await readFile(resolve(outDir, 'index.html'), 'utf8');
      for (const [path, page] of Object.entries(SEO_PAGES)) {
        const title = escape(page.title);
        const description = escape(page.description);
        const canonical = origin ? origin + (path === '/' ? '/' : path) : null;
        const organization = origin && path === '/'
          ? `<script type="application/ld+json" id="organization-schema">${JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Zytic',
              url: origin + '/',
              description: SEO_PAGES['/'].description,
            }).replaceAll('<', '\\u003c')}</script>`
          : '';
        const tags = [
          `<meta property="og:title" content="${title}">`,
          `<meta property="og:description" content="${description}">`,
          '<meta property="og:site_name" content="Zytic">',
          '<meta property="og:type" content="website">',
          '<meta name="twitter:card" content="summary">',
          `<meta name="twitter:title" content="${title}">`,
          `<meta name="twitter:description" content="${description}">`,
          ...(organization ? [organization] : []),
          ...(canonical ? [`<link rel="canonical" href="${escape(canonical)}">`, `<meta property="og:url" content="${escape(canonical)}">`] : []),
        ].join('\n    ');
        const html = template
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
          .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/, `<meta name="description" content="${description}" />`)
          .replace('</head>', `${tags}\n  </head>`);
        const dir = path === '/' ? outDir : resolve(outDir, path.slice(1));
        await mkdir(dir, { recursive: true });
        await writeFile(resolve(dir, 'index.html'), html);
      }
      await writeFile(resolve(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n${origin ? `Sitemap: ${origin}/sitemap.xml\n` : ''}`);
      if (origin) {
        const urls = Object.keys(SEO_PAGES).map(path => `  <url><loc>${escape(origin + (path === '/' ? '/' : path))}</loc></url>`).join('\n');
        await writeFile(resolve(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), searchPages()],
  server: {
    port: 5173,
    open: false,
  },
});
