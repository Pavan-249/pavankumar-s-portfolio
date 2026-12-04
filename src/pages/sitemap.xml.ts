import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { RESUME_PDF } from '../lib/seo';

// Hand-written sitemap: every page plus the resume PDF, with real lastmod dates
// for articles (taken from frontmatter). Static pages omit lastmod rather than
// claiming a build-time date that search engines would learn to ignore.
export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('`site` must be set in astro.config.mjs to build the sitemap');

  const posts = (await getCollection('blog'))
    .filter(post => !post.data.draft)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const day = (d: Date) => d.toISOString().slice(0, 10);
  const entries: { path: string; lastmod?: string }[] = [
    { path: '/' },
    { path: '/resume' },
    { path: '/blog', lastmod: posts[0] ? day(posts[0].data.date) : undefined },
    ...posts.map(post => ({ path: `/blog/${post.slug}`, lastmod: day(post.data.date) })),
    { path: RESUME_PDF },
  ];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map(({ path, lastmod }) =>
      `  <url><loc>${new URL(path, site).href}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`),
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
