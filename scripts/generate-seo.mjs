import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';

const site = (process.env.PUBLIC_SITE_URL || 'https://chinaflaxseed.com').replace(/\/$/, '');
const dist = 'dist';
// The content and legal library were last reviewed on this date. This is a
// content date, not the build clock: every page currently in dist was part of
// the same published review, so it is a defensible sitemap lastmod value.
const CONTENT_LAST_MODIFIED = '2026-12-06';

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
  pages.push({ path, title, description, file, html });
}

function decodeEntities(value) {
  return value
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)));
}

function stripRaw(value) {
  return decodeEntities(value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
}

function renderInline(value) {
  let text = value;
  text = text.replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, label) => `[${stripRaw(label)}](${href})`);
  text = text.replace(/<img\b[^>]*alt="([^"]*)"[^>]*src="([^"]+)"[^>]*>/gi, (_, alt, src) => `![${alt}](${src})`);
  text = text.replace(/<strong\b[^>]*>([\s\S]*?)<\/strong>|<b\b[^>]*>([\s\S]*?)<\/b>/gi, (_, a, b) => `**${stripRaw(a || b)}**`);
  text = text.replace(/<em\b[^>]*>([\s\S]*?)<\/em>|<i\b[^>]*>([\s\S]*?)<\/i>/gi, (_, a, b) => `*${stripRaw(a || b)}*`);
  text = text.replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, (_, code) => `\`${stripRaw(code)}\``);
  return stripRaw(text);
}

function htmlToMarkdown(html) {
  let body = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || html;
  body = body
    .replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/i, '')
    .replace(/<!--([\s\S]*?)-->/g, '')
    .replace(/<(script|style|noscript|svg|form|button|nav|header|footer)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<figure\b[^>]*>[\s\S]*?<\/figure>/gi, '')
    .replace(/<table\b[^>]*>([\s\S]*?)<\/table>/gi, (_, table) => {
      const rows = [];
      table.replace(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi, (__, row) => {
        const cells = [];
        row.replace(/<(th|td)\b[^>]*>([\s\S]*?)<\/\1>/gi, (___, _tag, cell) => {
          cells.push(renderInline(cell));
          return '';
        });
        if (cells.length) rows.push(`| ${cells.join(' | ')} |`);
        return '';
      });
      if (!rows.length) return '';
      const cellsInFirst = (rows[0].match(/\|/g) || []).length - 1;
      const divider = `| ${Array.from({ length: Math.max(cellsInFirst, 1) }, () => '---').join(' | ')} |`;
      return `\n\n${rows[0]}\n${divider}\n${rows.slice(1).join('\n')}\n\n`;
    })
    .replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_, level, text) => `\n\n${'#'.repeat(Number(level))} ${renderInline(text)}\n\n`)
    .replace(/<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>/gi, (_, text) => `\n\n> ${renderInline(text)}\n\n`)
    .replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, (_, text) => `\n- ${renderInline(text)}`)
    .replace(/<hr\b[^>]*>/gi, '\n\n---\n\n')
    .replace(/<p\b[^>]*>([\s\S]*?)<\/p>/gi, (_, text) => `\n\n${renderInline(text)}\n\n`)
    .replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, text) => `[${renderInline(text)}](${href})`)
    .replace(/<img\b[^>]*alt="([^"]*)"[^>]*src="([^"]+)"[^>]*>/gi, (_, alt, src) => `![${alt}](${src})`)
    .replace(/<strong\b[^>]*>([\s\S]*?)<\/strong>|<b\b[^>]*>([\s\S]*?)<\/b>/gi, (_, a, b) => `**${renderInline(a || b)}**`)
    .replace(/<em\b[^>]*>([\s\S]*?)<\/em>|<i\b[^>]*>([\s\S]*?)<\/i>/gi, (_, a, b) => `*${renderInline(a || b)}*`)
    .replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, (_, text) => `\`${renderInline(text)}\``)
    .replace(/<[^>]+>/g, ' ');
  body = decodeEntities(body)
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return body;
}

for (const page of pages) {
  const markdown = [
    `# ${decodeEntities(page.title)}`,
    '',
    `> ${decodeEntities(page.description)}`,
    '',
    htmlToMarkdown(page.html),
    '',
    `Source: ${site}${page.path}`,
    '',
  ].join('\n');
  writeFileSync(join(dirname(page.file), 'index.md'), markdown);
}

pages.forEach((page) => {
  page.markdownPath = page.path === '/' ? '/index.md' : `${page.path}index.md`;
});


pages.sort((a, b) => a.path.localeCompare(b.path));
const urls = pages.map((p) => `${site}${p.path}`);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${site}${p.path}</loc><lastmod>${CONTENT_LAST_MODIFIED}</lastmod></url>`).join('\n')}
</urlset>`;
const index = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${site}/sitemap-0.xml</loc><lastmod>${CONTENT_LAST_MODIFIED}</lastmod></sitemap>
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
  '> B2B reference for flaxseed ingredients used in pet food manufacturing. DINWEYS publishes 15 internal control specifications; lot COAs and contracts control individual shipments, while certificates and destination documents are confirmed per order.',
  '',
  `All ${pages.length} indexable pages:`,
  '',
  ...[...sections.entries()].flatMap(([section, items]) => [
    `## ${section}`,
    '',
    ...items.map((p) => `- [${p.title}](${site}${p.path}) — ${p.description} (markdown: ${site}${p.markdownPath})`),
    '',
  ]),
].join('\n');
writeFileSync(join(dist, 'llms.txt'), llms);
console.log(`[seo] wrote sitemap (${pages.length} URLs) and llms.txt`);
