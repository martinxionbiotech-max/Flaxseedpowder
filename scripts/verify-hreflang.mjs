import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const site = (process.env.PUBLIC_SITE_URL || 'https://chinaflaxseed.com').replace(/\/$/, '');
const dist = 'dist';

const walk = (dir) => {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else if (name === 'index.html') out.push(full);
  }
  return out;
};

const urlFor = (file) => {
  const rel = '/' + relative(dist, file).replace(/index\.html$/, '').replace(/\\/g, '/');
  return rel === '/' ? '/' : rel.replace(/\/$/, '/');
};

const parse = (file) => {
  const html = readFileSync(file, 'utf8');
  const lang = html.match(/<html[^>]*\blang="([^"]+)"/i)?.[1] || '';
  const canonical = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/i)?.[1] || '';
  const alts = [];
  for (const tag of html.match(/<link\b[^>]*>/gi) || []) {
    if (!/rel="alternate"/i.test(tag)) continue;
    const hreflang = tag.match(/hreflang="([^"]+)"/i)?.[1];
    const href = tag.match(/href="([^"]+)"/i)?.[1];
    if (hreflang && href) alts.push({ hreflang, href });
  }
  return { lang, canonical, alts };
};

const errors = [];
const check = (condition, message) => {
  if (!condition) errors.push(message);
};

const enFiles = walk(join(dist, 'en'));
const zhFiles = walk(join(dist, 'zh'));
const zhSet = new Set(zhFiles.map(urlFor));
const enSet = new Set(enFiles.map(urlFor));
check(enFiles.length === 92, `expected 92 English pages, found ${enFiles.length}`);
check(zhFiles.length === 92, `expected 92 Chinese pages, found ${zhFiles.length}`);

for (const file of enFiles) {
  const path = urlFor(file);
  const zhPath = path.replace(/^\/en\//, '/zh/');
  const page = parse(file);
  check(page.lang === 'en', `${path}: html lang is ${page.lang}, expected en`);
  check(page.canonical === `${site}${path}`, `${path}: canonical ${page.canonical}`);
  check(page.alts.length === 3, `${path}: expected 3 hreflang links, found ${page.alts.length}`);
  check(new Set(page.alts.map((alt) => alt.hreflang)).size === page.alts.length, `${path}: duplicate hreflang code`);
  const map = new Map(page.alts.map((alt) => [alt.hreflang, alt.href]));
  check(map.get('en') === `${site}${path}`, `${path}: en alternate missing or wrong`);
  check(map.get('zh-CN') === `${site}${zhPath}`, `${path}: zh-CN alternate ${map.get('zh-CN')}, expected ${site}${zhPath}`);
  check(map.get('x-default') === `${site}/`, `${path}: x-default ${map.get('x-default')}, expected ${site}/`);
  check(zhSet.has(zhPath), `${path}: Chinese counterpart ${zhPath} is missing`);
  if (zhSet.has(zhPath)) {
    const zhPage = parse(join(dist, zhPath, 'index.html'));
    const zhMap = new Map(zhPage.alts.map((alt) => [alt.hreflang, alt.href]));
    check(zhPage.lang === 'zh-CN', `${zhPath}: html lang is ${zhPage.lang}, expected zh-CN`);
    check(zhPage.canonical === `${site}${zhPath}`, `${zhPath}: canonical ${zhPage.canonical}`);
    check(zhPage.alts.length === 3, `${zhPath}: expected 3 hreflang links, found ${zhPage.alts.length}`);
    check(new Set(zhPage.alts.map((alt) => alt.hreflang)).size === zhPage.alts.length, `${zhPath}: duplicate hreflang code`);
    check(zhMap.get('en') === `${site}${path}`, `${zhPath}: en alternate ${zhMap.get('en')}, expected ${site}${path}`);
    check(zhMap.get('zh-CN') === `${site}${zhPath}`, `${zhPath}: zh-CN alternate missing or wrong`);
    check(zhMap.get('x-default') === `${site}/`, `${zhPath}: x-default ${zhMap.get('x-default')}, expected ${site}/`);
  }
}

for (const file of zhFiles) {
  const path = urlFor(file);
  const enPath = path.replace(/^\/zh\//, '/en/');
  check(enSet.has(enPath), `${path}: English counterpart ${enPath} is missing`);
}

const root = parse(join(dist, 'index.html'));
check(root.lang === 'en', `/: html lang is ${root.lang}, expected en`);
check(root.canonical === `${site}/`, `/: canonical ${root.canonical}`);
const rootMap = new Map(root.alts.map((alt) => [alt.hreflang, alt.href]));
check(rootMap.get('en') === `${site}/en/`, `/: en alternate ${rootMap.get('en')}`);
check(rootMap.get('zh-CN') === `${site}/zh/`, `/: zh-CN alternate ${rootMap.get('zh-CN')}`);
check(rootMap.get('x-default') === `${site}/`, `/: x-default ${rootMap.get('x-default')}`);

console.log(`[hreflang] en=${enFiles.length} zh=${zhFiles.length} pairs=${enFiles.length} errors=${errors.length}`);
for (const error of errors) console.error(' - ' + error);
process.exit(errors.length ? 1 : 0);
