# GSC 提交前最终检查（2026-12-06）

**站点：** https://chinaflaxseed.com  
**检查时间：** 2026-12-06 18:04 CST  
**代码版本：** `7491652`（站点构建 `082736b`）  
**结论：** **站点技术侧已具备提交条件；GSC 所有权验证尚未完成，因此现在还不能在 Search Console 完成 sitemap 提交。**

## 1. 通过项

| 检查 | 结果 |
|---|---|
| HTTPS / 裸域 | 200；`http://` → 301 HTTPS；`www` → 301 裸域 |
| robots.txt | 200，`User-agent: *` / `Allow: /`，末尾 `Sitemap: https://chinaflaxseed.com/sitemap-index.xml` |
| sitemap-index | 200，合法 XML，指向 `sitemap-0.xml`，`lastmod 2026-12-06` |
| sitemap-0 | 200，185 个 URL，185 个 `lastmod`，全部 HTTPS 裸域，无参数、无 www |
| sitemap URL 状态 | 185/185 返回 200，0 个 3xx/4xx/5xx |
| 可索引性 | 185/185 无 `noindex`、无 `X-Robots-Tag: noindex` |
| canonical | 185/185 为自指绝对 URL；sitemap URL 集合 = canonical 集合 |
| hreflang | 92 组中英文页面，双向、x-default、canonical 全部通过，0 错误 |
| 标题/描述 | 185 个 title 唯一；185 个 description 唯一；英文 description 140–155，0 越界 |
| H1 / lang | 185/185 恰好 1 个 H1；英文 `en`、中文 `zh-CN` |
| Schema | 30 Product、182 BreadcrumbList、185 Organization、185 WebSite、94 FAQPage；JSON-LD 0 解析错误 |
| Googlebot | 根页、产品页、中文规格页、文章页、sitemap 均以 Googlebot UA 返回 200，无 `cf-mitigated` |
| 404 | 未知路径返回 404；不在 sitemap 中 |
| 安全/抓取头 | HSTS、CSP、X-Content-Type-Options、X-Frame-Options 存在 |
| 移动端 | 390px 无横向溢出；固定询盘条不遮挡页脚 |
| Markdown 侧车 | 185 份；`/index.md` 等返回 `text/markdown` |

## 2. 唯一阻塞项：GSC 所有权验证

实际检查：

```text
dig TXT chinaflaxseed.com            -> 无 TXT 记录
dig TXT _google.chinaflaxseed.com    -> 无记录
HTML <meta name="google-site-verification"> -> 无
public/google*.html 验证文件          -> 无
```

因此：

- 如果使用 **Domain property**：需要在 Cloudflare DNS 添加 Google 提供的 `google-site-verification=...` TXT 记录。
- 如果使用 **URL-prefix property**：需要在站点根添加 Google 提供的 HTML 验证文件，或在 `<head>` 添加验证 meta。
- 当前没有 Google 验证 token，也没有 GSC 后台权限，无法代为完成验证。

**这不影响站点被抓取，但会影响“提交 sitemap”这一步。** 没有验证资源，GSC 无法把 sitemap 归属到该站点。

## 3. 建议提交顺序

1. 在 GSC 添加 **Domain property** `chinaflaxseed.com`（优先，覆盖 www/apex/http/https）。
2. 按 Google 提供的 TXT 值在 Cloudflare DNS 添加记录；等待 DNS 生效后在 GSC 点验证。
3. 验证通过后提交 **`https://chinaflaxseed.com/sitemap-index.xml`**（不是 `/sitemap.xml`，该路径目前 404）。
4. 只对 `docs/indexing-priority.md` 的 Tier 1 核心 URL 使用“请求编入索引”；不要 185 条逐个请求。
5. 7/14/28 天查看 sitemap 已提交/已编入索引、Coverage、query 和 Core Web Vitals。

## 4. 提交后预期

- 新域名、无外链历史，索引不会当天完成；核心商业页先进入，文章簇靠 sitemap 和内链逐步发现。
- Product schema 没有 offers/price，这是本站“纯询价”决策；它不会阻止索引，但不要期待商品富媒体结果。
- FAQPage 94 个；Google 对 FAQ 富媒体展示有限制，索引正常不代表一定展示 FAQ 富媒体。
- `sitemap-index.xml` 和 `sitemap-0.xml` 的内容类型是 `application/xml`；GSC 可正常读取。

## 5. 结论

**站点侧：PASS。**  
**GSC 提交：等待所有权验证。**  
完成 DNS TXT 或 HTML 验证后，即可提交 sitemap；当前不应声称“已提交 GSC”或“已被 Google 收录”。
