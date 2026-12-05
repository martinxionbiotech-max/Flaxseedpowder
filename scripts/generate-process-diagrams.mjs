#!/usr/bin/env node
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const require = createRequire(import.meta.url);
const ts = require('typescript');

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataPath = path.join(repoRoot, 'src/data/processRoutes.ts');
const diagramRoot = path.join(repoRoot, 'public/diagrams');
const palette = {
  paper: '#fbf8f0',
  white: '#ffffff',
  forest: '#1f3b2c',
  soft: '#6d6558',
  clay: '#a65f3d',
};
const CANVAS_WIDTH = 1000;
const CANVAS_HEIGHT = 620;
const NODE_HEIGHT = 88;
const CJK_PATTERN = /[\u3400-\u9fff]/;
const LATIN_WORD_PATTERN = /[A-Za-z]{2,}/;

const source = await readFile(dataPath, 'utf8');
const transpiled = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
  },
}).outputText;
const dataModule = await import(`data:text/javascript;base64,${Buffer.from(transpiled).toString('base64')}`);
const { PROCESS_ROUTES } = dataModule;

if (!Array.isArray(PROCESS_ROUTES) || PROCESS_ROUTES.length !== 9) {
  throw new Error('Expected exactly nine PROCESS_ROUTES.');
}

const slugs = new Set();
for (const route of PROCESS_ROUTES) {
  if (slugs.has(route.slug)) throw new Error(`Duplicate route slug: ${route.slug}`);
  slugs.add(route.slug);
  if (!route.diagramEn || !route.diagramZh) throw new Error(`Missing language diagram path for ${route.slug}`);
  if (route.steps.length < 3 || route.steps.length > 9) throw new Error(`Unsupported step count for ${route.slug}`);
}

function escapeXml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&apos;',
  })[character]);
}

function wrapLabel(text, lang) {
  if (lang === 'zh') {
    const characters = Array.from(text);
    const lines = [];
    for (let index = 0; index < characters.length; index += 10) {
      lines.push(characters.slice(index, index + 10).join(''));
    }
    return lines;
  }

  const words = text.split(/\s+/);
  const lines = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (!current || candidate.length <= 20) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function getLayout(stepCount) {
  const columns = stepCount >= 9 ? 3 : 2;
  const rows = Math.ceil(stepCount / columns);
  const nodeWidth = columns === 3 ? 280 : 310;
  const nodeGap = columns === 3 ? 40 : 160;
  const left = (CANVAS_WIDTH - (columns * nodeWidth + (columns - 1) * nodeGap)) / 2;
  const top = rows === 3 ? 132 : 110;
  const rowGap = rows === 3 ? 77 : 40;

  return { columns, rows, nodeWidth, nodeGap, left, top, rowGap };
}

function positionsFor(steps, layout) {
  return steps.map((step, index) => {
    const row = Math.floor(index / layout.columns);
    const offset = index % layout.columns;
    const column = row % 2 === 0 ? offset : layout.columns - 1 - offset;
    return {
      index,
      row,
      column,
      x: layout.left + column * (layout.nodeWidth + layout.nodeGap),
      y: layout.top + row * (NODE_HEIGHT + layout.rowGap),
      width: layout.nodeWidth,
      optional: Boolean(step.optional),
    };
  });
}

function connector(source, target) {
  const sameRow = source.row === target.row;
  const rightward = target.column > source.column;
  let x1;
  let y1;
  let x2;
  let y2;

  if (sameRow) {
    y1 = source.y + NODE_HEIGHT / 2;
    y2 = y1;
    x1 = rightward ? source.x + source.width + 5 : source.x - 5;
    x2 = rightward ? target.x - 6 : target.x + target.width + 6;
  } else {
    x1 = source.x + source.width / 2;
    x2 = x1;
    y1 = source.y + NODE_HEIGHT + 5;
    y2 = target.y - 6;
  }

  const dash = source.optional || target.optional ? ' stroke-dasharray="8 6"' : '';
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${palette.clay}" stroke-width="2.2" stroke-linecap="round"${dash} marker-end="url(#arrow)"/>`;
}

function renderDiagram(route, lang) {
  const isZh = lang === 'zh';
  const title = isZh ? route.titleZh : route.title;
  const labels = route.steps.map((step) => (isZh ? step.zh : step.en));
  const optionalLabel = isZh ? '可选' : 'Optional';
  const ariaLabel = isZh ? `${title}工艺路线图` : `${title} process route diagram`;
  const fontFamily = isZh
    ? "'Noto Sans SC', 'Microsoft YaHei', sans-serif"
    : 'Arial, Helvetica, sans-serif';
  const layout = getLayout(route.steps.length);
  const positions = positionsFor(route.steps, layout);

  const lines = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${CANVAS_WIDTH}" height="${CANVAS_HEIGHT}" viewBox="0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}" role="img" aria-label="${escapeXml(ariaLabel)}" lang="${isZh ? 'zh-CN' : 'en'}">`,
    `  <title>${escapeXml(ariaLabel)}</title>`,
    '  <defs>',
    '    <marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto" markerUnits="strokeWidth">',
    `      <path d="M0,0 L0,6 L9,3 z" fill="${palette.clay}"/>`,
    '    </marker>',
    '  </defs>',
    `  <rect width="${CANVAS_WIDTH}" height="${CANVAS_HEIGHT}" fill="${palette.paper}"/>`,
    `  <text x="40" y="50" font-family="${fontFamily}" font-size="30" font-weight="700" fill="${palette.forest}">${escapeXml(title)}</text>`,
    `  <line x1="40" y1="77" x2="960" y2="77" stroke="${palette.forest}" stroke-opacity=".18" stroke-width="1"/>`,
  ];

  for (let index = 0; index < positions.length - 1; index += 1) {
    lines.push(`  ${connector(positions[index], positions[index + 1])}`);
  }

  positions.forEach((position, index) => {
    const step = route.steps[index];
    const wrapped = wrapLabel(labels[index], lang);
    if (wrapped.length > 2) {
      throw new Error(`${lang} label needs more than two lines: ${labels[index]}`);
    }
    const optional = Boolean(step.optional);
    const centerX = position.x + position.width / 2;
    const fontSize = optional ? 20 : 22;
    const firstBaseline = wrapped.length === 1 ? position.y + 57 : position.y + 47;
    const tspans = wrapped.map((line, lineIndex) => (
      `<tspan x="${centerX}" y="${firstBaseline + lineIndex * 23}">${escapeXml(line)}</tspan>`
    )).join('');

    lines.push(`  <rect x="${position.x}" y="${position.y}" width="${position.width}" height="${NODE_HEIGHT}" rx="10" fill="${palette.white}" stroke="${optional ? palette.clay : palette.forest}" stroke-width="${optional ? 2.4 : 2}"${optional ? ' stroke-dasharray="8 6"' : ''}/>`);
    lines.push(`  <text x="${position.x + 16}" y="${position.y + 22}" font-family="${fontFamily}" font-size="13" font-weight="600" fill="${palette.soft}">${String(index + 1).padStart(2, '0')}</text>`);
    if (optional) {
      lines.push(`  <text x="${position.x + position.width - 16}" y="${position.y + 22}" text-anchor="end" font-family="${fontFamily}" font-size="13" font-weight="700" fill="${palette.clay}">${escapeXml(optionalLabel)}</text>`);
    }
    lines.push(`  <text text-anchor="middle" font-family="${fontFamily}" font-size="${fontSize}" font-weight="600" fill="${palette.forest}">${tspans}</text>`);
  });

  lines.push('</svg>', '');
  return lines.join('\n');
}

for (const route of PROCESS_ROUTES) {
  const englishText = [route.title, ...route.steps.map((step) => step.en)].join(' ');
  const chineseText = [route.titleZh, ...route.steps.map((step) => step.zh)].join(' ');
  if (CJK_PATTERN.test(englishText)) throw new Error(`CJK in English labels for ${route.slug}`);
  if (LATIN_WORD_PATTERN.test(chineseText)) throw new Error(`English prose in Chinese labels for ${route.slug}`);
  if (/demo|演示/i.test(englishText) || /demo|演示/i.test(chineseText)) throw new Error(`Demo copy in ${route.slug}`);

  for (const lang of ['en', 'zh']) {
    const outputDirectory = path.join(diagramRoot, lang);
    await mkdir(outputDirectory, { recursive: true });
    const outputPath = path.join(outputDirectory, `route-${route.slug}.svg`);
    await writeFile(outputPath, renderDiagram(route, lang), 'utf8');
  }

  await rm(path.join(diagramRoot, `route-${route.slug}.svg`), { force: true });
}

console.log(`Generated ${PROCESS_ROUTES.length * 2} process route diagrams.`);
