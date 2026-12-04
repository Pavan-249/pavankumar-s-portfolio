import type { APIRoute } from 'astro';

// Allow every crawler, including AI answer engines (GPTBot, ClaudeBot,
// PerplexityBot, Google-Extended...), and point them at the sitemap.
export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('`site` must be set in astro.config.mjs to build robots.txt');
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site).href}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
