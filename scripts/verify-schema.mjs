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
const asArray = (value) => (Array.isArray(value) ? value : value ? [value] : []);
const nodes = [];
const parseErrors = [];
const files = walk(dist);
for (const file of files) {
  const html = readFileSync(file, 'utf8');
  for (const match of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const data = JSON.parse(match[1]);
      const graph = data['@graph'] ? asArray(data['@graph']) : [data];
      for (const node of graph) nodes.push({ file, path: urlFor(file), node });
    } catch (error) {
      parseErrors.push(`${urlFor(file)}: ${error.message}`);
    }
  }
}

const errors = [];
const check = (condition, message) => {
  if (!condition) errors.push(message);
};
const typeOf = (node) => (Array.isArray(node['@type']) ? node['@type'] : [node['@type']]).filter(Boolean);
const isType = (node, type) => typeOf(node).includes(type);

const products = nodes.filter(({ node }) => isType(node, 'Product'));
const breadcrumbs = nodes.filter(({ node }) => isType(node, 'BreadcrumbList'));
const organizations = nodes.filter(({ node }) => isType(node, 'Organization'));
const websites = nodes.filter(({ node }) => isType(node, 'WebSite'));
const faqPages = nodes.filter(({ node }) => isType(node, 'FAQPage'));

check(parseErrors.length === 0, `JSON-LD parse errors: ${parseErrors.join(' | ')}`);
check(products.length === 30, `expected 30 Product nodes, found ${products.length}`);
// 182 = 185 pages minus the three root pages (/, /en/, /zh/). The roots sit at the top of the hierarchy, so they intentionally emit no BreadcrumbList; the >=2 item rule below is what keeps a one-item trail from being shipped.
check(breadcrumbs.length === 182, `expected 182 BreadcrumbList nodes, found ${breadcrumbs.length}`);
check(websites.length === 185, `expected 185 WebSite nodes, found ${websites.length}`);
check(faqPages.length === 94, `expected 94 FAQPage nodes, found ${faqPages.length}`);

for (const { node, path } of products) {
  check(Boolean(node.name), `${path}: Product missing name`);
  check(Boolean(node.description), `${path}: Product missing description`);
  check(Boolean(node.url && node.url === `${site}${path}`), `${path}: Product url ${node.url}, expected ${site}${path}`);
  check(Boolean(node.sku), `${path}: Product missing sku`);
  check(Boolean(node.image), `${path}: Product missing image`);
  check(Boolean(node.brand && node.brand.name), `${path}: Product missing brand`);
  check(Boolean(node.manufacturer && node.manufacturer['@id']), `${path}: Product manufacturer missing @id`);
  check(Boolean(node.offers), `${path}: Product missing offers`);
  if (node.offers) {
    check(node.offers['@type'] === 'AggregateOffer', `${path}: Product offers is not an AggregateOffer`);
    check(node.offers.priceCurrency === 'USD', `${path}: Product offers currency is not USD`);
    check(Number(node.offers.lowPrice) === 2, `${path}: Product offers lowPrice is not 2`);
    check(Number(node.offers.highPrice) === 20, `${path}: Product offers highPrice is not 20`);
    check(Number(node.offers.offerCount) === 1, `${path}: Product offers offerCount is not 1`);
    const priceSpec = node.offers.priceSpecification;
    check(Boolean(priceSpec && priceSpec['@type'] === 'UnitPriceSpecification'), `${path}: Product offers priceSpecification is not a UnitPriceSpecification`);
    check(Boolean(priceSpec && priceSpec.unitText === 'kg'), `${path}: Product offers unit is not kg`);
    check(Boolean(priceSpec && priceSpec.priceCurrency === 'USD'), `${path}: Product offers priceSpecification currency is not USD`);
    check(Number(priceSpec && priceSpec.price) === 2, `${path}: Product offers unit price is not 2`);
    check(Number(priceSpec && priceSpec.minPrice) === 2, `${path}: Product offers min unit price is not 2`);
    check(Number(priceSpec && priceSpec.maxPrice) === 20, `${path}: Product offers max unit price is not 20`);
  }
  check(!node.availability, `${path}: Product has availability without an explicit availability policy`);
}

for (const { node, path } of breadcrumbs) {
  const items = asArray(node.itemListElement);
  check(items.length >= 2, `${path}: BreadcrumbList has fewer than two items`);
  const seen = new Set();
  for (const [index, item] of items.entries()) {
    check(item.position === index + 1, `${path}: Breadcrumb position ${item.position}, expected ${index + 1}`);
    check(Boolean(item.name), `${path}: Breadcrumb item missing name`);
    check(Boolean(item.item && item.item.startsWith(`${site}/`)), `${path}: Breadcrumb item missing absolute URL`);
    const key = `${item.name}|${item.item}`;
    check(!seen.has(key), `${path}: duplicate breadcrumb item ${key}`);
    seen.add(key);
  }
}

const orgNames = new Set();
const orgLegalNames = new Set();
for (const { node, path } of organizations) {
  check(Boolean(node.name), `${path}: Organization missing name`);
  if (node.name) orgNames.add(node.name);
  if (node.legalName) orgLegalNames.add(node.legalName);
  if (node.url) check(node.url.startsWith(`${site}`), `${path}: Organization url ${node.url}`);
  if (node.logo) {
    const logo = typeof node.logo === 'string' ? node.logo : node.logo.url;
    check(Boolean(logo && logo.startsWith(`${site}/`)), `${path}: Organization logo is not an absolute site URL`);
  }
}
check(orgNames.size <= 2, `unexpected Organization name variants: ${[...orgNames].join(' | ')}`);
check(orgLegalNames.size <= 2, `unexpected legalName variants: ${[...orgLegalNames].join(' | ')}`);

const offerCount = products.filter(({ node }) => node.offers).length;
console.log(`[schema] pages=${files.length} Product=${products.length} offers=${offerCount} BreadcrumbList=${breadcrumbs.length} Organization=${organizations.length} WebSite=${websites.length} FAQPage=${faqPages.length} errors=${errors.length}`);
for (const error of errors) console.error(' - ' + error);
process.exit(errors.length ? 1 : 0);
