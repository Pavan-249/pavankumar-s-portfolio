import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import rehypeImageAttrs from './src/lib/rehype-image-attrs.mjs';

export default defineConfig({
  integrations: [mdx()],
  markdown: {
    rehypePlugins: [rehypeImageAttrs],
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      defaultColor: false,
      wrap: true,
    },
  },
  // Canonical origin for canonical URLs, sitemap and structured data.
  // If a custom domain is added later, changing this one line moves everything.
  site: 'https://pavankumar-s-data-works.vercel.app',
});
