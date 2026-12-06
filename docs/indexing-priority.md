# 上线索引与页面竞争计划（185 URL）

**日期：** 2026-12-06  
**站点：** https://chinaflaxseed.com  
**范围：** 185 个可索引 HTML 页面 + 404；92 组英文/中文对应页；1 个根域入口。

## 1. 当前发布状态

- 185 个页面均为 `index,follow`，sitemap 185 条，无 noindex 页面。
- 92 组中英文页面已通过 `npm run verify:hreflang`：双向 hreflang、canonical、x-default 全部一致，0 错误。
- schema 已通过 `npm run verify:schema`：30 个 Product、182 个 BreadcrumbList、185 个 Organization/WebSite、94 个 FAQPage，0 错误。
- 页面数量本身不是问题；问题在于抓取预算、内链权重和文章意图重叠。不要用批量 noindex 或删页来处理，否则会丢掉已经建立的产品页和规格页。

## 2. 索引优先级

### Tier 1 — 先保证商业核心页（约 89 页）

1. 根域 `/`、`/en/`、`/zh/`：根域已改为商业入口，不再只是语言选择。
2. 产品中心与全产业链：`/en/products/`、`/zh/products/`、`/en/product-chain/`、`/zh/product-chain/`。
3. 15 个产品页 ×2 语言：30 页。优先 40/80/120 目全脂粉、饼粉、脱脂粉、籽仁/仁油/壳粉，因为它们承担产品身份和长尾词。
4. 15 份内控规格书 ×2 语言：30 页。规格页是“参数 + 方法 + 基准 + 标准适用性”的落地页，应与产品页互相链接。
5. 公司与证据页：`factory`、`certifications`、`quality-assurance`、`about`、`contact` 各 2 语言，共 10 页。
6. 6 个 pillar 页 ×2 语言：12 页。

**动作：** 在 Google Search Console 中只对 Tier 1 的核心 URL 使用“请求编入索引”；其余页面依靠 sitemap、内链和自然抓取。不要对 185 条逐个请求，避免把抓取预算浪费在法务页和低优先文章上。

### Tier 2 — 文章簇（约 52 页）

32 篇文章 ×2 语言，减去 6 个 pillar ×2 = 52 个 cluster 页。每篇已在页面顶部加入“本文回答 / 不替代”范围块（`src/data/articleIntent.ts`），用于区分相邻搜索意图。

**动作：**
- 每个 pillar 只保留一个主入口，cluster 回链 pillar；不要把同一查询写成两个标题。
- 发布后 28 天看 Search Console 的 query 数据：如果两篇文章在同一 query 下反复互换排名，先改标题、首段和内链，不要直接合并商业页。
- 对“40 vs 80 vs 120 目”“粉 vs 粕”“饼 vs 粕”“全脂粉 vs 饼粉”四组高相近意图，优先检查标题差异和首段答案，而不是继续加文章。

### Tier 3 — 法务、支持与工具页（约 44 页）

法务 7 页 ×2、应用/出口/包装/技术资料/标准/工艺/HACCP/研发/编辑/方法/更正等支持页。它们需要被索引，但不应该占用 Tier 1 的请求编入索引名额。

**动作：** 保留在 sitemap 和页脚/侧栏内链中；不单独请求编入索引。每季度复核一次法务日期和公司事实。

## 3. 监控指标

| 指标 | 观察周期 | 判断 |
|---|---|---|
| sitemap 已提交 / 已编入索引 | 上线后 7、14、28 天 | 核心页未编入索引时先查 canonical、内链和抓取，不要先改内容 |
| 每页 impressions / clicks / CTR | 每 28 天 | 有 impressions 无 clicks 的页面优先改 title 和 description |
| query 与落地页对应 | 每 28 天 | 同一 query 出现多个落地页时，按 `articleIntent.ts` 检查意图重叠 |
| 产品页与规格页互链 | 每次发布 | 产品页必须有规格书入口；规格页必须回产品页 |
| 404 / 软 404 / 重定向 | 每周 | 任何产品页或规格页 404 先回滚或补 301，不要用 noindex 掩盖 |
| Core Web Vitals | 每月 | LCP、INP、CLS 不达标时先查图片和第三方脚本，不用内容改写替代性能修复 |

## 4. 页面竞争的处理顺序

1. **先看标题和 H1 是否在抢同一个查询。** 例如两篇文章都写“亚麻籽粉怎么选”，先改其中一篇的标题、首段和结论，而不是加第三篇。
2. **再看内链锚文本。** 同一锚文本全站指向多个页面，会让搜索引擎难以判断主页面；每个查询只保留一个主落地页。
3. **最后才考虑合并。** 只有两页正文高度重复、且都没有独立商业价值时才合并并 301；产品页和规格页不要为了“减少 URL”而合并。
4. **不要用 noindex 处理竞争。** 这些页面都承担真实产品/技术查询；noindex 会把已建立的入口直接从索引中移除。

## 5. 需要业主提供的外部数据

- Google Search Console 的 sitemap 提交状态、Coverage 报告和 query 数据；
- Bing Webmaster Tools（如使用）；
- Cloudflare Web Analytics 的 RUM/Core Web Vitals 面板（若已启用）；
- 任何付费关键词工具的实际 volume（本计划不编造搜索量）。

没有这些后台权限时，本计划只能给出页面优先级和站内检查，不能声称“已编入索引”或“某关键词排名”。
