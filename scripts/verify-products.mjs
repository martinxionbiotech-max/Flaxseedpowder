import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(path, 'utf8');
const errors = [];
const check = (condition, message) => {
  if (!condition) errors.push(message);
};

const center = read('dist/en/products/index.html');
check((center.match(/Current core form/g) || []).length === 11, 'product centre: expected 11 Current core form labels');
check((center.match(/Chain extension/g) || []).length === 3, 'product centre: expected 3 Chain extension labels');
check((center.match(/Family entry/g) || []).length === 1, 'product centre: expected 1 Family entry label');
check(center.includes('15 product identities'), 'product centre: missing 15-identity heading');

const status = {
  'brown-flaxseed': 'Current core form',
  'golden-flaxseed': 'Current core form',
  'flaxseed-powder-40-mesh': 'Current core form',
  'flaxseed-powder-80-mesh': 'Current core form',
  'flaxseed-powder-120-mesh': 'Current core form',
  'flaxseed-hulls': 'Current core form',
  'flaxseed-cake': 'Current core form',
  'flaxseed-oil': 'Current core form',
  'flaxseed-gum': 'Current core form',
  'flaxseed-cake-powder': 'Current core form',
  'defatted-flaxseed-powder': 'Current core form',
  'flaxseed-kernel': 'Chain extension',
  'flaxseed-kernel-oil': 'Chain extension',
  'flaxseed-hull-powder': 'Chain extension',
  'full-fat-flaxseed-powder': 'Family entry',
};
for (const [slug, expected] of Object.entries(status)) {
  const html = read(`dist/en/products/${slug}/index.html`);
  check(html.includes(expected), `${slug}: missing status ${expected}`);
}

for (const mesh of ['40', '80', '120']) {
  const html = read(`dist/en/products/flaxseed-powder-${mesh}-mesh/index.html`);
  check(/full-fat whole-seed powder/i.test(html), `${mesh} mesh: missing full-fat whole-seed identity`);
  check(/natural seed oil retained/i.test(html), `${mesh} mesh: missing retained-oil statement`);
  check(/no prior oil extraction or defatting/i.test(html), `${mesh} mesh: missing no-prior-defatting statement`);
  check(!/partially defatted/i.test(html), `${mesh} mesh: public text still mentions partially defatted`);
}

const home = read('dist/en/index.html');
check(/11 current core forms/i.test(home), 'English home: missing 11 core count');
check(/3 chain extensions/i.test(home), 'English home: missing 3 extension count');
check(/1 full-fat powder family entry/i.test(home), 'English home: missing family count');

console.log(`[products] statuses=${Object.keys(status).length} errors=${errors.length}`);
for (const error of errors) console.error(' - ' + error);
process.exit(errors.length ? 1 : 0);
