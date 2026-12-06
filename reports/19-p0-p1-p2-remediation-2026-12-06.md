# P0 / P1 / P2 审计整改报告（2026-12-06）

**站点：** https://chinaflaxseed.com  
**范围：** 185 个可索引页面 + 404；92 组中英文页面；15 个产品身份。  
**提交：** `082736b` (`fix: align product master, specifications and launch evidence`)。  
**本轮目标：** 逐项关闭用户列出的 3 个 P0、5 个 P1、4 个 P2 问题，不以“再写几篇文章”代替数据、状态和结构修复。

## 1. 结论

| 项目 | 结果 |
|---|---|
| P0 40 目身份冲突 | 已统一为全脂整粒粉：整粒研磨、天然油脂保留、无预先提油/脱脂；产品页、规格页、产品链、FAQ、发布检查同步 |
| P0 产品状态不一致 | 已建立 `src/data/productMaster.ts`，全站统一为 11 个现有核心形态 + 3 个产业链延伸 + 1 个家族入口，共 15 个身份 |
| P0 规格技术数据/分析基准 | 30 个规格页逐项显示参数、基准、标准依据/适用性、内控值、方法；产品页显示同一行的基准 |
| P1 根域首页 | `/` 已从语言选择页改为 944 词商业入口，包含制造商、产品、状态、证据、应用和询盘 |
| P1 185 URL 索引 | 新增 `docs/indexing-priority.md`，按 Tier 1/2/3 给出核心页优先、监控指标和竞争处理顺序 |
| P1 92 对中英文页 | `npm run verify:hreflang`：92/92 对，双向 hreflang、canonical、x-default 0 错误 |
| P1 企业能力/认证证据 | 工厂页、认证页、质量页新增“证据包”表：工厂、证书范围、许可证、规格、批次 COA、批次记录、留样、追溯 |
| P1 询盘入口 | 全站移动端固定询盘条（邮件 / 电话·WhatsApp·微信），390px 无横向溢出；仍无表单 |
| P2 文章相似意图 | 32 个 slug ×2 语言新增“本文回答 / 不替代”范围块，数据在 `src/data/articleIntent.ts`；标题和描述无重复 |
| P2 Sitemap lastmod | 185 个 URL 全部带 `<lastmod>2026-12-06</lastmod>`，sitemap index 同步 |
| P2 RUM 说明 | 隐私政策新增 Cloudflare Web Analytics / RUM 专节，并同步 Cookie 政策 |
| P2 Schema 完整验证 | `npm run verify:schema`：30 Product、182 BreadcrumbList、185 Organization、185 WebSite、94 FAQPage，0 解析/字段错误 |

**判定：** 用户列出的 P0 已关闭；P1/P2 的站内可执行项已关闭。仍需业主提供的外部证据（证书编号/范围、批次 COA、实拍、GSC/Cloudflare 后台）不应由站点编造。

## 2. P0 逐项处理

### 2.1 40 目产品身份

**原问题：** 40 目页同时出现“研磨路线待确认”“是否全脂或部分脱脂仍待确认”，而全脂粉家族页把 40/80/120 目定义为全脂粉。产品身份、油脂状态和规格表互相冲突。

**处理：**

- `src/data/products.ts`：40/80/120 目的 `process` 统一为 `Whole-seed milling and screen classification`，`processZh` 为“整粒研磨与筛分分级”。
- `summary` / `processNote` / `description`：明确“full-fat whole-seed powder；natural oil retained；no prior oil extraction or defatting”。
- `src/data/productDetails.ts`：`PRODUCT_OIL_STATUS` 三个目数全部改为同一全脂表述。
- `src/data/specifications.ts`：三个 `SPEC-003/004/005` 的 standard、standardNote、scope、use 改为 full-fat whole-seed；`Crude fat` 仍为内控范围，不再暗示部分脱脂。
- `src/data/specNotes.ts`、`specRelease.ts`、`specDifferentiation.ts`：删除“确认全脂或部分脱脂”的旧检查，改为“确认全脂整粒路线、无预先脱脂并记录含油量”。
- `ProductView.astro`、`ProductChain.astro`、首页/产品中心/产品链文案：同步为全脂整粒粉。

**验收：** 公开构建中 40 目产品页和规格页 `partially defatted` 命中 0；`full-fat` 分别命中 13 和 10 次。

### 2.2 产品状态主数据

**原问题：** 首页说饼粉“不是现有 SKU”，产品中心把“全脂粉家族”并入四项延伸，产品链又把饼粉/脱脂粉列为现有产品；同一身份在不同页面的状态不同。

**处理：**

- 新建 `src/data/productMaster.ts`：
  - `PRODUCT_COUNTS`：total 15、core 11、extension 3、family 1、inHouse 15。
  - `PRODUCT_STATUS_META`：Current core form / Chain extension / Family entry 的中英文名称和解释。
  - `productStatusLabel()` / `productStatusDescription()`：组件统一调用。
- `ProductGrid.astro`：从两组改为三组，显示 11 / 3 / 1；家族页单独一组，不再混入“四项延伸”。
- `ProductChain.astro`：删除未使用的 `route` 状态，图例和节点统一使用 11 / 3 / 1；40/80/120 子节点补“full-fat whole-seed powder”。
- `ProductView.astro`：状态 pill 改为主数据标签。
- `pages-en.ts` / `pages-zh.ts`：首页、产品中心、产品链全部改为 15 个身份、11 个核心、3 个延伸、1 个家族入口；删除“饼粉是待明确路线”“四项延伸”的旧表述。

**验收：** 产品页状态计数 11 Current core form + 3 Chain extension + 1 Family entry；产品中心同样为 11/3/1；产品链图例和文案一致。

### 2.3 规格技术数据与分析基准

**原问题：** 规格表只有“项目 / 标准依据 / DINWEYS 值 / 方法”，没有逐项说明分析基准（原样、干基、占总脂肪酸、溶液条件等），也没有说明标准是“身份参考、方法参考、限值参考还是内部约定”。

**处理：**

- 新建 `src/data/specBasis.ts`：
  - `basisFor(parameter)`：为 59 类参数给出基准，例如原样、干基、占总脂肪酸、mg/kg、CFU/g、25 g、1% 溶液 25°C、MRL 基准、筛分质量百分比等。
  - `applicabilityFor(reference)`：按 GB 2761、GB 2762、GB 2763、GB 29921、LS/T 3317、GB 1886.175、GB/T 8235、GB/T 15681、GB 19300、GB 13078、GB 14881、GB 2760、GB/T 6003.1 等给出适用范围。
- `SpecRow` 增加 `basis`、`basisZh`、`applicability`、`applicabilityZh`；`row()` 自动填充，30 个规格页的每一行都有基准和适用性。
- `SpecificationView.astro`：
  - 新增“分析基准与标准适用性”说明段和 4 条读法。
  - 表格改为 5 列：项目 / 基准 / 标准依据·适用性 / DINWEYS 内控值 / 方法。
  - 表内明确“内控规格，不是批次 COA；合同和批次 COA 控制发货”。
- `ProductView.astro`：产品页规格表在参数下显示基准，并说明单位、基准、方法一起读。
- `docs/SPECIFICATIONS.md` 同步字段说明。

**验收：** 30 个规格页均出现“Analytical basis and standard applicability”/“分析基准与标准适用性”，每页 `Scope:`/`适用性：` 行数与参数行数一致；英文规格页 0 个“To be agreed”。

## 3. P1 逐项处理

### 3.1 根域首页商业化

`src/pages/index.astro` 从 37 行语言选择页重写为商业入口：

- Hero：制造商定位、15 个身份、工厂事实、产品/询盘 CTA。
- Trust strip：20,000 m²、4,000 m²、308 员工、15 身份、11 核心、3 延伸。
- 产品链说明：40/80/120 目为全脂粉，饼粉/脱脂粉为独立身份。
- 6 个产品卡：整粒、mesh powder、kernel/hulls、cake/oil、gum、kernel oil。
- 状态表：11 核心 / 3 延伸 / 1 家族入口。
- 证据表：公司与工厂、产品身份、批次证据、追溯。
- 应用、询盘、语言入口。

**验收：** 根页 `<main>` 944 词，16 个产品链接，英文根页 CJK 0；移动端 390px 无横向溢出。

### 3.2 185 URL 索引策略

新增 `docs/indexing-priority.md`：

- Tier 1（约 89 页）：根页、双语首页、产品中心、产品链、30 个产品页、30 个规格页、10 个公司/证据页、12 个 pillar。
- Tier 2（约 52 页）：32 篇文章 ×2 减去 6 个 pillar ×2 的 cluster。
- Tier 3（约 44 页）：法务、支持、工艺/HACCP、研发、编辑等方法页。
- 明确“只对 Tier 1 请求编入索引”，其余靠 sitemap/内链；给出 GSC 指标、query 竞争处理顺序和不得用批量 noindex 的边界。

### 3.3 92 对中英文页面

新增 `scripts/verify-hreflang.mjs` 并加入 `npm run verify`：

- 92 英文 / 92 中文 / 92 对。
- 每页 canonical 必须等于自身绝对 URL。
- 英文页必须有 `en` 自指、`zh-CN` 指向对应中文页、`x-default` 指向根域。
- 中文页必须有反向 `en`、`zh-CN` 自指、同一 `x-default`。
- 每个语言版本的目标页必须存在；根页单独校验。
- 结果：**0 错误**。

### 3.4 企业能力与认证证据

工厂页、认证页、质量页新增“证据包”：

- 公司登记：法定名称、USCC、海关备案、注册地址。
- 工厂：厂区面积、加工线面积、员工、研发与实验室。
- 证书：ISO 体系、食品生产许可证、饲料生产许可证；范围/编号/有效期标注“可应要求提供”，不编造。
- 产品：15 份内控规格书公开。
- 批次：COA、批次记录、取样点、留样关联、放行决定；只对实际批次出具。
- 追溯：原料批次 → 生产批 → 过程/成品取样 → COA/留样 → 包装批 → 发运。

**验收：** `/en/factory/` 921 词、`/en/certifications/` 946 词、`/en/quality-assurance/` 708 词；中文对应页 1,402 / 1,485 / 1,032 字。

### 3.5 移动端询盘入口

新增 `src/components/MobileRfqBar.astro`，由 `BaseLayout.astro` 全站挂载：

- 手机端固定底部条：`mailto:` 预填主题 + `tel:` 电话/WhatsApp/微信。
- 桌面端 `display: none`；打印隐藏。
- `body` 增加 68px 底部留白，避免遮挡页脚。
- 仍为 0 个 `<form>`，不引入表单端点、Turnstile、D1 或邮件 API。

**验收：** 390px 下根页、产品中心、产品页、规格页、联系页均无横向溢出；询盘条高 59px，`display:grid`，链接为 `mailto:`/`tel:`。

## 4. P2 逐项处理

### 4.1 资源文章相似意图

新增 `src/data/articleIntent.ts`，覆盖 32 个 slug（双语共 64 页），每页显示：

- “本文回答 / This note answers”：该页独有的决策问题。
- “不替代 / It does not replace”：明确边界，避免与同柱文章抢同一承诺。

`ArticleView.astro` 在 hero 与正文之间渲染范围块；`global.css` 增加 `.article-scope-band`。

**验收：** 32/32 英文文章、32/32 中文文章均出现范围块；标题和 description 无重复。

### 4.2 Sitemap lastmod

`scripts/generate-seo.mjs` 增加 `CONTENT_LAST_MODIFIED = '2026-12-06'`，为 185 个 URL 输出 `<lastmod>`，sitemap index 同步。该日期是内容复核日期，不是构建时钟；不伪造每日更新时间。

**验收：** `dist/sitemap-0.xml` 185 个 `<lastmod>`；`sitemap-index.xml` 1 个。

### 4.3 Cloudflare Web Analytics / RUM

隐私政策新增专节，明确：

- Cloudflare Web Analytics 是无 Cookie 的 RUM/性能统计服务。
- 记录聚合页面访问、来源、粗略国家、浏览器/设备类别和 Core Web Vitals（LCP/INP/CLS）。
- 不识别访客、不建立广告受众、不跨站画像；不与邮件询盘合并。
- 若某次部署未启用，则不加载统计脚本。
- 不运行 Google Analytics、广告像素、会话录制或指纹。
- Cookie 政策同步说明：Cloudflare Web Analytics 不增加统计 Cookie。

### 4.4 Schema 完整验证

新增 `scripts/verify-schema.mjs` 并加入 `npm run verify`：

- 解析全部 JSON-LD，0 解析错误。
- Product 30：name、description、absolute url、sku、image、brand、manufacturer `@id`；无 offers 时不得有 availability。
- BreadcrumbList 182：position 连续、name/item 绝对 URL、无重复项。
- Organization 185 / WebSite 185。
- FAQPage 94。
- Organization name 仅 `DINWEYS`，legalName 仅 `Zhangjiakou Dingwei Biotechnology Co., Ltd.`。

**说明：** 182 而不是 185，是因为根页和 `/en/`、`/zh/` 两个首页没有多级面包屑；这三个页面不输出 BreadcrumbList 是预期行为，不是缺失。

## 5. 当前验证摘要

```text
Build: 186 files (185 HTML + 404)
Languages: 92 EN / 92 ZH / 1 commercial root
Product identities: 15 = 11 core + 3 extensions + 1 family
Product pages: 30; specification pages: 30
Articles: 32/language; intent scope blocks: 32/32 each
Hreflang: 92 pairs, 0 errors
Schema: 30 Product, 182 BreadcrumbList, 185 Organization, 185 WebSite, 94 FAQPage, 0 errors
Sitemap: 185 URLs; 185 lastmod values
English descriptions: 0 outliers (140–155)
Titles >60: 0
Forms: 0
Public provenance labels: 0
Root main text: 944 words
Mobile 390px: no horizontal overflow on checked page types
```

### 5.1 线上验证（2026-12-06）

- 线上 sitemap：**185 URL / 185 lastmod = 2026-12-06**；185/185 返回 200，0 个非 200。
- 线上 92 个英文页：canonical、`en` 自指、`zh-CN` 对应、`x-default` 根域全部通过；**0 错误**。
- 线上 schema：**30 Product / 182 BreadcrumbList / 185 Organization / 185 WebSite / 94 FAQPage**；Product URL、sku、image 字段 0 错误。
- 线上根页：包含商业 H1 和 “15 identities, three publication states”；无 `<form>`。
- 线上 40 目产品页：包含 `Full-fat whole-seed powder`、`natural seed oil retained`、`no prior oil extraction`；无 `partially defatted`。
- 线上 40 目规格页：包含 `Analytical basis and standard applicability` 与 `Scope:` 行。
- 线上隐私页：英文 `Cloudflare Web Analytics` / `real-user monitoring (RUM)`，中文 `真实用户监测（RUM）`。
- `www` → 301 裸域；`http` → 301 HTTPS；未知路径 404；HSTS/CSP/X-Content-Type-Options 存在。

## 6. 仍需业主提供的材料

以下不能由写作或代码修复，也不应编造：

1. ISO 体系、食品生产许可证、饲料生产许可证的证书编号、发证机构、范围、地址和有效期。
2. 真实的批次 COA、批次记录、留样记录和追溯样例；公开页只能说明索取路径。
3. 5 个仍使用矢量产品图的身份的真实照片：kernel oil、hull powder、full-fat powder、cake powder、defatted powder。
4. Google Search Console / Bing Webmaster / Cloudflare Analytics 后台权限，用于实际索引和 query 监控。
5. 如要发布证书扫描件或客户案例，需要业主书面授权。

## 7. 相关文件

- `src/data/productMaster.ts` — 产品状态主数据。
- `src/data/specBasis.ts` — 基准与标准适用性映射。
- `src/data/articleIntent.ts` — 32 篇文章的搜索意图范围。
- `src/components/MobileRfqBar.astro` — 移动端询盘条。
- `scripts/verify-hreflang.mjs` — 92 对 hreflang/canonical 验证。
- `scripts/verify-schema.mjs` — Product/Breadcrumb/Organization 验证。
- `docs/indexing-priority.md` — 185 URL 索引优先级。
- `docs/SPECIFICATIONS.md`、`docs/PRODUCT_RANGE.md`、`docs/BUILD_STATUS.md` — 同步文档。
