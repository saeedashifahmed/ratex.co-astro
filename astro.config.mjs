import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ratex.co',
  output: 'static',
  integrations: [
    tailwind(),
    sitemap(),
  ],
  image: {
    domains: ['blog.ratex.co', 'secure.gravatar.com'],
  },
  vite: {
    ssr: {
      noExternal: ['fuse.js'],
    },
  },
});
