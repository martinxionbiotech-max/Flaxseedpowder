# DINWEYS Flaxseed Powder — Execution Plan

- 项目：DINWEYS 中英文 B2B 网站
- 仓库：`martinxionbiotech-max/Flaxseedpowder`
- 源文档：`source/DINWEYS_Flaxseed_Powder_Documents_v1.zip`
- 源文档 SHA-256：`b832e4feb85279357ea6e0dd72c4909decb5bf907b7cc7f9a9847cd4bb64912f`
- 文档数量：11；37,783 words
- 方案版本：V1（2026-12-04）
- 当前阶段：文档已上传、解压、读取；第一版审核站已建立
- 联系方式决定（2026-12-04）：**不做网站表单**。只使用已验证的邮箱/电话链接；不收集表单数据，不接 Turnstile、D1 或邮件 API。
- 产品范围决定（2026-12-04，业主提供）：**9 项产品身份**——棕色亚麻籽、黄金亚麻籽、40/80/120 目亚麻籽粉、亚麻籽皮、亚麻籽饼、亚麻籽油、亚麻籽胶；除宠物食品配料外，也面向食品级用途。详见 `docs/PRODUCT_RANGE.md`。

---

## 1. 项目目标

把现有 9 份页面草稿 + SEO 规范 + Agent 指导书，落成一个可审核、可部署、可扩展的中英文 B2B 网站：

> **DINWEYS — Specialized Flaxseed Ingredients for Pet Food and Food-Grade Use**

不是宠物品牌站，也不是综合农产品商城。核心读者是：

- 宠物食品生产商（干粮、湿粮、零食、烘焙）
- 食品级亚麻籽原料采购与配方团队
- 宠物食品原料经销商
- 配方/研发、QA/QC、法规与采购团队

核心转化：

1. RFQ / 批量采购询盘
2. TDS / COA / 规格书申请
3. 样品申请
4. 出口文件与目的国要求咨询

---

## 2. 文档审计结论（先读后做）

### 2.1 已有内容可用

- 9 个核心页面的中英文初稿已具备，内容覆盖首页、产品总览、全脂粉、应用、加工质量、出口、关于、资源、联系。
- SEO 规范已明确导航、URL、关键词分工、hreflang、schema、sitemap、RFQ 与上线验收。
- Agent 指南已明确 8 个 Phase、证据登记、产品数据档案、TDS/COA 规则和禁止编造清单。
- 内容整体是“谨慎的 B2B 草稿”，不是空泛营销页；可以直接作为页面文案基础。

### 2.2 必须先解决的冲突

| # | 问题 | 处理 |
|---:|---|---|
| 1 | About 草稿 `/en/about-dinweys/` vs SEO 规范 `/en/about/` | **锁定 `/en/about/`**；中文 `/zh/about/` |
| 2 | Applications 草稿 `/en/applications/flaxseed-ingredients-for-pet-food/` vs 规范 `/en/applications/pet-food/` | **锁定 `/en/applications/pet-food/`**；中文对应 `/zh/applications/pet-food/` |
| 3 | 源文档 Product Range 7 类 vs 业主最新清单 9 项 | **以业主 9 项为准**：棕色/黄金亚麻籽、40/80/120 目粉、皮、饼、油、胶；`Meal` 不再作为本店产品名 |
| 4 | Homepage title 是 `Flaxseed Powder`，与产品页抢同一主词 | 首页改为 `Flaxseed Ingredients for Pet Food and Food Use`；产品页按 9 项独立命名 |
| 5 | 9 个核心页 description 172–228 字符 | 全部重写为 140–155；title 30–60；不套同一句尾巴 |
| 6 | 包装 `20 kg / 25 kg` 只是示例 | 未经企业确认，不进入可发布页面；保留 `[待确认]` 或改为“按订单确认” |
| 7 | Contact 的邮箱/电话/地址/WhatsApp 是占位 | 上线前必须替换；否则只能发布不含联系方式的内部版本 |
| 8 | 工厂/产地/天津港/认证/产能 | 每条都要证据；没有证据就使用中性表述或不发布 |
| 9 | 9 个产品详情页尚未写 | 9 项产品各建一页；身份和目数已确认，规格/COA 仍标 pending |

### 2.3 资料缺口（P0，阻塞发布）

- 最终域名与主域名策略（apex vs www）
- DINWEYS 是品牌、公司还是贸易主体；对外签约/开票主体
- 工厂实际地址；原料产地与工厂地址分开
- 工厂/车间/设备/原料/包装/检测实拍
- 9 项产品的真实工艺、规格、检测方法、COA、供应状态；食品级证据与目的国准入
- 包装规格、MOQ、交期、月供应量
- 认证/注册/出口备案的真实范围与有效期
- 官方邮箱、电话、WhatsApp、工作时间
- 隐私政策、Cookie/分析方案、数据保存期限

---

## 3. 技术方案

### 3.1 推荐栈

| 层 | 选择 | 理由 |
|---|---|---|
| 框架 | **Astro 5** static | 内容站、默认零 JS、构建期生成 SEO 页面 |
| 样式 | Tailwind CSS | 与现有站点体系一致，便于快速做 B2B 设计系统 |
| 部署 | **Cloudflare Pages** | 静态托管、Preview/Production 分离；不做表单后端 |
| 内容 | Markdown/MDX content collections | 9 个核心页 + 产品 + 资源文章可版本化 |
| 联系 | **邮箱/电话链接** | 业主决定不做表单；未确认渠道不发布 |
| 分析 | GA4 或 Cloudflare Web Analytics | 只记录事件，不发送姓名/邮箱/电话 |

### 3.2 语言与路由

- `/`：轻量语言选择页，提供 English / 中文入口，不用 JS 强制跳转。
- `/en/`、`/zh/`：两套独立页面，不用同一 URL 动态替换语言。
- 所有核心页中英文一一对应；未翻译的文章不伪造中文 hreflang。
- 每个语言页 canonical 自指；`hreflang` 双向；`x-default` 指向 `/`。

### 3.3 推荐目录

```text
src/
├── components/
│   ├── Header.astro
│   ├── Footer.astro
│   ├── LanguageSwitcher.astro
│   ├── ProductCard.astro
│   ├── SpecTable.astro
│   ├── EvidenceNote.astro
│   ├── ContactPanel.astro
│   └── SEO.astro
├── layouts/
│   ├── BaseLayout.astro
│   └── PageLayout.astro
├── content/
│   ├── pages/en/
│   ├── pages/zh/
│   ├── products/
│   └── resources/en/
├── data/
│   ├── site.ts
│   ├── products.ts
│   ├── company.ts
│   └── navigation.ts
├── pages/
│   ├── index.astro
│   ├── en/...
│   ├── zh/...
│   ├── sitemap-index.xml.ts
│   └── robots.txt.ts
└── styles/global.css

public/
├── images/
│   ├── products/
│   ├── factory/
│   ├── quality/
│   └── logistics/
├── _headers
└── favicon.svg

docs/
├── SOURCE_INVENTORY.md
├── EXECUTION_PLAN.md
├── evidence/
├── audits/
└── qa/
```

### 3.4 数据模型

产品数据必须单一来源，页面只渲染数据，不在多个 Markdown 里重复维护规格：

```ts
type Product = {
  slug: string;
  nameEn: string;
  nameZh: string;
  processType: 'whole-seed-grinding' | 'mechanical-pressing' | 'defatting' | 'extraction' | 'other';
  productForm: 'powder' | 'meal' | 'cake' | 'oil' | 'hulls' | 'gum';
  supplyStatus: 'regular' | 'made-to-order' | 'partner-supplied' | 'not-confirmed';
  intendedUse: string[];
  specs: SpecValue[];       // value, unit, basis, method, lot, date, lab, type, source
  packaging: PackagingOption[];
  documents: DocumentOffer[];
  evidenceStatus: 'verified' | 'pending' | 'not-publishable';
  lastVerified?: string;
};
```

`SpecValue` 必须带 `basis`、`method`、`source`、`specificationType`（typical / range / guaranteed / batch result）。没有这些字段的数值不渲染。

---

## 4. URL 与页面映射（锁定版）

### 4.1 核心 9 页 ×2 语言

| 页面 | EN | ZH | 主搜索意图 |
|---|---|---|---|
| Home | `/en/` | `/zh/` | flaxseed ingredients for pet food |
| Products | `/en/products/` | `/zh/products/` | flaxseed products / supplier |
| Flaxseed Powder | `/en/products/flaxseed-powder/` | `/zh/products/flaxseed-powder/` | flaxseed powder for pet food |
| Applications | `/en/applications/pet-food/` | `/zh/applications/pet-food/` | flaxseed in pet food |
| Manufacturing & Quality | `/en/manufacturing-quality/` | `/zh/manufacturing-quality/` | flaxseed processing / quality |
| Export Supply | `/en/export-supply/` | `/zh/export-supply/` | flaxseed supplier China / export |
| About | `/en/about/` | `/zh/about/` | DINWEYS flaxseed supplier |
| Resources | `/en/resources/` | `/zh/resources/` | flaxseed ingredient guide |
| Contact / RFQ | `/en/contact/` | `/zh/contact/` | flaxseed powder quote |

### 4.2 产品详情页（仅在有证据后发布）

```text
/en/products/flaxseed-powder/                 已有草稿
/en/products/expeller-pressed-flaxseed-meal/  P1
/en/products/flaxseed-press-cake/             P1
/en/products/defatted-flaxseed-meal/          P1
/en/products/flaxseed-oil/                    P1
/en/products/flaxseed-hulls/                  P2
/en/products/flaxseed-gum/                    P2
```

### 4.3 质量/供应链扩展页（P1/P2）

```text
/en/quality-assurance/       P1
/en/technical-data/          P1 — TDS/COA 申请
/en/packaging-logistics/     P1
/en/flaxseed-origin/         P2 — 原料产地
/en/supplier-qualification/  P2 — 供应商审核文件
/en/technical-support/       P2 — 宠物食品应用技术
```

### 4.4 Resources 文章（先 5 篇 P1）

1. Full-Fat Flaxseed Powder vs. Flaxseed Meal
2. How to Read a Flaxseed Ingredient COA
3. Key Specifications for Full-Fat Flaxseed Powder
4. Flaxseed Press Cake vs. Expeller-Pressed Flaxseed Meal
5. Questions to Ask a Flaxseed Ingredient Supplier in China

后续 7 篇 P2 按 `DINWEYS_SEO_Website_Integration_Spec_v1.md` §9.1 执行。每篇必须有明确主词、一个商业页内链、1–3 篇相关知识内链、真实来源和 `[Simulation]`/`[待确认]` 标注（如适用）。

---

## 5. 分阶段执行

### Phase 0 — 决策与资料冻结（1–2 天，业主）

产出：

- `docs/00-decisions/DOMAIN_AND_HOSTING.md`
- `docs/00-decisions/LEGAL_ENTITY.md`
- `docs/00-decisions/PRODUCT_SUPPLY_STATUS.md`
- `docs/00-decisions/CONTACT_CHANNEL.md`
- `docs/00-decisions/PHOTO_AND_EVIDENCE.md`

必须回答：

- 域名 / www 策略
- 法定主体、地址、出口主体
- 7 类产品各自供应状态
- 可公开的邮箱/电话/WhatsApp
- 可公开邮箱/电话；明确不做网站表单
- 哪些工厂/产品/包装照片有授权

**门禁：** 没有这些决定，可以开发和做内部版本，但不能发布带对应声明的生产页。

### Phase 1 — 文档审计与术语锁定（1 天）

产出：

- `docs/audits/Existing_Content_Audit.md`
- `docs/audits/Content_Gap_Map.md`
- `docs/audits/Terminology_Glossary.md`
- `docs/audits/URL_Map.md`

动作：

- 逐页审计 9 份页面草稿（内容/事实/SEO/中英文一致性）。
- 锁定 9 项产品标准名称（见 `docs/PRODUCT_RANGE.md`）。
- 锁定 URL、H1、title、description、主词。
- 输出缺失资料清单，不覆盖原文件。

验收：9 份草稿均有结论；URL 冲突解决；术语表 0 冲突。

### Phase 2 — 证据与产品数据（2–3 天，和业主并行）

产出：

- `docs/evidence/Evidence_Register.md`
- `docs/evidence/Company_Fact_Sheet.md`
- `docs/evidence/Factory_Capability_Data.md`
- `docs/evidence/Export_Capability_Data.md`
- `docs/evidence/Outstanding_Information_Request.md`
- `src/data/products.ts`（只填已确认字段）

规则：

- 每条声明有来源或 `pending`。
- 不把“用户曾说已准备”当成已核验。
- 9 项产品各建数据档案，空缺保留，不猜。

### Phase 3 — 站点骨架与 9 个核心页（3–4 天）

动作：

- 初始化 Astro 5 + Tailwind + Cloudflare Pages 配置。
- 建立 Layout、Header、Footer、语言切换、导航、Breadcrumb、SEO 组件。
- 把 9 份页面草稿转成 `src/content/pages/en|zh`，保留原文版本。
- 先英文，再中文；中文不做逐句直译。
- 生成 `/` 语言选择页；不强制重定向。
- 页面 metadata 按 30–60 title、140–155 description 重写。
- 每页加入联系 CTA（邮箱/电话，不做表单）、相关产品/资源内链。

验收：18 个核心页可构建；无占位符进入 `indexable` 页面；移动端可读。

### Phase 4 — 产品数据与技术文件（3–4 天）

动作：

- 产品总览页绑定 9 项产品数据。
- 40/80/120 目粉、棕色/黄金亚麻籽、皮、饼、油、胶分别建页；缺规格的字段保留 pending。
- 建食品级应用页，与宠物食品应用分开表述。
- 建 Standards 矩阵页，区分 GB、GB/T、LS/T、NY/T，并标注 40/80/120 目粉没有专门已发布国标。
- 建 TDS 模板、COA 空白模板、产品比较矩阵、质量声明、包装储存指南。
- 不生成虚构 COA；不把典型值写成保证值。

验收：产品命名 0 冲突；每个数值有来源/待确认；9 个产品页均有数据档案。

### Phase 5 — 质量、产地、包装、出口文件（2–3 天）

动作：

- 建 Quality Assurance、Technical Data、Packaging & Logistics 页面。
- Origin & Sourcing 仅在产地证据充分时发布；否则保留草稿。
- Export Documentation 只列文件类别，不承诺每单必给。
- 研究美国/欧盟/加拿大/澳大利亚要求，引用官方来源和访问日期。

验收：不混淆原料产地/工厂地址/天津港；不承诺所有国家可进口；法规页有来源。

### Phase 6 — Resources 内容库（3–5 天）

动作：

- 先发 5 篇 P1；每篇按 spec 模板写。
- 每篇至少一个商业页上下文内链。
- 文章与产品/质量/出口页双向链接。
- 没有真实数据时写原理型说明，明确标注“行业通用/待确认”。

验收：5 篇 P1 可读、可引用、无关键词堆砌；0 孤儿文章。

### Phase 7 — SEO、Schema、联系链接、分析（2–3 天）

动作：

- 生成 sitemap index；只含 canonical、200、可索引页。
- robots.txt；Preview 环境 noindex。
- 每页 canonical / hreflang / OG / Twitter card。
- Organization、WebSite、BreadcrumbList、Product（真实字段）、Article。
- 联系：只使用已验证的邮箱/电话链接；**不建表单**、不收集表单数据、不接 Turnstile/D1/邮件 API。
- 分析事件：`click_email`、`click_phone`；不发送姓名、邮箱、电话等 PII。

验收：sitemap 集合 = 可索引页面；hreflang 双向；邮箱/电话链接可用且不伪造；无表单端点。

### Phase 8 — QA 与上线（2 天）

动作：

- `npm run build`；全量 HTML 扫描；title/description/H1/canonical/hreflang。
- 0 broken internal links；0 orphan；0 placeholder in indexable pages。
- 移动端、邮箱/电话链接、404、301、OG 图、图片尺寸。
- 事实核验：工厂/产地/产能/认证/出口/COA/包装/保质期。
- 部署 Preview → 人工审核 → Production。

验收：`docs/qa/Final_Content_QA_Report.md`、`Claim_Verification_Report.md`、`Outstanding_Items.md` 全部完成；未解决项明确阻断。

---

## 6. 内容标准

### 6.1 每个核心页必须回答

- 这个页面面向谁？
- 它解决哪个采购/技术问题？
- DINWEYS 的差异化和证据是什么？
- 读者下一步做什么（RFQ / TDS / 样品 / 文章）？
- 哪些数字/声明还不能发布？

### 6.2 英文

- 国际 B2B 采购/技术英语，不用 consumer pet 品牌语气。
- 避免 `We are committed to...`、`Best quality...`、`years of experience` 等无证据套话。
- 事实 → 解释 → 对买家的意义。
- 不写通用添加量、健康功效、疾病治疗。

### 6.3 中文

- 独立撰写，不逐句直译。
- 产品名、工艺、单位、检测方法与英文一致。
- 技术词保留英文原词/缩写（TDS、COA、ALA、PV、AV）。

### 6.4 证据分级

每个重要声明标记：

- `confirmed`：有企业文件/原始资料
- `pending`：待企业确认
- `regulatory`：待法规核验
- `editorial`：行业通用说明/工程分析
- `simulation`：桌面推演，必须标注假设

---

## 7. 质量门禁

### 7.1 页面门禁

- [ ] 每页 1 个 H1
- [ ] title 30–60 字符
- [ ] description 140–155 字符
- [ ] canonical 自指
- [ ] hreflang 双向，仅指向真实页面
- [ ] 无 `[待确认]` / `YOUR-DOMAIN` / `TODO` 进入 indexable 页面
- [ ] 无编造认证、产能、客户、价格、库存、检测值
- [ ] 产品名/工艺与术语表一致
- [ ] 至少一个上下文商业内链和一个 RFQ CTA

### 7.2 站点门禁

- [ ] `npm run build` 0
- [ ] sitemap 只含 200/canonical/indexable
- [ ] robots 正确
- [ ] 0 broken links / 0 orphan
- [ ] 404 正常
- [ ] www/apex 唯一
- [ ] OG 图 1200×630 且可访问
- [ ] Schema 可解析且与可见内容一致
- [ ] 移动端邮箱/电话链接可用
- [ ] 无密钥/个人信息进入前端或分析事件

### 7.3 内容门禁

- [ ] 9 个核心页英中齐全
- [ ] 9 项产品数据档案齐全（可含 pending）
- [ ] 5 篇 P1 文章完成
- [ ] 所有工厂/产地/出口声明有证据或中性表述
- [ ] 所有法规内容有官方来源和访问日期
- [ ] 所有产品参数有单位、基准、方法、来源或待确认标记

---

## 8. 风险登记

| 风险 | 级别 | 处理 |
|---|---|---|
| 把品牌名当法定主体 | P0 | Phase 0 确认；About/Contact/Organization 统一 |
| 把“原料产地”写成“自有农场” | P0 | 只写采购区域；无证据不写自有 |
| 把天津港写成“近距离优势” | P1 | 有地址/距离/运输证据才写具体；否则用“via Tianjin Port” |
| 把行业工艺写成 DINWEYS 实际工艺 | P0 | 工艺页只写已确认路线；未确认用 `[待确认]` |
| 把典型值写成保证值 | P0 | 数据模型强制 `specificationType` |
| 把研究数据当 COA | P0 | 研究/检测分栏；COA 只来自真实批次 |
| 中英文事实不一致 | P1 | 术语表 + 双语逐页校对 |
| 9 个页面互相抢词 | P1 | URL/主词锁定；首页不抢 powder 主词 |
| 误加表单收集 PII | P0 | **不做表单**；只保留邮箱/电话链接，不建表单端点 |
| 用网络图冒充工厂/产品 | P0 | 只使用授权实拍；否则用明确示意/占位 |
| 文章批量生成、无证据 | P1 | 先 5 篇 P1；每篇有来源和人工审核 |

---

## 9. 时间与人力

前提：业主在 Phase 0/2 及时提供资料。

| 阶段 | 工时 | 说明 |
|---|---:|---|
| Phase 0 | 1–2 天 | 业主决策 |
| Phase 1 | 1 天 | 文档审计/术语/URL |
| Phase 2 | 2–3 天 | 证据/产品数据（并行） |
| Phase 3 | 3–4 天 | Astro 骨架 + 18 核心页 |
| Phase 4 | 3–4 天 | 产品数据/技术文件/产品页 |
| Phase 5 | 2–3 天 | 质量/产地/包装/出口 |
| Phase 6 | 3–5 天 | 5 篇 P1 文章 |
| Phase 7 | 2–3 天 | SEO/Schema/邮箱链接/分析 |
| Phase 8 | 2 天 | QA/Preview/上线 |

**总计：约 19–27 个工作日**；若资料延迟，网站可以先做内部版本，但不能带未核实声明上线。

---

## 10. 立即执行（未来 48 小时）

1. **锁定 URL 与术语**（Phase 1 的前半）：About `/en/about/`、Applications `/en/applications/pet-food/`；9 项产品标准名（`docs/PRODUCT_RANGE.md`）。
2. **生成文档审计表**：9 份页面 × 内容/事实/SEO/双语/内链。
3. **建立 Evidence Register 空表**，把 9 项产品和公司声明逐条列入。
4. **初始化 Astro 骨架**：`/`, `/en/`, `/zh/`, Layout, Header/Footer, SEO 组件；不填入未核实数据。
5. **先做首页 + Product Range + Flaxseed Powder 三页的英文内部版本**，作为设计/结构样板。
6. **把 Phase 0 资料请求发给业主**：域名、主体、产品供应状态、规格、COA、照片、可公开邮箱/电话（不做表单）。

完成标准：仓库中出现可构建的 Astro 骨架、3 个英文样板页、审计表和证据空表；所有未确认字段显示 `[待确认]`，不会被误发布。

---

## 11. 本方案的边界

- 本方案不替代业主对工厂、产品、法规和出口资质的确认。
- 不承诺搜索排名、流量或询盘数量。
- 不在没有真实数据时生成 COA、检测值、客户案例、认证或工厂产能。
- 不建网站表单；只用已验证的邮箱/电话链接。
- 不把 `data.daoismhub.com` 或其他项目的组件/数据直接复用到本项目。
