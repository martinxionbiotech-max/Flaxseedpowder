# 全站内容与配置深度审计

> Historical pre-remediation snapshot. The P0/P1/P2 findings were addressed in `reports/18-production-legal-remediation-2026-12-06.md`; use that report for the current 185-page build.

**站点：** https://chinaflaxseed.com  
**审计时间：** 2026-12-06 17:13 CST  
**代码基线：** `c8fbd39`（main，工作区干净）  
**审计范围：** 183 个内容页 + 404；英文 91、中文 91、根入口 1；15 个产品身份、30 个产品页、30 个规格页、64 篇文章、94 个 FAQPage。  
**审计方式：** 本地 `npm run build`、HTML/JSON-LD/链接/相似度脚本、线上 HTTP 逐页检查、`robots.txt`/`_headers`/`_redirects`/`_routes.json`/`llms.txt` 检查。未使用 Cloudflare API token；未运行 Lighthouse；未把静态推断当成实测性能分数。

## 结论

**有条件通过（CONDITIONAL PASS），84.2/100。**  
站点结构、内容深度、产品身份、内控规格、Schema、索引和部署质量已经达到可运营水平；但公开页面仍残留 4 处“审核版/测试版”发布标签，且包装、出口供应、中文标准页与 15 份内控规格 1.0 的表述存在直接冲突。它们不是数据造假，但会影响买家信任和搜索片段质量，应在下一次对外推广前修完。

| 维度 | 分数 | 判断 |
|---|---:|---|
| 技术 / SEO / 部署 | **91 / 100** | 183/183 可访问，canonical/H1/索引/重定向/侧车均通过；扣分在根入口审核文案、9 个规格页 Review copy、llms 摘要过期、根页缺 x-default、Accept 协商未生效 |
| 内容 / 证据一致性 | **80 / 100** | 内容深度和结构强；扣分在包装/保质期冲突、中文标准页过期、HACCP 测试数据、食物路径 FAQ 过期 |
| E-E-A-T | **79 / 100** | 实体、作者、审核人、标准引用、方法页完整；证书原件、5 张实拍产品图、批次证据仍是缺口 |
| **加权总分** | **84.2 / 100** | 结构与技术强，公开文案一致性未达“干净通过” |

评分权重：技术/SEO/部署 40%，内容/证据 35%，E-E-A-T 25%。本轮是新检查口径，不能与 `reports/14` 的 86.4 直接作趋势比较。

## P0 — 公开页面仍显示“审核版 / 测试版 / Review copy”

这四组问题都属于**发布状态标签**，不是编造数值；修复成本低，但在修复前不应把站点称为“已完全定稿”。

### P0-1 根入口仍写 Review build

- 页面：`https://chinaflaxseed.com/`，HTTP 200，`index,follow`。
- 实际文本：`Review build · company, product and regulatory details are being verified.`
- 来源：`src/pages/index.astro:21`。
- 影响：根页是品牌第一入口；与已发布的 183 页、内部规格 1.0、公司核验块冲突。
- 修复：改为正式入口说明；保留语言选择，不保留 review 状态。

### P0-2 9 个英文规格页 meta description 以 “Review copy.” 结尾

- 页面（均为 HTTP 200）：
  `flaxseed-kernel-oil`、`flaxseed-hull-powder`、`flaxseed-cake-powder`、`brown-flaxseed`、`flaxseed-hulls`、`flaxseed-oil`、`golden-flaxseed`、`flaxseed-kernel`、`flaxseed-gum`。
- 实际示例：`... 25 kg packaging, 500 kg MOQ and 24-month shelf life. Review copy.`
- 来源：`src/pages/en/specifications/[spec].astro:11`（描述不足 140 字符时自动追加 `Review copy.`）。
- 影响：搜索结果、社交分享和 AI 摘要会显示“Review copy”，但页面正文已经是 `DINWEYS internal control specification 1.0`；9/15 英文规格页受影响。
- 修复：删除自动追加逻辑；保证描述 140–155 字符且不带审核标签。

### P0-3 中文 HACCP 页 meta 仍写“用于测试页面结构”

- 页面：`https://chinaflaxseed.com/zh/haccp/`，HTTP 200。
- 实际 description：`... 用于测试页面结构。`
- 来源：`src/pages/zh/haccp/index.astro:8`。
- 影响：中文搜索结果会直接把 HACCP 页标成测试页；页面正文同时写“审核数据”，叠加后削弱可信度。
- 修复：改为正式的范围说明；若 HACCP 仍是计划数据，明确写“计划模板 / 审核数据”，不要写“测试页面结构”。

### P0-4 llms.txt 摘要仍称规格为 “review templates”

- 页面：`https://chinaflaxseed.com/llms.txt`，HTTP 200，`text/plain`。
- 实际摘要：`Product specifications are review templates until owner-approved values and lot documents exist...`
- 来源：`scripts/generate-seo.mjs:146`。
- 影响：这是给 AI 爬虫的机器可读摘要；当前 15 个身份已经是 owner-authorized internal control 1.0，摘要与 30 个规格页/30 个产品页冲突。
- 修复：改为“15 internal control specifications 1.0; lot COA and contract control shipment”，并删除 review-template 表述。

## P1 — 商业条款和标准页与已发布规格冲突

### P1-1 包装、出口供应页仍写“20/25 kg 不是已确认规格”

产品页和规格页现在统一写：

- 标准 25 kg 净重食品级包装；
- OEM/贴牌包装可提供；
- MOQ 500 kg/单品；
- 未开封保质期 24 个月。

但以下公开页面仍写相反内容：

- `/en/packaging-logistics/`：`A fixed 20 kg or 25 kg bag is a quotation detail, not a product truth.`
- `/en/export-supply/`：`This page does not publish a fixed 20 kg or 25 kg bag because that specification has not been confirmed for every product.`
- `/en/packaging-logistics/` FAQ：`Those are examples, not confirmed DINWEYS packaging specifications.`
- 中文 `/zh/packaging-logistics/`、`/zh/export-supply/` 同样写“不写死 20 kg、25 kg”“尚未逐项确认”。
- 包装页还写 `Shelf life ... should not be ... stated as a round number without evidence`，与统一 24 个月条款表面冲突；24 个月可以有稳定性依据，但文案没有说明这个依据，读者会认为 24 个月是“随便写的整数”。

来源：`src/data/pages-en.ts:468,809,867`；`src/data/pages-zh.ts:469,806,868`。

影响：买家在“产品规格表”和“包装物流页”看到两套答案；这是本轮最明显的商业内容冲突。

修复建议：

1. 统一为“标准 25 kg 净重食品级包装；OEM 包装按版面和最低起订量确认”；
2. 保留“不同产品形态的阻隔/内衬/托盘/装柜需确认”，但不要否认 25 kg 标准；
3. 24 个月写成“未开封原包装 24 个月，基于包装和稳定性依据；实际以批次 COA/合同为准”；
4. 删除 20 kg 作为默认示例，或明确写“20 kg 仅定制包装，不是标准”。

### P1-2 中文标准页仍称 11+4 个身份“还需要放行规格书”

- 页面：`/zh/standards/`。
- 实际文本：`仍需要：十一项核心形态和四项产业链延伸身份的放行规格书...`
- 来源：`src/data/pages-zh.ts:1112`。
- 英文对应段落已改为“version 1.0 internal control sheets are already published”；中文未同步。
- 影响：中文买家会认为 15 个身份仍没有规格，与 15 份 `DINWEYS-SPEC-001`–`015` 冲突。
- 修复：改成“15 个身份已有内控规格 1.0；批次 COA、许可证、工艺验证和目的国文件仍需按批提供”。

### P1-3 HACCP 页是可索引的测试数据集

- `/en/haccp/` 正文：`This document is a test dataset. The plant name, limits and records are illustrative...`
- 来源：`src/data/haccp.ts:49`；同页还写明“review data / not a real certification”。
- 页面列出 6 个 CCP 和具体限值（水分、铅、黄曲霉毒素 B1、金属检测、热处理、封口强度等），HTTP 200 且可索引。
- 这不是虚假认证声明，页面也明确否认现场验证；但“完整 HACCP 管理计划”的标题与“test dataset”正文并置，仍会削弱 E-E-A-T，并可能被买家误读为 DINWEYS 已实施该计划。
- 修复二选一：
  1. 有真实工厂 HACCP 计划/验证记录时，替换为真实计划；
  2. 没有时，改成明确的“HACCP planning template / 审核框架”，并在页面顶部和 meta 中写“不构成 DINWEYS 现场 HACCP 或认证”，必要时先 noindex，直到有真实计划。

## P2 — 需要补齐的证据、配置和一致性

| # | 问题 | 证据 | 建议 |
|---|---|---|---|
| P2-1 | 证书仍为 owner-reported，无编号/范围/有效期 | `Organization.hasCredential` 四项均写 owner-reported；`/en/certifications/` 678 词；`docs/OWNER_EVIDENCE_REQUIRED.md` 仍缺证书原件 | 拿到证书后补编号、机构、范围、有效期；没有前不要写“certified” |
| P2-2 | 5 个产品身份仍只有矢量说明图 | `flaxseed-kernel-oil`、`flaxseed-hull-powder`、`full-fat-flaxseed-powder`、`flaxseed-cake-powder`、`defatted-flaxseed-powder`；图注已写 illustrative，不是实拍/COA | 优先补实拍；没有实拍时保留矢量图，不要用 AI 图冒充实拍 |
| P2-3 | Product schema 有 30 个 schema-only 价格区间 | 30 个 Product 节点 `AggregateOffer` CNY 4,000–7,500；页面无可见价格 | 这是业主明确要求的例外；保留时接受结构化数据政策风险，或补可见价格基础/移除 offers |
| P2-4 | 文章和页面日期停在 2026-12-05 | `ArticleView.astro:31`、`PageView.astro:35,65,74`、`resources/[slug].astro:19-20`；当前站点更新为 12-06 | 只在内容实质变化时更新；不要为了新鲜度批量改日期 |
| P2-5 | 根页没有 x-default | 183 页有 hreflang；182 页有 x-default；`/` 只有 en/zh 两个 alternate | 根页补 `x-default` 指向 `/` 或语言选择页 |
| P2-6 | Accept: text/markdown 协商未生效 | 直接 `/en/index.md` 返回 `text/markdown`；`Accept: text/markdown` 请求 HTML 仍返回 `text/html`；`functions/_middleware.js` 存在但当前部署不执行 Pages Functions | 不要把“内容协商已实现”写进 AIO 结论；保留侧车和说明即可 |
| P2-7 | 公司核验外链含商业数据库和 http 海关链接 | `src/data/references.ts:60,67,68,69,149,156,157,158`：`qcc.com`、`registerchina.com`、`http://www.customs.gov.cn/` | 官方核验优先 GSXT/海关 https；商业数据库只作辅助，不放在“权威来源”位置 |
| P2-8 | 源文件仍有两个过期/死配置 | `public/robots.txt:1-2` 仍写 `Review build / noindex`（构建产物和线上 robots 正确）；`public/og-dinweys.svg` 未被引用，实际 OG 是 `og-dinweys.png` | 清理源 robots 注释和未引用 SVG，避免以后误部署 |
| P2-9 | 规格页模板相似度偏高 | 全站近重复 352 对，整页最高 0.693；正文最高 0.58（en）/0.566（zh）；文章正文仅 0.123/0.142 | 规格页是共享模板 + 身份值，不是复制文章；可继续增加每个身份的复核问题和边界说明，但不必为了分数拆模板 |
| P2-10 | 食物路径 FAQ 仍写“规格约定前” | `src/data/pages-en.ts:1032`、`src/data/pages-zh.ts:1033`：产业链延伸身份“before their specifications are agreed”没有 food-grade release claim | 改为“internal control 1.0 已有；食品级用途仍需按批次/目的国文件确认”，避免读者以为规格还没发布 |

## 通过项

### 构建、索引和部署

- 本地构建：**184 files / 183 content pages + 404**；`npm run build` 通过。
- 线上 sitemap：**183 URL**；逐页检查 **183/183 HTTP 200**。
- `noindex` 页面 **0**；缺 canonical **0**；H1 不等于 1 的页面 **0**；HTML `<form>` **0**。
- 183 个 Markdown 侧车；183 个 sitemap URL；`llms.txt` **366 个唯一链接**（183 HTML + 183 Markdown）。
- 183/183 页面有 OG 图；`og-dinweys.png` 为 1200×630 PNG。
- `www` → 301 裸域；`http` → 301 https；未知路径 → 404。
- `robots.txt` 线上正确：`Allow: /` + sitemap；HSTS、CSP、X-Frame-Options、X-Content-Type-Options、Referrer-Policy、Permissions-Policy 均存在。
- 直接 `.md` 返回 `text/markdown; charset=utf-8`；`/index.md` 200。
- 无表单，CTA 为 `mailto:` / `tel:`；无第三方 JS；主 CSS 约 41 KB。

### 产品、规格和商业条款

- **15 个产品身份**，全部 `Production: In-house`；`flaxseedspro.com` 为 0，`dinweys.com` 仅出现在品牌邮箱 `martin@dinweys.com`。
- **30 个产品页 + 30 个规格页**（15 × 2 语言）；全部 HTTP 200。
- **30/30 产品页**显示产品规格、25 kg、OEM、500 kg MOQ、24 months、`Production: In-house`。
- **30/30 规格页**显示 `Internal control · not a lot COA`、内控值、标准依据、方法、包装/MOQ/保质期/储存。
- **30/30 Product schema**有 `offers`、`image`、`additionalProperty`（Packaging / MOQ / Shelf life）；页面无可见价格。
- 规格版本统一 `1.0`；`dist` 中无 `41.2%`、`0.08 mg/kg`、`APC 1.2`、`25 kg PP woven`、`MOQ 5 MT`、`To be agreed`、`待约定` 等演示/占位值。
- 规格值标明为内控规格，不是批次 COA；实际发货以 lot COA、合同规格和目的国文件为准。
- 15 个身份全部为 in-house；产品链 15 个节点；HACCP 明确只覆盖 9 个原有核心产品，6 个延伸身份不在审查范围。

### 内容深度、原创性和引用

- 英文产品页最低 1,286 词；英文规格页最低 954 词；英文文章最低 1,132 词；中文产品页最低 1,805 汉字；中文规格页最低 1,153 汉字；中文文章最低 1,414 汉字。
- 64 篇文章 / 6 个 Pillar；每语言 32 篇；94 个 FAQPage、约 240 个唯一问题。
- 文章正文近重复最高仅 0.123（en）/0.142（zh），不是模板拼接。
- 32/32 文章有编辑立场段（每语言 32）；不是 183 页全站声明。
- 外部链接约 1,158 个、15 个 host；168/183 页至少一个外链；法律、联系、根入口等 15 页按用途不需要外链。
- 标准引用覆盖 GB/T 15681-2022、GB/T 8235-2019、LS/T 3317-2019、NY/T 216-2023、GB 1886.175-2016、GB 2761/2762/2763、GB 13078、GB 14881、GB 7718/28050 和 NHC 2017 函件。
- JSON-LD 解析错误 **0**；Product 30、FAQPage 94、BreadcrumbList 180、Organization 183、WebSite 183、Article 64。
- 英文页面 CJK 残留 **0**；无 `FDA Approved`、`Certified`、`Organic`、`Non-GMO` 等未经证据的宣称。

### 多语言和页面结构

- 183 页 hreflang；每页 en/zh 互指；x-default 182 页（仅根入口缺）。
- 183 页 canonical 与 sitemap 对齐；无重复 title/description；0 孤立页；产品页最低入链 5。
- 30 个产品页均有产品规格、FAQ、Further reading、相关产品和邮件 CTA。
- 页脚 183 页显示 `martin@dinweys.com` 和 `+86 13323237275`（Phone / WhatsApp / WeChat）；中文页显示“邮箱 / 电话 · WhatsApp · 微信”。

## 评分说明

- **技术 91：** 183/183 可访问、索引/ canonical / H1 / 404 / 301 / 侧车 / OG / 安全头全部通过；扣分只在公开入口和规格 meta 的 review 文案、llms 摘要、x-default、Accept 协商。
- **内容 80：** 深度、原创、产品身份和规格体系强；扣分是包装/出口页与 25 kg/OEM/500 kg/24 个月直接冲突，中文标准页仍说缺规格，HACCP 是测试数据集。
- **E-E-A-T 79：** 法定实体、USCC、海关备案、审核团队、方法页、标准引用齐全；证书编号/范围、实拍产品图、批次 COA 仍缺，不能用文案补。
- **加权 84.2：** 结构上已可运营；公开文案一致性未达干净通过。

## 建议修复顺序

1. **P0（先做，纯文案/配置）：** 根页 Review build、9 个规格页 Review copy、中文 HACCP meta、llms 摘要。
2. **P1（对外推广前）：** 统一包装/出口/保质期与 25 kg/OEM/500 kg/24 个月；同步中文标准页；决定 HACCP 是真实计划还是模板。
3. **P2（证据和增强）：** 证书、5 张实拍、价格 schema 语义、日期、x-default、Accept 说明、qcc/registerchina、源 robots/OG、相似度。
4. 重新构建并逐页验证 183 个 URL；不要用“已修复”代替线上 200 和文本检查。

## 审计命令与证据

- `npm run build`：184 files / 183 content pages + 404。
- 线上 sitemap 逐页：183 URL / 183 HTTP 200 / 0 bad。
- 线上 `noindex=0`、缺 canonical `0`、H1≠1 `0`、`<form>=0`。
- `curl` `https://chinaflaxseed.com/robots.txt`：`Allow: /` + sitemap；线上与 `dist` 一致。
- `curl` `https://chinaflaxseed.com/en/index.md`：200 `text/markdown; charset=utf-8`。
- `curl -H 'Accept: text/markdown' /en/packaging-logistics/`：仍 `text/html`。
- JSON-LD 解析：0 错误；Product 30、FAQPage 94、BreadcrumbList 180。
- 相似度：全站 352 对，整页最高 0.693；正文 en 0.58 / zh 0.566；文章 en 0.123 / zh 0.142。
- 线上核验时间：2026-12-06 17:13 CST。

**审计结论：** 这是一套内容和技术底子都较强的 183 页独立站；当前不是“内容不够”，而是“发布状态和商业条款的最后一致性没清干净”。先把 4 组 P0 标签和 3 组 P1 冲突修掉，再谈 E-E-A-T 证据补齐，性价比最高。
