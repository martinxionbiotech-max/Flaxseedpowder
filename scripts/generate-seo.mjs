import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const site = (process.env.PUBLIC_SITE_URL || 'https://chinaflaxseed.com').replace(/\/$/, '');
const dist = 'dist';

if (!site) {
  console.log('[seo] PUBLIC_SITE_URL is empty; skipping production sitemap and llms.txt.');
  process.exit(0);
}

const htmlFiles = [];
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else if (name === 'index.html') htmlFiles.push(full);
  }
}
walk(dist);

const pages = [];
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const rel = '/' + relative(dist, file).replace(/index\.html$/, '').replace(/\\/g, '/');
  const path = rel === '/' ? '/' : rel.replace(/\/$/, '/');
  if (path === '/404/' || /<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i.test(html)) continue;
  const title = (html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '').trim();
  const description = (html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/i)?.[1] || '').trim();
  pages.push({ path, title, description });
}

pages.sort((a, b) => a.path.localeCompare(b.path));
const urls = pages.map((p) => `${site}${p.path}`);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${site}${p.path}</loc></url>`).join('\n')}
</urlset>`;
const index = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${site}/sitemap-0.xml</loc></sitemap>
</sitemapindex>`;

writeFileSync(join(dist, 'sitemap-0.xml'), sitemap);
writeFileSync(join(dist, 'sitemap-index.xml'), index);
writeFileSync(
  join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap-index.xml\n`
);

const sections = new Map();
for (const page of pages) {
  const first = page.path.split('/').filter(Boolean)[0] || 'root';
  if (!sections.has(first)) sections.set(first, []);
  sections.get(first).push(page);
}
const llms = [
  '# DINWEYS — Flaxseed ingredients',
  '',
  '> B2B reference for flaxseed ingredients used in pet food manufacturing. Product specifications, certificates and company details are published only after verification.',
  '',
  `All ${pages.length} indexable pages:`,
  '',
  ...[...sections.entries()].flatMap(([section, items]) => [
    `## ${section}`,
    '',
    ...items.map((p) => `- [${p.title}](${site}${p.path}) — ${p.description}`),
    '',
  ]),
].join('\n');
writeFileSync(join(dist, 'llms.txt'), llms);
console.log(`[seo] wrote sitemap (${pages.length} URLs) and llms.txt`);
