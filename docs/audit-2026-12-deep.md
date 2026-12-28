# chinaflaxseed.com — 深度审计（Round 2，2026-12-28）

- 对象：`chinaflaxseed.com`，仓库 `main` @ `a603d4d`，Astro 构建 → Cloudflare Workers Static Assets
- 方法：`npm run build` 后跑 `site-audit.py dist`（185 页全量）+ 自写统计（`<main>` 口径 5-gram/8-char Jaccard、词数、schema 计数）
- 对比：Round 1（`5786c60`，2026-12-28 上午）→ 本轮 P1/P2/P3 修复后

## 1. 结构（无变化，健康）

| 指标 | 值 |
|---|---:|
| HTML 页 | 185（92 EN / 92 ZH / 1 根） |
| sitemap URL | 185 |
| noindex | 0 |
| 孤儿页 | 0 |
| 断链 | 0 |
| 点击深度 | 0: 1 · 1: 38 · 2: 91 · 3: 55 |
| h1≠1 | 0 |
| canonical 缺失 | 0 |
| hreflang | 92 对，0 错 |

## 2. Meta

| 指标 | Round 1 | Round 2 |
|---|---:|---:|
| title 中位长度 | 25 | **35** |
| title <30 字符 | 97 | **0** |
| title >60 | 0 | 0 |
| 重复 title / desc / canonical | 0 | 0 |
| desc 中位（EN） | 140–155 全达标 | 全达标 |
| desc <60 字（ZH） | 61 | **0**（现 60–80） |
| `site-audit` 的「desc out of range」 | 92（全是 ZH） | 92（同：该规则按 140–155 拉丁字符，不适用于中文） |

## 3. Schema

| 类型 | 数 |
|---|---:|
| Organization | 565（多节点/页） |
| WebSite | 185 |
| BreadcrumbList | 182（3 个根页无，**有意**，见 `audit-2026-12-technical.md`） |
| FAQPage | 94 |
| Question / Answer | 240 / 240 |
| Product / offers | 30 / 30（AggregateOffer USD 2–20/kg） |
| PropertyValue | 1,083 |
| EducationalOccupationalCredential | 740 |

## 4. 内容深度

| | min | 中位 | max |
|---|---:|---:|---:|
| EN 词（`<main>`） | 506 | **1,366** | 2,184 |
| ZH 汉字 | 786 | **2,010** | 3,689 |

（Round 1：EN 中位 1,320；ZH 中位 1,894 —— 本轮每组 +15 身份段约 +150 词/+250 字）

- 含明确立场/观点句的页（In our view / 我们的观点）：66
- 新增的「身份差异」节：30 个规格页 + 30 个产品页全部覆盖

## 5. 近重复（两套口径）

| 口径 | EN | ZH |
|---|---:|---:|
| 自测（`<main>`，5-gram / 8-char，>0.12） | 212 对，最高 **0.568** | 256 对，最高 **0.633** |
| `site-audit.py`（整页词 5-gram） | — | 422 对，最高 **0.712** |

起点：EN 214 对 / 0.644，ZH 255 对 / 0.702 → **最高值各降 0.076 / 0.069**；最高对仍是同一张 682 词内控参数表 + 共用包装/储存常量造成的结构重叠（模板地板）。

## 6. AIO / 机器可读

| 项 | 值 |
|---|---:|
| llms.txt | 69 KB，370 链接，en 184 / zh 184 节 |
| Markdown 侧车 `index.md` | 185 / 185 |
| HTML `rel="alternate" text/markdown"` | 185 / 185 |
| `Accept: text/markdown` 协商（worker） | 已上线（`718dec7`），`Vary: Accept` |
| FAQPage 页 | 94（Q 240） |

## 7. 评级（满分 100）

| 维度 | 分 | 说明 |
|---|---:|---|
| 技术完整度 | 94 | 0 孤儿/0 断链/0 noindex，185 页三套（HTML/MD/llms）齐全 |
| SEO | 88 | title/desc 全达标，hreflang 92 对；root 面包屑例外（已记录） |
| AIO | 86 | llms/manifest/协商齐；FAQ 94；缺机器可读的「更新时间」聚合 |
| 数据一致性 | 88 | Product 30 / offers 30 / price 一致；Breadcrumb 182 by design |
| 原创性 | 78 | 近重复仍偏高（结构重叠，见 §5） |
| 主观见解 | 66 | 66 页有立场句，但多数只一句，未成体系 |
| 内容深度 | 84 | EN 1,366 / ZH 2,010 中位；min 506 EN 仍薄 |

**综合：84.3 / 100**

## 8. 未做 / 建议

1. **近重复再降**：只剩把 682 词共享表拆成「通用内控表 + 身份差异列」或按身份给不同内控值（需业主数据，不能编）。
2. **最短页**：EN min 506 词 —— 找出这 1–3 页加厚到 700+。
3. **立场密度**：66/185 页有立场句，可扩到 100+（尤其 `/en/specifications/*` 与 `/en/products/*`）。
4. **`site-audit` desc 规则**：CJK 页应换 60–80 字规则，否则每次审计都报 92 条假阳性。


## Round 3 — 全站复查（2026-12-28，立场补齐 + 短页加厚后）

| 指标 | Round 2 | Round 3 |
|---|---:|---:|
| HTML 页 | 185 | 185 |
| title <30 字符 | 0 | 0 |
| ZH desc <60 字 | 0 | 0 |
| EN 词 min / 中位 / max | 506 / 1,366 / 2,184 | **704 / 1,396 / 2,230** |
| ZH 汉字 min / 中位 / max | 786 / 2,010 / 3,689 | **803 / 2,010 / 3,747** |
| 英文页含 stance | 33 / 92 | **82 / 92** |
| 中文页含 stance | 33 / 92 | **79 / 92** |
| 近重复 EN 对 / 最高 | 212 / 0.568 | **211 / 0.545** |
| 近重复 ZH 对 / 最高 | 256 / 0.633 | **253 / 0.609** |
| 孤儿 / 断链 / noindex | 0 / 0 / 0 | 0 / 0 / 0 |
| FAQPage / BreadcrumbList | 94 / 182 | 94 / 182 |

`site-audit.py` 自身输出：click depth 0:1 / 1:38 / 2:91 / 3:55；meta 185/185；JSON-LD 页 185/185；`pages with an explicit stance 82/185`（该脚本只计英文措辞）。

剩余：7 个英文法务页 + `/en/`、`/en/contact/`、`/en/corrections/` 无立场（按口径不加）；ZH 同类 13 页；近重复的结构底是共享内控参数表。


## Round 4 — 全体补齐（2026-12-28 晚）

- 立场覆盖：**英文 92/92、中文 92/92**（法务页、contact、corrections、首页也补齐；中文三个自定义页 specifications/process/haccp 补 `StanceBlock`）
- 中文 description 越界清零（`/zh/about` 81→78、`/zh/cookies` 95→79），`site-audit.py` 的 CJK 60–80 规则同步修正（脚本已改为按语言判定）
- 复测：`description out of range (per-script rule): 0`；EN 中位 1,452 词 / min 729；ZH 中位 213（脚本词）/ 92 min；title / desc / canonical 重复 0
