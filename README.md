# Flaxseedpowder — DINWEYS website

DINWEYS 中英文 B2B 网站，面向宠物食品加工用亚麻籽原料；正式域名为 **chinaflaxseed.com**。

品牌是 **DINWEYS**，`CHINA FLAXSEED INGREDIENTS` 是品类入口，不作为独立品牌使用。站点当前为生产构建：输出 canonical、hreflang、sitemap 和 robots.txt；证书编号和产品规格仍以对应文件为准。

## Source documents

原始文档包、展开文件和审计记录：

- `source/DINWEYS_Flaxseed_Powder_Documents_v1.zip`
- `source/unpacked/` — 11 个 Markdown
- `docs/SOURCE_INVENTORY.md`
- `docs/EXECUTION_PLAN.md`

压缩包 SHA-256：

```text
b832e4feb85279357ea6e0dd72c4909decb5bf907b7cc7f9a9847cd4bb64912f
```

## Local build

```bash
npm install
npm run build
npm run dev
```

构建产物在 `dist/`。本地预览：

```bash
npm run preview
```

## Review / production flags

默认是生产构建，域名 `https://chinaflaxseed.com`：

```bash
npm run build
```

构建会输出 canonical、hreflang、sitemap-index.xml、sitemap-0.xml、robots.txt 和 llms.txt。

需要 noindex 审核版时：

```bash
PUBLIC_REVIEW=true PUBLIC_SITE_URL=https://chinaflaxseed.com npm run build
```

联系方式：`martin@dinweys.com` / `+86 13323237275`。本站按业主决定**不做表单**，详见 `docs/EXECUTION_PLAN.md`。

## Routes

```text
/                          language selector
/en/  /zh/                 home
/en/products/  /zh/products/
/en/product-chain/  /zh/product-chain/
/en/products/<slug>/  /zh/products/<slug>/
/en/applications/  /zh/applications/
/en/manufacturing-quality/  /zh/manufacturing-quality/
/en/export-supply/  /zh/export-supply/
/en/about/  /zh/about/
/en/factory/  /zh/factory/
/en/certifications/  /zh/certifications/
/en/rnd-lab/  /zh/rnd-lab/
/en/editorial/  /zh/editorial/
/en/methodology/  /zh/methodology/
/en/corrections/  /zh/corrections/
/en/privacy/  /zh/privacy/
/en/terms/  /zh/terms/
/en/cookies/  /zh/cookies/
/en/accessibility/  /zh/accessibility/
/en/disclaimer/  /zh/disclaimer/
/en/compliance/  /zh/compliance/
/en/resources/  /zh/resources/
/en/contact/  /zh/contact/
/en/quality-assurance/  /zh/quality-assurance/
/en/packaging-logistics/  /zh/packaging-logistics/
/en/technical-data/  /zh/technical-data/
/en/applications/food/  /zh/applications/food/
/en/standards/  /zh/standards/
/en/specifications/  /zh/specifications/
/en/specifications/<slug>/  /zh/specifications/<slug>/
/en/process/  /zh/process/
/en/haccp/  /zh/haccp/
/en/resources/<slug>/  /zh/resources/<slug>/
```

32 篇资源文章/语言（6 个 pillar，英中独立写作）：

```text
Powder & Mesh (6)
Quality, Safety & COA (5)
China Sourcing & Supplier Qualification (5)
Cake, Meal & Oil (5)
Flaxseed for Pet Food (5)
Flaxseed Fractions: Hulls, Gum & Kernel (6)
```

15 项产品身份（11 项核心 + 4 项产业链延伸）：

```text
brown-flaxseed
golden-flaxseed
flaxseed-powder-40-mesh
flaxseed-powder-80-mesh
flaxseed-powder-120-mesh
flaxseed-hulls
flaxseed-cake
flaxseed-oil
flaxseed-gum
flaxseed-cake-powder
defatted-flaxseed-powder
flaxseed-kernel
flaxseed-kernel-oil
flaxseed-hull-powder
full-fat-flaxseed-powder
```

十五项产品身份均由业主确认为自产；十一项核心产品包括原有九项加亚麻籽饼粉、脱脂亚麻籽粉，四项延伸身份为籽仁、籽仁油、壳粉和全脂粉家族页。饼粉和脱脂粉的规格数值仍待约定。测试版已填入演示规格值、包装、储存和 MOQ；数值仅用于网站测试，不是真实 COA。产品页与 `/standards/` 标准页已接入中国标准路径；新增 15 份规格书、9 张核心工艺矢量图、HACCP 管理框架和全产业链页。产品页同时标注 `Pet food ingredient` 与 `Food grade`，但食品级合规文件仍须按产品、批次和目的国核对。

## Content rules

- 中文和英文分别写作，不做逐句直译。
- 不写没有来源的工厂地址、产能、设备、认证、检测值、客户、价格、库存、交期或保质期。
- `Brown/Golden Flaxseed`、`40/80/120 Mesh Powder`、`Flaxseed Hulls`、`Flaxseed Cake`、`Flaxseed Oil`、`Flaxseed Gum` 分开命名。
- 不把 `Food grade` 写成认证；食品级声称必须匹配产品、批次、用途和目的国文件。
- `FDA`、`AAFCO`、`FEDIAF`、`CFIA` 只作为公开参考机构，不写成 DINWEYS 的认证。
- 中国标准要区分 GB、GB/T、LS/T、NY/T；不把行业标准写成国标，不把标准限值写成批次结果。
- 测试版使用演示规格值；正式发布时必须替换为真实批次数据和 COA。
- 不把演示数据写成真实认证、真实 COA 或可交易报价。

## Current checks

Audit object: local production build, current branch. These are build facts, not a promise that a particular deploy is live.

```text
HTML pages: 183 (+ 404 = 184 files)
Languages: en 91 / zh 91 / root selector 1
Articles: 64 (32 EN + 32 ZH)
Product detail pages: 30 (15 identities x 2)
Specification pages: 30 (15 x 2)
Resource pillars: 6 per language
Broken internal links: 0
Unreachable pages: 0
H1 != 1: 0
Duplicate titles: 0
Duplicate descriptions: 0
Noindex pages: 0 (production build)
Article / FAQPage schema: 64 / 94
Markdown sidecars: 183
llms.txt: 366 URL links (183 HTML + 183 markdown)
Pages with external links: 80/87 EN, 80/87 ZH
Near-duplicate pairs: 211 (max 0.483)
Product schema offers: 30 (AggregateOffer; schema only, not visible)
```

生产构建会运行 `scripts/generate-seo.mjs` 生成 sitemap-index.xml、sitemap-0.xml、robots.txt、llms.txt 和 183 份 `index.md` Markdown 侧车；每页 HTML 通过 `rel="alternate" type="text/markdown"` 指向侧车。没有 `PUBLIC_SITE_URL` 时自动跳过。

中文页面的搜索引擎描述按中文字符写作，不使用英文 140–155 字符的阈值；英文页面的 description 已按 140–155 字符校验。

## Pending owner inputs

- 15 项产品中尚未提供的真实 COA、食品/饲料生产资质与目的国准入（当前为审核值）
- 包装、MOQ、交期、月供应量
- 证书编号、机构、范围、有效期
- 籽仁油、壳粉、全脂粉三张产品实拍（籽仁已补）
- 价格单位与按 SKU 的区间；当前 Product schema 有 30 个 schema-only `AggregateOffer`，页面不显示价格
- 法定主体、地址、签约/开票主体的最终书面确认
- 工厂/产品/包装实拍
- 官方邮箱、电话、WhatsApp、工作时间
- 可公开邮箱/电话（不做网站表单）
- 隐私/Cookie/数据保存流程
- 标准版本更新记录（GB 2762、GB 2763、GB 7718/28050 等）
- 工厂实际工艺、设备清单、HACCP 验证记录与 CCP 限值
- 9 份规格书的 DINWEYS 实测值、COA 与生产许可

## Project structure

```text
Flaxseedpowder/
├── README.md
├── package.json
├── astro.config.mjs
├── public/                  # logo, OG image, favicon, robots, headers
├── src/
│   ├── components/          # Header, Footer, PageView, ProductView, ...
│   ├── data/                # site, pages-en, pages-zh, products, references
│   ├── layouts/BaseLayout.astro
│   ├── pages/               # /, /en/*, /zh/*, 404
│   └── styles/global.css
├── source/                  # original document pack + unpacked Markdown
└── docs/                    # inventory, execution plan, audit notes
```


## Branch note

The 2026-12 full-site audit is on branch `audit/master-2026-12`; its corrected build was merged to `main` and deployed on 2026-12-06. The production sitemap has 183 URLs, all returning 200.
