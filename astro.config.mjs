import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel/static';
import sitemap from '@astrojs/sitemap';

// EchoFlow landing page — static, zero-runtime-framework Astro site.
export default defineConfig({
  site:
    process.env.PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'https://echoflow.adityavs.space'),
  server: { port: 4321, host: true },
  integrations: [
    sitemap({
      changefreq: 'monthly',
      lastmod: new Date(),
      serialize(item) {
        const path = new URL(item.url).pathname.replace(/\/$/, '') || '/';
        if (path === '/') return { ...item, changefreq: 'weekly', priority: 1.0 };
        if (path === '/download' || path === '/changelog') return { ...item, changefreq: 'weekly', priority: 0.9 };
        const depth = path.split('/').length - 1;
        return { ...item, priority: depth === 1 ? 0.8 : 0.7 };
      },
    }),
  ],
  adapter: vercel({
    webAnalytics: { enabled: true },
  }),
});
