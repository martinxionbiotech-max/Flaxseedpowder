# DINWEYS 全站 SEO 与网站技术整合规范

**文件名称：** DINWEYS_SEO_Website_Integration_Spec_v1.md  
**版本：** V1.0  
**用途：** 交付给网站开发人员、Codex 或其他建站 Agent，作为 DINWEYS 中英文 B2B 网站的结构、SEO、内容治理、转化及上线实施依据。  
**品牌：** DINWEYS  
**网站定位：** Specialized Flaxseed Ingredients for Pet Food Manufacturing  
**核心主题：** 宠物食品加工专用亚麻籽原料  
**重要说明：** 当前尚未提供最终域名、工厂法定主体信息、完整产品规格、工厂实际地址及认证资料。文中以 `YOUR-DOMAIN.com`、`[待确认]` 等占位符表示，不得擅自补造。

---

## 0. 本规范的实施原则

1. **先准确，再扩展。** 产品名称、加工方式、规格、质量指标、出口注册与目的国准入必须与真实资料一致。
2. **英文优先，中文同步。** 英文站作为主要海外获客入口，中文站提供对应信息；两种语言必须分别编辑、校对和维护，不以机械直译代替专业本地化。
3. **一个页面对应一个主要搜索意图。** 不让首页、产品系列页和核心产品页互相争夺完全相同的主关键词。
4. **SEO 服务于采购决策。** 每个主要页面都应说明产品、工艺、适用场景、采购信息或供应能力，并提供清晰的 RFQ 入口。
5. **不伪造信任信号。** 不虚构工厂规模、年产能、产线数量、检测结果、证书、出口注册、客户案例、评论、价格和库存。
6. **不制造低价值页面。** 不为关键词组合批量生成只有国家名、产品名不同的薄内容页面；每篇知识文章必须有实际采购或技术价值。
7. **所有 SEO 技术实现以正式域名为准。** 上线前统一替换占位域名，并测试最终渲染 HTML，而不只检查源代码模板。

---

# 1. 网站定位与信息架构

## 1.1 品牌核心表达

**English:** Specialized in Flaxseed. Focused on Pet Food Ingredients.  
**中文：** 专注亚麻籽深加工，服务宠物食品原料制造。

辅助表达：

- Flaxseed Ingredients for Pet Food Manufacturing
- From Northern China's Flaxseed-Sourcing Region to Global Ingredient Supply
- Specialized Processing. Competitive Sourcing. Export-Oriented Support.

“原料产地位于内蒙古”“靠近天津港”“自有专业工厂”“出口服务能力”等表述，必须分别由原料采购地、工厂所在地、实际运输路线和企业资质等证据支持。原料产地不等于工厂所在地。

## 1.2 主导航建议

| 导航 | English | 中文 | 主要任务 |
|---|---|---|---|
| 1 | Home | 首页 | 讲清品牌定位、核心产品和差异化 |
| 2 | Products | 产品中心 | 展示亚麻籽产品矩阵并导向产品详情 |
| 3 | Applications | 应用领域 | 解释宠物食品加工应用与原料选择 |
| 4 | Manufacturing & Quality | 生产与质量 | 证明加工工艺、质量管理和批次控制 |
| 5 | Export Supply | 出口供应 | 说明国际采购、文件和物流支持边界 |
| 6 | About DINWEYS | 关于我们 | 建立企业身份、产地和专业化认知 |
| 7 | Resources | 行业知识 | 承接问题型搜索流量，支持采购决策 |
| 8 | Contact / RFQ | 联系 / 采购询盘 | 获取报价、规格书、样品和技术询盘 |

语言切换建议：`EN | 中文`。所有页面都应提供清晰的语言切换链接；不得把访客强制重定向到无法访问或不存在的语言页面。

## 1.3 推荐 URL 结构

正式域名未确认，以下以 `https://YOUR-DOMAIN.com` 为示例。全站统一使用 HTTPS、小写字母、连字符、尾斜杠策略；不要混用带斜杠和不带斜杠的可索引版本。

```text
/
├── en/
│   ├──                         # English Home
│   ├── products/                # Product Range
│   ├── products/flaxseed-powder/
│   ├── applications/pet-food/
│   ├── manufacturing-quality/
│   ├── export-supply/
│   ├── about/
│   ├── resources/
│   │   ├── ingredient-guide/
│   │   ├── processing-quality/
│   │   ├── pet-food-applications/
│   │   └── sourcing-export/
│   └── contact/
│
└── zh/
    ├──                         # 中文首页
    ├── products/
    ├── products/flaxseed-powder/
    ├── applications/pet-food/
    ├── manufacturing-quality/
    ├── export-supply/
    ├── about/
    ├── resources/
    │   ├── ingredient-guide/
    │   ├── processing-quality/
    │   ├── pet-food-applications/
    │   └── sourcing-export/
    └── contact/
```

### URL 规则

- `/` 建议作为语言选择/默认入口，至少提供清晰的 English 和中文入口。可以是轻量品牌入口，不建议依赖客户端脚本才能呈现主要链接。
- `/en/`、`/zh/` 分别作为英文和中文首页。
- 英文与中文页面必须有独立 URL，不要用同一 URL 根据浏览器语言动态替换主体正文。
- 文章 URL 使用主题词而不是日期，例如 `/en/resources/ingredient-guide/full-fat-flaxseed-powder/`。
- URL 一经发布后尽量不改；若必须更改，设置一对一 301，并更新内链、canonical 和 sitemap。
- 暂未完成中文翻译的英文文章，不要伪造一个内容近似或空白的中文 hreflang 版本。

### 后续第二阶段可增加的独立产品详情页

以下页面是建议的产品扩展，不代表目前已获得全部产品规格或已完成对应页面正文。只有在确认实际供应状态、加工工艺和规格后才上线：

```text
/en/products/expeller-pressed-flaxseed-meal/
/en/products/flaxseed-press-cake/
/en/products/defatted-flaxseed-meal/
/en/products/flaxseed-oil/
/en/products/flaxseed-hulls/
/en/products/flaxseed-gum/
```

中文页面应逐一对应。若某产品只是合作供应或按订单组织，应在页面中准确标注，不要暗示为 DINWEYS 自有工厂常规生产。

---

# 2. 产品命名与内容数据标准

## 2.1 DINWEYS 统一产品名称

| 中文名称 | 推荐英文名称 | 工艺定义 / 内容使用规则 |
|---|---|---|
| 全脂亚麻籽粉 | Full-Fat Flaxseed Powder | 整粒亚麻籽直接研磨，保留原料天然油脂；需用检测数据确认脂肪含量范围 |
| 压榨亚麻籽饼 | Flaxseed Press Cake | 亚麻籽经机械压榨提油后形成的饼状产品；不等同于研磨后的 meal |
| 压榨亚麻籽粕 | Expeller-Pressed Flaxseed Meal | 机械压榨后的固体物料经进一步破碎/研磨形成的 meal；以实际工艺为准 |
| 脱脂亚麻籽粕 | Defatted Flaxseed Meal | 经脱脂工艺处理后的亚麻籽粕；必须确认是机械压榨、溶剂提取或其他工艺 |
| 亚麻籽油 | Flaxseed Oil | 亚麻籽提取油；需要确认压榨、过滤、精炼等工艺和食/饲料用途 |
| 亚麻籽皮 | Flaxseed Hulls | 亚麻籽外壳/种皮相关原料；必须确认实际分离方式和产品定义 |
| 亚麻籽胶 | Flaxseed Gum / Flaxseed Mucilage | 亚麻籽胶质/黏液质提取物；明确提取、纯化和用途规格 |

### 产品文案硬性规则

- `Flaxseed Powder` 不得自动等同于 `Flaxseed Meal`。
- `Press Cake` 是饼状压榨产物；`Meal` 通常指进一步加工后的粕类原料。页面应按实际产品形态和当地饲料原料定义使用名称。
- `Defatted` 不能自动推断为 `Solvent-Extracted`。只有工艺文件确认后才能使用 `Solvent-Extracted Flaxseed Meal`。
- 不将全脂、压榨、脱脂三种产品共用同一张规格表或 COA 示例。
- 产品是否可用于宠物食品、饲料或特定国家市场，要以目的地法规、产品身份和实际文件核实，不用单一“Pet Food Grade”标签覆盖所有市场。

## 2.2 产品主数据字段

建议在 CMS / Markdown frontmatter / JSON 数据中统一维护以下字段：

| 字段 | 要求 |
|---|---|
| product_name_en / zh | 中英文产品名 |
| product_slug | 唯一 URL slug |
| process_type | Whole-seed grinding / mechanical pressing / defatting 等 |
| supply_status | Regular / Made to order / Partner supplied / Not confirmed |
| product_form | Powder / Meal / Cake / Oil / Hulls / Gum |
| intended_use | 真实且经过审核的目标用途 |
| protein / fat / fiber / moisture | 仅填入实际检测或规格书数据、单位和方法 |
| particle_size | 真实粒度范围及筛网/检测方法 |
| packaging | 实际可供包装规格 |
| shelf_life | 只有稳定性数据或正式规格支持时填写 |
| storage | 根据产品真实稳定性和包装要求填写 |
| origin | 原料产地与生产地分开填写 |
| documents | 可真实提供的 TDS、COA、SDS 等 |
| last_verified | 最近一次产品数据复核日期 |

---

# 3. 全站 SEO 页面映射

> 以下标题和描述是发布前的建议稿。上线前需要根据最终产品规格、实际业务信息和 Search Console 数据复核。英文优先，不追求机械式关键词重复。

| 页面 | URL（EN） | Primary keyword / 主搜索主题 | English SEO Title | English Meta Description 建议 | H1 建议 |
|---|---|---|---|---|---|
| Home | `/en/` | flaxseed ingredients for pet food | Flaxseed Ingredients for Pet Food — DINWEYS | DINWEYS supplies specialized flaxseed ingredients for pet food manufacturers, with multiple processing options and export-oriented support from China. | Specialized Flaxseed Ingredients for Pet Food Manufacturing |
| Product Range | `/en/products/` | flaxseed products / flaxseed ingredients supplier | Flaxseed Products & Ingredients — DINWEYS | Explore DINWEYS flaxseed powder, meal, press cake, oil, hulls and gum. Compare product forms and request specifications for bulk sourcing. | Flaxseed Ingredients and Product Range |
| Flaxseed Powder | `/en/products/flaxseed-powder/` | flaxseed powder for pet food | Flaxseed Powder for Pet Food Manufacturing — DINWEYS | Explore full-fat flaxseed powder and related flaxseed meal options for pet food manufacturing. Request product specifications, COA and bulk supply details. | Flaxseed Powder for Pet Food Manufacturing |
| Applications | `/en/applications/pet-food/` | flaxseed in pet food | Flaxseed Ingredients for Pet Food Applications — DINWEYS | Learn how flaxseed ingredients may be evaluated for dog food, cat food and pet treats, with selection factors for manufacturers and formulators. | Flaxseed Ingredients for Pet Food Applications |
| Manufacturing & Quality | `/en/manufacturing-quality/` | flaxseed processing / flaxseed quality control | Flaxseed Processing & Quality Control — DINWEYS | Learn about whole-seed grinding, mechanical pressing, meal processing, product specifications and batch quality documentation. | Specialized Flaxseed Processing and Quality Control |
| Export Supply | `/en/export-supply/` | flaxseed ingredient supplier China / export | China Flaxseed Ingredient Supply & Export Support — DINWEYS | Source flaxseed ingredients from China with product documentation coordination, destination-requirement checks and international logistics support. | Flaxseed Ingredient Supply from China |
| About | `/en/about/` | DINWEYS flaxseed manufacturer | About DINWEYS — Specialized Flaxseed Ingredient Supplier | Discover DINWEYS and our focus on flaxseed processing, pet food ingredient supply and support for international buyers. | About DINWEYS |
| Resources | `/en/resources/` | flaxseed ingredient guide | Flaxseed Ingredient Knowledge Hub — DINWEYS | Practical guides to flaxseed powder, meal, processing, quality, pet food applications and international sourcing for ingredient buyers. | Flaxseed Ingredient Knowledge Hub |
| Contact | `/en/contact/` | flaxseed powder quote / supplier contact | Contact DINWEYS — Flaxseed Ingredient RFQ | Contact DINWEYS for flaxseed ingredient quotations, product specifications, sample enquiries and bulk purchasing discussions. | Request a Quote for Flaxseed Ingredients |

中文页 SEO Title / Description 要按中文搜索表达单独撰写，不要直接沿用英文关键词堆砌。建议 H1：

| 页面 | 中文 H1 建议 |
|---|---|
| 首页 | 专注宠物食品加工用亚麻籽原料 |
| 产品中心 | 亚麻籽深加工产品系列 |
| 亚麻籽粉 | 宠物食品加工用亚麻籽粉 |
| 应用领域 | 亚麻籽原料在宠物食品中的应用 |
| 生产与质量 | 亚麻籽专业加工与质量控制 |
| 出口供应 | 中国亚麻籽原料国际供应与出口支持 |
| 关于我们 | 关于 DINWEYS |
| 行业知识 | 亚麻籽原料与宠物食品加工知识库 |
| 联系询盘 | 获取亚麻籽原料报价与产品资料 |

### SEO Title 与 Meta 的执行要求

- 每个可索引页面应有独立且准确的 `<title>` 和 meta description。
- Title 先说明页面主题，再酌情加品牌名；不为塞关键词而重复多个近义词。
- Description 应准确总结页面可见内容，并给出页面价值；Google 可能按查询自行生成摘要，因此不保证逐字展示。
- 页面只有一个清晰的主 H1；其余内容按逻辑使用 H2/H3。
- 不在每个页面都使用完全相同的 title、description 或 H1。

---

# 4. 关键词主题与搜索意图分配

以下是内容主题规划，不代表已验证搜索量或关键词难度。上线前应通过 Google Search Console、Keyword Planner 或可靠的关键词工具验证国家/语言维度的真实需求。

| 主题集群 | 关键词方向 | 主要落地页 | 意图 |
|---|---|---|---|
| 核心商业 | flaxseed ingredients for pet food; pet food flaxseed supplier | Home / Product Range | 商业采购 |
| 核心产品 | flaxseed powder for pet food; full-fat flaxseed powder; bulk flaxseed powder | Flaxseed Powder | 商业调查 / 采购 |
| 产品区别 | flaxseed powder vs flaxseed meal; flaxseed meal vs press cake | Resources / Product Range | 信息调查 / 选型 |
| 加工工艺 | whole flaxseed grinding; expeller-pressed flaxseed meal; defatted flaxseed meal | Manufacturing / Resources | 技术调查 |
| 应用 | flaxseed in dog food; flaxseed in cat food; flaxseed for pet treats | Applications | 应用评估 |
| 质量 | flaxseed meal specifications; flaxseed meal COA; flaxseed powder moisture; flaxseed oil content | Manufacturing / Resources | 质量评估 |
| 供应链 | flaxseed supplier China; bulk flaxseed meal; source flaxseed ingredients from China | Export Supply / Contact | 采购 |
| 相关产品 | flaxseed oil; flaxseed hulls; flaxseed gum; flaxseed press cake | Product Range / 未来独立产品页 | 产品采购 |

### 避免关键词蚕食

- 首页：主要建立 DINWEYS 品牌及“宠物食品用亚麻籽原料供应”认知。
- 产品系列页：覆盖产品矩阵和供应商选择，不写成另一个全脂粉详情页。
- 亚麻籽粉页：集中说明产品形态、加工方式、规格与采购。
- 应用页：回答宠物食品制造商在配方与加工中的选型问题，不重复产品规格表。
- 生产质量页：集中说明工艺、质量项目与批次管理。
- 出口供应页：集中解决中国采购、出口文件和物流问题。
- 知识文章：回答更具体的问题，并链接到对应的商业落地页。

---

# 5. 双语 SEO：Canonical、hreflang 与语言标记

Google 对不同语言版本建议使用 hreflang 标注，并要求每个版本列出自己及其他对应语言版本，形成双向关联。HTML、HTTP Header、XML Sitemap 是可选实现方式；通常选一种易于维护的方式即可，不建议多套系统同时维护导致错配。

## 5.1 HTML head 示例

以下示例用于“英文首页”和“中文首页”之间确实存在对应关系时。正式域名确认后替换域名。

```html
<!-- English homepage: https://YOUR-DOMAIN.com/en/ -->
<html lang="en">
<head>
  <link rel="canonical" href="https://YOUR-DOMAIN.com/en/" />
  <link rel="alternate" hreflang="en" href="https://YOUR-DOMAIN.com/en/" />
  <link rel="alternate" hreflang="zh-CN" href="https://YOUR-DOMAIN.com/zh/" />
  <link rel="alternate" hreflang="x-default" href="https://YOUR-DOMAIN.com/" />
</head>
</html>

<!-- Chinese homepage: https://YOUR-DOMAIN.com/zh/ -->
<html lang="zh-CN">
<head>
  <link rel="canonical" href="https://YOUR-DOMAIN.com/zh/" />
  <link rel="alternate" hreflang="en" href="https://YOUR-DOMAIN.com/en/" />
  <link rel="alternate" hreflang="zh-CN" href="https://YOUR-DOMAIN.com/zh/" />
  <link rel="alternate" hreflang="x-default" href="https://YOUR-DOMAIN.com/" />
</head>
</html>
```

### 规则

1. 每个语言版本 canonical 指向自己的规范 URL，不要把中文页 canonical 到英文页。
2. `hreflang` 只链接实际存在、内容对应、可访问且返回 200 的语言版本。
3. 语言页之间必须双向引用；英文页引用中文页，中文页也要引用英文页。
4. 英文国际版使用 `en`；中文简体使用 `zh-CN`。不要误把网站语言代码写成 `cn`。
5. `x-default` 适合语言选择页或默认语言入口；根目录 `/` 应实际提供语言选择或合理默认内容。
6. 对没有翻译版本的文章，不要指向中文首页作为 hreflang 替代页。
7. 不要只依靠 IP 判断后强制跳转；让用户可以主动切换语言。

---

# 6. Sitemap、Robots 与索引管理

## 6.1 XML Sitemap

建议使用一个 sitemap index 管理英文、中文页面和文章：

```text
https://YOUR-DOMAIN.com/sitemap-index.xml
  ├── sitemap-en.xml
  ├── sitemap-zh.xml
  └── sitemap-resources.xml
```

也可以由框架生成单一 `sitemap.xml`，不强制拆分；关键是内容正确、可访问、持续更新。

**只加入：**
- 规范 URL（canonical URL）；
- 返回 HTTP 200 的可索引页面；
- 有实质内容、允许搜索引擎索引的页面。

**不要加入：**
- 301/302 跳转 URL；
- 404、5xx URL；
- `noindex` 页面；
- 后台、测试、内部搜索结果和无内容页面；
- 具有参数、筛选或重复路径的非规范 URL。

`lastmod` 仅在页面内容有实质更新时更新，不要每天批量刷新成当前日期。提交 Sitemap 不能保证收录，也不代表页面排名。

## 6.2 robots.txt 基础模板

```text
User-agent: *
Allow: /

Sitemap: https://YOUR-DOMAIN.com/sitemap-index.xml
```

如存在真正不需要抓取的后台路径，可按实际路由添加 Disallow。但不要通过 robots.txt 阻止搜索引擎抓取希望索引的产品、应用或知识文章页面。

**重要区别：** robots.txt 用于抓取管理，不是可靠的 URL 去索引机制。若页面不应进入搜索结果，使用 `noindex`（并确保爬虫可以访问该页面读取规则），或使用访问权限保护。

## 6.3 建议 noindex 的页面

- RFQ 提交成功后的 Thank-you 页面（如果专门创建）。
- 内部站内搜索结果页（如果实现）。
- 测试环境、预览环境及开发版本。
- 没有独立搜索价值的内部筛选组合页。

预览环境建议设置访问控制；不能只依赖 robots.txt。

---

# 7. Structured Data / Schema 实施

结构化数据应反映页面可见、真实、可验证的信息。Schema 不是排名保证，也不得添加虚假价格、评论、认证或库存。

## 7.1 推荐类型与位置

| 页面 | 推荐 Schema | 备注 |
|---|---|---|
| 首页 | Organization + WebSite | 真实品牌主体、网址、Logo、联系方式 |
| About | Organization（如首页未提供完整信息，可放在 About） | 不必每页重复组织数据 |
| 产品详情 | Product（符合内容时）+ BreadcrumbList | 只能填页面上真实展示的数据 |
| 应用/制造/出口页面 | BreadcrumbList | 页面层级路径要与用户导航一致 |
| 知识文章 | Article 或 BlogPosting + BreadcrumbList | 作者、日期、修改时间均应真实 |
| 产品系列 | CollectionPage / ItemList（可选）+ BreadcrumbList | 列出的产品应真实存在 |
| 联系页 | Organization 的 ContactPoint 信息（如适用）+ BreadcrumbList | 使用真实业务联系渠道 |

Google 对 Organization 建议在首页或关于组织的单一页面提供；不必每页重复。Product 结构化数据分 Product snippets 与 Merchant listings 等场景，B2B RFQ 页面通常不是普通购物结账页。没有真实公开售价、库存、评价时，不要编造 `Offer`、`AggregateRating` 或库存状态。

## 7.2 Organization JSON-LD 模板

只有真实字段确认后才填入。不要保留空字段或示例值。

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "DINWEYS",
  "url": "https://YOUR-DOMAIN.com/",
  "logo": "https://YOUR-DOMAIN.com/images/dinweys-logo.png",
  "description": "Specialized flaxseed ingredients for pet food manufacturing.",
  "email": "[CONFIRMED BUSINESS EMAIL]",
  "telephone": "[CONFIRMED BUSINESS PHONE]",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "[CONFIRMED CITY]",
    "addressRegion": "[CONFIRMED PROVINCE/REGION]",
    "addressCountry": "CN"
  },
  "sameAs": [
    "[VERIFIED OFFICIAL SOCIAL PROFILE URL]"
  ]
}
</script>
```

注意：如果 DINWEYS 是品牌名，而合同/生产/出口主体是另一家法定公司，应按真实关系呈现，不要把品牌名冒充法定注册公司名称。只有确认地址后才填 PostalAddress；只有官方账号才放 `sameAs`。

## 7.3 Product Schema 示例（只示意字段关系）

实际 Product 页面要有真实产品名称、描述、图片和可核实属性。若没有公开价格，不要捏造价格或 Offer。

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Full-Fat Flaxseed Powder",
  "brand": {
    "@type": "Brand",
    "name": "DINWEYS"
  },
  "description": "[DESCRIPTION CONSISTENT WITH THE VISIBLE PAGE]",
  "category": "Pet food ingredients",
  "image": [
    "https://YOUR-DOMAIN.com/images/full-fat-flaxseed-powder.jpg"
  ]
}
```

## 7.4 Article Schema 内容要求

- `headline` 与文章 H1 语义一致。
- `author` 是真实作者、真实编辑团队或可说明的组织。
- `datePublished` 使用首次真实发布日期。
- `dateModified` 只有在文章有实质更新时才更新。
- `image` 使用文章实际主图。
- 不创建虚构的专业兽医、营养师或实验室作者身份。

---

# 8. 页面内链与导航规则

## 8.1 全站核心内链关系

```text
Home
 ├── Product Range
 │    └── Flaxseed Powder
 ├── Applications
 │    └── Flaxseed Powder / Product Range
 ├── Manufacturing & Quality
 │    └── Flaxseed Powder / Contact (Specifications & COA)
 ├── Export Supply
 │    └── Product Range / Contact (RFQ)
 ├── About DINWEYS
 │    └── Manufacturing & Quality / Export Supply
 ├── Resources
 │    ├── Ingredient Guides → relevant product page
 │    ├── Processing & Quality → Manufacturing & Quality
 │    ├── Pet Food Applications → Applications
 │    └── Sourcing & Export → Export Supply
 └── Contact / RFQ
      └── linked from every main commercial page
```

## 8.2 页面内链最小要求

| 页面 | 必须链接到 | 建议锚文本示例 |
|---|---|---|
| Home | Product Range、Flaxseed Powder、Applications、Manufacturing、Export、Contact | Explore Flaxseed Products / Request a Quote |
| Product Range | Flaxseed Powder、Applications、Manufacturing、Contact | Full-Fat Flaxseed Powder / Product Specifications |
| Flaxseed Powder | Product Range、Manufacturing、Applications、Export、Contact、相关知识文章 | Compare Flaxseed Meal Types / Request Product Specifications |
| Applications | Flaxseed Powder、Product Range、Manufacturing、Contact、相关知识文章 | Explore Flaxseed Ingredient Options |
| Manufacturing | 产品页、COA/规格说明文章、Contact | View Flaxseed Powder Specifications |
| Export Supply | Product Range、About、Contact | Discuss Your Import Requirements |
| About | Manufacturing、Export、Products、Contact | Explore Our Processing Capabilities |
| Resources | 每篇文章链接到一个主要商业页面，并链接 1–3 篇真正相关的知识文章 | Learn About Full-Fat Flaxseed Powder |
| Contact | 返回 Products / About / Export（辅助） | Browse Our Product Range |

规则：
- 使用自然、能说明目标页面内容的锚文本。
- 不必每次都精确重复同一个关键词；品牌名、产品名、问题型锚文本可以自然混用。
- 不创建无意义的“点击这里”链接集群。
- 每篇文章至少有一个指向相关商业页面的上下文内链。
- 不要让知识文章成为孤儿页面；分类页、相关文章和产品页要能发现它。

---

# 9. Resources 内容库发布规划

知识库的作用是回答采购商真实问题，并将其引导至产品、质量和 RFQ 页面。先发布少量高质量、带有 DINWEYS 实际产品信息的文章，再逐步增加，不以一次生成大量文章作为目标。

## 9.1 建议的首批文章（优先级）

| 优先级 | English Article Title | 中文主题 | URL（EN） | 主要内链 |
|---|---|---|---|---|
| P1 | Full-Fat Flaxseed Powder vs. Flaxseed Meal: Key Differences | 全脂亚麻籽粉与亚麻籽粕的区别 | `/en/resources/ingredient-guide/flaxseed-powder-vs-meal/` | Product Range / Flaxseed Powder |
| P1 | How to Read a Flaxseed Ingredient COA | 如何阅读亚麻籽原料 COA | `/en/resources/processing-quality/read-flaxseed-coa/` | Manufacturing & Quality / Contact |
| P1 | Key Specifications for Full-Fat Flaxseed Powder | 全脂亚麻籽粉的关键规格指标 | `/en/resources/processing-quality/full-fat-flaxseed-specifications/` | Flaxseed Powder |
| P1 | Flaxseed Press Cake vs. Expeller-Pressed Flaxseed Meal | 亚麻籽压榨饼与压榨粕的区别 | `/en/resources/ingredient-guide/press-cake-vs-meal/` | Product Range |
| P1 | Questions to Ask a Flaxseed Ingredient Supplier in China | 从中国采购亚麻籽原料应询问供应商什么 | `/en/resources/sourcing-export/china-flaxseed-supplier-checklist/` | Export Supply / Contact |
| P2 | Full-Fat vs. Defatted Flaxseed Ingredients | 全脂与脱脂亚麻籽原料的区别 | `/en/resources/ingredient-guide/full-fat-vs-defatted-flaxseed/` | Product Range |
| P2 | How Flaxseed Ingredients Are Used in Dog Food Formulation | 亚麻籽原料在犬粮配方中的应用 | `/en/resources/pet-food-applications/flaxseed-in-dog-food/` | Applications |
| P2 | Flaxseed Ingredients in Cat Food: Formulation Considerations | 亚麻籽原料在猫粮中的应用考量 | `/en/resources/pet-food-applications/flaxseed-in-cat-food/` | Applications |
| P2 | Flaxseed in Pet Treats and Baked Snacks | 亚麻籽在宠物零食及烘焙产品中的应用 | `/en/resources/pet-food-applications/flaxseed-in-pet-treats/` | Applications |
| P2 | Managing Oxidation Risk in High-Oil Flaxseed Ingredients | 高油脂亚麻籽原料的氧化风险管理 | `/en/resources/processing-quality/flaxseed-oxidation-storage/` | Manufacturing & Quality |
| P2 | Why Particle Size Matters in Flaxseed Powder | 亚麻籽粉粒度为何重要 | `/en/resources/processing-quality/flaxseed-powder-particle-size/` | Flaxseed Powder |
| P2 | Packaging and Storage Considerations for Flaxseed Ingredients | 亚麻籽原料包装与储存注意事项 | `/en/resources/processing-quality/flaxseed-packaging-storage/` | Manufacturing & Quality |

以上文章不应写成通用百科拼接。至少加入一项有价值的原创信息：DINWEYS 实际规格范围、真实加工流程解释、匿名化但真实的采购问题、真实的包装照片、真实检测指标解释，或清楚标注的工程分析。未拿到数据时可做原理型文章，但必须说明哪些是行业通用知识、哪些是工厂实际信息尚待确认。

## 9.2 文章模板

```markdown
# [Specific, buyer-focused H1]

## Quick Answer
用 2–4 句话回答标题问题，不堆关键词。

## What Buyers Need to Know
解释核心概念、产品定义或实际采购判断。

## Key Differences / Specifications / Process
按文章主题展开，使用表格或流程说明。

## What to Confirm with a Supplier
列出采购前应确认的工艺、指标、检测方法、包装或准入事项。

## DINWEYS Product Relevance
仅引用 DINWEYS 已确认的产品、工艺和规格；未确认信息用明确说明代替。

## Frequently Asked Questions
只保留确有价值、正文尚未回答清楚的问题。

## Next Step
链接到相关产品、规格书申请或 RFQ。

## References
列出法规、标准、行业目录或技术资料来源及访问日期。
```

---

# 10. 图片、媒体与文件 SEO 规范

## 10.1 图片命名

使用英文、小写、连字符；名称描述图片真实内容，不堆砌同义关键词。

示例：

```text
 dinweys-flaxseed-powder-bulk-product.jpg
 dinweys-whole-flaxseed-grinding-process.jpg
 dinweys-mechanical-flaxseed-oil-press.jpg
 dinweys-flaxseed-press-cake.jpg
 dinweys-flaxseed-meal-quality-testing.jpg
 dinweys-bulk-flaxseed-ingredient-packaging.jpg
 dinweys-tianjin-port-container-logistics.jpg
```

只有图片确实展示对应场景时才能使用上述名称；不能拿素材图冒充 DINWEYS 工厂或产品实拍。

## 10.2 Alt Text 示例

- `Brown full-fat flaxseed powder in a bulk ingredient sample`（仅适用于图片实际所示）
- `Whole flaxseeds before grinding`。
- `Mechanical oil press used for flaxseed processing`（必须为真实设备图）。
- `Flaxseed press cake after mechanical oil extraction`。
- `Bulk bags prepared for flaxseed ingredient shipment`。

规则：
- 描述图像本身，不把 Alt 写成广告语。
- 装饰图使用空 alt：`alt=""`。
- 不把所有图片 alt 都写成同一个主关键词。
- 产品图应与页面所述产品形态一致。
- 优先使用工厂真实照片、真实产品照片、真实包装和检测场景；图库素材只能用于概念性配图，不可冒充实拍。

## 10.3 性能要求

- 优先使用 AVIF / WebP，并为响应式屏幕提供合适尺寸。
- 图片必须设置宽高或 aspect ratio，减少布局偏移。
- 首屏主要图片不应无条件 lazy-load；首屏以下的非关键图片可 lazy-load。
- 不要把大图直接作为未压缩背景图。
- 尽量避免首屏轮播、过量动效、非必要第三方脚本。
- 视频使用封面图和按需加载，避免自动下载大型视频文件。

Core Web Vitals 目标（以真实用户数据第 75 百分位评估，移动端与桌面端分别观察）：

| 指标 | 建议达到的 Good 阈值 |
|---|---:|
| LCP | ≤ 2.5 秒 |
| INP | ≤ 200 毫秒 |
| CLS | ≤ 0.1 |

这些是体验目标，不是单独的排名保证；需要结合页面内容、移动体验、安全性和整体可用性评估。

---

# 11. B2B RFQ 表单与转化追踪

## 11.1 RFQ 表单建议字段

**必填字段（建议最小集）：**
- Name
- Company
- Business Email
- Country / Region
- Product of Interest
- Estimated Quantity / Order Volume
- Message / Requirements

**按需字段：**
- WhatsApp / Phone
- Target Application（Dog Food / Cat Food / Pet Treats / Other）
- Product Type（Full-Fat Powder / Expeller-Pressed Meal / Press Cake / Defatted Meal / Oil / Hulls / Gum）
- Required Packaging
- Destination Port（若客户知道）
- Required Documents / Testing
- Sample Request

不要强制收集与报价无关的个人信息。隐私声明、数据保存期限、联系用途和营销订阅必须与真实处理方式一致；营销订阅建议独立、非默认勾选。

## 11.2 表单功能

- 前端字段验证 + 服务端再次验证。
- 服务端长度限制、输入清洗、速率限制和防垃圾机制。
- 不把 API Key、邮件 SMTP 密码或 Cloudflare Turnstile secret 写进前端。
- 成功后显示确认信息；如使用 Thank-you URL，设置 `noindex`。
- 向销售邮箱发送通知，同时保留可检索的询盘记录；邮件不是唯一数据存储。
- 自动回复只确认已收到，不要承诺具体回复时间或产品交付日期，除非企业确实能保证。
- 表单失败时清晰提示，不丢失客户已填写信息。

## 11.3 建议分析事件

| Event | 触发场景 | 说明 |
|---|---|---|
| `generate_lead` | RFQ 成功提交 | 核心转化 |
| `rfq_form_start` | 首次与表单交互 | 观察表单启动 |
| `sample_request` | 客户提交样品申请 | 样品意向 |
| `specification_request` | 客户申请规格书 | 技术资料意向 |
| `click_whatsapp` | 点击 WhatsApp 链接 | 联系意向 |
| `click_email` | 点击邮件链接 | 联系意向 |
| `download_tds` | 下载 TDS（若开放） | 技术资料兴趣 |

不要将姓名、邮箱、电话、WhatsApp 号码、公司联系人等个人信息作为 GA4 event parameter 发送。

---

# 12. 技术实施建议

## 12.1 通用要求

- 所有页面在无客户端 JavaScript 的情况下仍应呈现主要正文、标题、导航和可访问的内部链接（渐进增强）。
- 返回正确状态码：正常页面 200，永久迁移 301，找不到页面 404。
- 页面必须使用 HTTPS；统一 www 或 non-www 主域名，只保留一个版本。
- 站内链接不得指向错误语言页、重定向链或 404。
- 移动端页面内容与桌面端一致，不隐藏主要正文以追求视觉简洁。
- 404 页面应提供搜索/导航返回路径，但不能把所有不存在的 URL 软 404 到首页。

## 12.2 如果采用 Astro + Cloudflare Pages

这是一个可选实施路径；如最终采用其他技术栈，仍需保留相同 SEO 要求。

建议：
- 用共享 Layout 统一维护 `<head>`、语言、canonical、hreflang、导航、Footer 和 Schema 输出。
- 为每个页面设置显式 frontmatter：`title`、`description`、`lang`、`canonical`、`alternateLocales`、`robots`、`ogImage`。
- 通过构建时生成 XML Sitemap；不要在每次请求时动态拼装大量页面 URL。
- 内容页面用 Markdown/MDX 或内容集合管理，产品主数据与产品文案不要重复维护。
- 询盘表单可用 Pages Functions / Worker + Turnstile + 邮件服务或 D1/其他数据库；密钥只放服务端环境变量。
- 正式与 Preview 环境分离；Preview 阻止公开索引，Production 才提交正式 Sitemap。
- 部署后用真实 URL 检查源代码和渲染结果，特别检查 canonical/hreflang 是否绝对 URL、是否重复注入、是否指向预览域名。

## 12.3 Open Graph / 社交分享

每个主页面建议配置：
- `og:title`
- `og:description`
- `og:type`（website 或 article）
- `og:url`（规范 URL）
- `og:image`（绝对 URL，实际存在且可访问）
- `twitter:card`（summary_large_image）

分享图片应包含 DINWEYS 品牌、产品/主题和清晰画面，但不要把所有 SEO 标题完整堆在图上。

---

# 13. 上线前必须取得的真实资料

以下资料是网站从“文案初稿”变成“可公开发布的供应商官网”的关键。没有资料时使用中性表述或暂缓发布相关具体声明。

## 13.1 企业与工厂

- [ ] DINWEYS 是品牌名、公司名还是贸易主体名称？
- [ ] 对外签约及开票的法定企业名称。
- [ ] 工厂实际地址；原料产地与工厂地址分别确认。
- [ ] 工厂是否自有、关联工厂或合作工厂；页面表述与法律关系一致。
- [ ] 真实生产车间、设备、原料、仓储、包装实拍。
- [ ] 可公开的生产能力、班产/年产能力及数据统计口径（如要宣传）。
- [ ] 与天津港的实际距离、运输方式和时效依据（如要宣传）。

## 13.2 产品与工艺

- [ ] 全脂亚麻籽粉的真实脂肪、蛋白质、纤维、水分、粒度范围。
- [ ] 全脂粉是否仅由整粒研磨；有无筛分、热处理或其他步骤。
- [ ] 压榨设备和压榨工艺；press cake 与 meal 的实际形态区分。
- [ ] 脱脂亚麻籽粕具体采用机械压榨、溶剂提取还是其他工艺。
- [ ] 各类产品的检测方法、单位、COA 样例和批次差异。
- [ ] 亚麻籽油的提取方式、过滤/精炼、用途和规格。
- [ ] 亚麻籽皮与亚麻籽胶的生产方式、供应状态和规格。
- [ ] 各产品的常规供应、按订单生产或合作供应状态。
- [ ] 包装形式、净重、内衬材料、保质期、储存条件、MOQ。

## 13.3 质量与法规

- [ ] 可提供的 TDS、COA、SDS 和检测报告范围。
- [ ] 检测是否由自有实验室或第三方实验室执行；准确区分。
- [ ] 实际拥有且仍有效的体系认证、产品认证或注册信息。
- [ ] 出口饲料生产企业注册、经营主体备案等适用状态。
- [ ] 目标国家/地区及产品类别的进口准入、注册和文件要求。
- [ ] 产品在当地法规下的准确原料名称与用途限制。
- [ ] 对外可用的合规说明由负责出口/合规人员复核。

## 13.4 商务与联系

- [ ] 官方邮箱、WhatsApp/电话、办公时间。
- [ ] 可公开的客户服务语言。
- [ ] 样品政策、样品费用及运输费用规则。
- [ ] MOQ、包装、付款方式和交付条件（是否公开由企业决定）。
- [ ] 隐私政策、Cookie/分析政策、询盘数据存储和处理流程。

---

# 14. 上线验收 Checklist

## 14.1 页面与内容

- [ ] 九个核心页面均有英文和中文版本，或明确标记尚未发布的语言版本。
- [ ] 每页只有一个清晰 H1，标题与主体内容一致。
- [ ] 产品工艺和产品名称使用统一术语。
- [ ] 所有数字、规格、证书、工厂和出口声明均经资料核实。
- [ ] 产品页面有规格书/RFQ 入口；知识文章有相关产品内链。
- [ ] 所有图片真实、清晰、具备正确尺寸与 alt。
- [ ] 联系方式可用；表单在手机和桌面均可提交。

## 14.2 SEO 技术

- [ ] 全站 HTTPS 和主域名唯一化。
- [ ] 每个可索引页面返回 200。
- [ ] 每页 canonical 指向自身规范 URL。
- [ ] hreflang 双向、互相匹配，只指向真实语言对应页。
- [ ] `<html lang>` 与页面语言一致。
- [ ] Sitemap 仅含规范、可索引、200 页面。
- [ ] robots.txt 可访问且没有误屏蔽主内容。
- [ ] 预览环境、后台、Thank-you 等页面已妥善防索引。
- [ ] Schema 经 Rich Results Test / Schema Validator 检查，无不真实字段。
- [ ] 404、301、内部链接及导航全部抽查。
- [ ] OG 图片和分享元信息配置正确。

## 14.3 Google 工具

- [ ] 验证 Google Search Console Domain property。
- [ ] 提交 Sitemap index。
- [ ] 用 URL Inspection 测试首页、产品页、应用页、知识页和联系页。
- [ ] 检查 Page Indexing 报告、Crawl Stats（数据可用后）。
- [ ] 配置 GA4 或同等分析工具，并验证关键事件。
- [ ] 配置 Bing Webmaster Tools（建议）。
- [ ] 记录上线日期、Sitemap 提交日期、关键页面 URL 和版本号。

## 14.4 体验与性能

- [ ] 移动端导航、语言切换、询盘表单可用。
- [ ] 页面无横向溢出、字体过小或按钮难以点击。
- [ ] 图片不造成明显布局跳动。
- [ ] Core Web Vitals 在真实流量积累后按 75th percentile 监控。
- [ ] 检查 404、邮件发送失败、表单垃圾信息和服务器日志。

---

# 15. 上线后 30 / 60 / 90 天执行节奏

| 时间 | 工作重点 | 交付 / 观察指标 |
|---|---|---|
| 0–30 天 | 修复技术问题、提交 Sitemap、完成关键页面索引检查、测试 RFQ | 页面可抓取、索引状态、表单有效提交、技术错误清单 |
| 31–60 天 | 发布首批 P1 知识文章；补真实工厂与产品素材；改进内链 | 自然曝光、查询词、页面 CTR、有效询盘来源 |
| 61–90 天 | 基于 Search Console 查询扩展文章和产品子页；修订表现弱的标题与内容 | 非品牌词曝光、产品页访问、RFQ 转化、索引质量 |

不要仅以 `site:` 搜索结果数量判断网站表现。重点观察 Search Console 的实际查询、页面、国家、设备、点击、展示和索引状态，并把自然流量与有效询盘结合分析。

---

# 16. 可以直接交给 Codex / 建站 Agent 的执行提示词

```text
你现在负责实施 DINWEYS 中英文 B2B 网站。

项目定位：Specialized Flaxseed Ingredients for Pet Food Manufacturing。
品牌：DINWEYS。
语言：英文优先，同时建设简体中文独立页面。
网站主线：宠物食品加工专用亚麻籽原料，不是面向消费者的宠物品牌，也不是综合农产品商城。

请严格以《DINWEYS_SEO_Website_Integration_Spec_v1.md》作为全站实施规范，并读取项目目录中已有的九份页面 Markdown 文档作为内容来源。

执行要求：
1. 先检查项目现有框架、目录、域名配置和部署方式，不要未经检查就重构整个项目。
2. 先生成最终 Sitemap / 页面路由映射，确保九个核心页面英文与中文 URL 一一对应。
3. 将产品名称统一为：Full-Fat Flaxseed Powder、Flaxseed Press Cake、Expeller-Pressed Flaxseed Meal、Defatted Flaxseed Meal、Flaxseed Oil、Flaxseed Hulls、Flaxseed Gum；不得混淆产品工艺。脱脂方式未确认时，不得写 Solvent-Extracted。
4. 页面内容必须来自现有 Markdown 或企业已确认资料。严禁虚构企业地址、成立时间、设备、产能、客户、检测值、证书、注册、出口市场、库存、价格或客户评价。
5. 所有待确认字段保留 TODO / [待确认]，并输出资料缺口清单，不能自动编造补齐。
6. 为每个页面实现独立 title、meta description、H1、canonical、lang、hreflang 和 Open Graph。
7. 每个语言页面 canonical 自指；hreflang 仅连接真实存在的双语对应页，并确保双向关联。
8. 生成 sitemap，确保只列入规范、可索引、返回 200 的页面；生成 robots.txt。
9. 实施 Organization、WebSite、BreadcrumbList、Article 等适用 Schema。Product Schema 只能使用页面真实可见信息；不得生成假 Offer、价格、库存或评价。
10. 实现统一导航、语言切换、产品内链、知识文章内链和全站 RFQ 入口。
11. 联系表单必须服务端验证和防垃圾，敏感密钥只放服务端变量；不要向分析平台发送姓名、邮箱或电话等个人信息。
12. 优先真实工厂/产品照片；素材图不得冒充 DINWEYS 实际工厂或产品。
13. 运行构建、链接检查、HTML/head 检查、hreflang 检查、sitemap 检查、Schema 检查和移动端检查。
14. 不要自动发布生产环境。先输出变更摘要、待确认资料、测试结果和部署前检查清单，供人工审核。

交付：
A. 网站页面与 URL 清单；
B. 已实现页面；
C. SEO 元信息表；
D. 未确认资料清单；
E. 构建与技术测试结果；
F. 需要人工审核的事项。
```

---

# 17. 官方技术参考

以下为本规范使用的 Google / web.dev 官方资料。规则可能随时间更新，正式部署时应重新检查：

1. Google Search Central — Localized Versions of Pages / hreflang  
   https://developers.google.com/search/docs/specialty/international/localized-versions
2. Google Search Central — Technical Requirements / Sitemaps / Robots  
   https://developers.google.com/search/docs/fundamentals/get-started
3. Google Search Central — Organization Structured Data  
   https://developers.google.com/search/docs/appearance/structured-data/organization
4. Google Search Central — Product Structured Data  
   https://developers.google.com/search/docs/appearance/structured-data/product
5. Google Search Central — Breadcrumb Structured Data  
   https://developers.google.com/search/docs/appearance/structured-data/breadcrumb
6. Google Search Central — General Structured Data Guidelines  
   https://developers.google.com/search/docs/appearance/structured-data/sd-policies
7. Google Search Central — Spam Policies（包括 scaled content abuse）  
   https://developers.google.com/search/docs/essentials/spam-policies
8. Google Search Central — Page Experience  
   https://developers.google.com/search/docs/appearance/page-experience
9. web.dev — Web Vitals  
   https://web.dev/articles/vitals

---

# 18. 当前版本结论与下一步

本文件完成 DINWEYS 网站的第一版全站 SEO 与技术整合设计，但不代表网站已上线，也不代表所有产品子页、数据或企业资质已经核实。

**当前九份核心页面 Markdown：**

1. `DINWEYS_Homepage_Draft_v1.md`
2. `DINWEYS_Flaxseed_Powder_Product_Page_v1.md`
3. `DINWEYS_Pet_Food_Applications_Page_v1.md`
4. `DINWEYS_Manufacturing_Quality_Page_v1.md`
5. `DINWEYS_Export_Supply_Page_v1.md`
6. `DINWEYS_About_Us_Page_v1.md`
7. `DINWEYS_Product_Range_Page_v1.md`
8. `DINWEYS_Contact_RFQ_Page_v1.md`
9. `DINWEYS_Resources_Knowledge_Hub_v1.md`
10. 本文件：`DINWEYS_SEO_Website_Integration_Spec_v1.md`

**建议下一步不是继续无限扩写通用页面，而是进入资料核实与实施：** 确认域名和技术栈，取得产品规格及工厂实拍，确认企业/工厂/出口主体关系，再让 Agent 按本规范整合页面。其后优先补齐压榨粕、压榨饼、脱脂粕等独立产品详情页。
