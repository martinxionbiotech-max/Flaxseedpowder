# DINWEYS Document Pack — Source Inventory

- 版本：V1
- 接收日期：2026-12-04
- 原始文件：`source/DINWEYS_Flaxseed_Powder_Documents_v1.zip`
- SHA-256：`b832e4feb85279357ea6e0dd72c4909decb5bf907b7cc7f9a9847cd4bb64912f`
- 文件数：11
- 总词数：37,783
- 语言：英文 + 简体中文（多数页面为双语 Markdown）

## 文件清单

| # | 文件 | 词数 | 主要用途 | 关键状态 |
|---:|---|---:|---|---|
| 1 | `DINWEYS_Homepage_Draft_v1.md` | 2,484 | 首页文案与定位 | 双语；含待确认内容 |
| 2 | `DINWEYS_Flaxseed_Powder_Product_Page_v1.md` | 3,724 | 核心产品页：全脂亚麻籽粉 | 双语；包装/规格待确认 |
| 3 | `DINWEYS_Pet_Food_Applications_Page_v1.md` | 3,530 | 宠物食品应用页 | 双语；不能给通用添加量 |
| 4 | `DINWEYS_Manufacturing_Quality_Page_v1.md` | 4,607 | 加工与质量页 | 双语；工艺/检测需证据 |
| 5 | `DINWEYS_Export_Supply_Page_v1.md` | 3,044 | 出口供应与物流页 | 双语；天津港/出口注册需证据 |
| 6 | `DINWEYS_About_Us_Page_v1.md` | 2,452 | 关于 DINWEYS | 双语；主体/地址/资质待确认 |
| 7 | `DINWEYS_Product_Range_Page_v1.md` | 4,378 | 7 类产品总览 | 双语；产品供应状态待确认 |
| 8 | `DINWEYS_Contact_RFQ_Page_v1.md` | 3,277 | 联系与 RFQ | 双语；邮箱/电话/地址/表单方案待确认 |
| 9 | `DINWEYS_Resources_Knowledge_Hub_v1.md` | 3,154 | 知识库枢纽页 | 双语；文章尚未创建 |
| 10 | `DINWEYS_SEO_Website_Integration_Spec_v1.md` | 3,396 | 全站 SEO/技术规范 | 中文；域名/主体/产品数据占位 |
| 11 | `DINWEYS_Agent_Content_Enrichment_Guide_v1.md` | 3,737 | Agent 主执行指南 | 中文；Phase 1–8 交付要求 |

## 已识别的文档级问题

1. **URL 不一致**
   - About 草稿建议 `/en/about-dinweys/`，SEO 规范写 `/en/about/`。
   - Applications 草稿建议 `/en/applications/flaxseed-ingredients-for-pet-food/`，SEO 规范写 `/en/applications/pet-food/`。
   - 必须在 Phase 1 锁定一套 URL，后续 canonical、hreflang、sitemap 全部以此为准。

2. **SEO 元信息超长**
   - About title 69 字符；Export 63；Resources 63。
   - 9 个核心页的 meta description 多数 172–228 字符，超过建议的 140–155。
   - Phase 1 应逐页重写成 30–60 字符 title、140–155 字符 description，并保留页面真实内容。

3. **产品矩阵存在 7 类 vs 6 类的表述差异**
   - Product Range 明确列 7 类：Full-Fat Powder、Press Cake、Expeller-Pressed Meal、Defatted Meal、Oil、Hulls、Gum。
   - Homepage 的产品区以 Powder、Meal、Oil、Cake、Hulls、Gum 展示，未完整使用 7 个标准名称。
   - 执行时必须统一为标准 7 类，且 `Flaxseed Meal` 不作为模糊总称。

4. **关键资料仍为占位**
   - 域名：`YOUR-DOMAIN.com`。
   - 联系页：销售邮箱、WhatsApp、电话、地址、工作时间均为 `[to be confirmed]`。
   - 包装：`20 kg / 25 kg` 只是示例，不能直接发布。
   - 产品规格、COA、工厂地址、产能、认证、出口注册、保质期均未提供原始证据。

5. **照片与证据缺口**
   - 工厂外观、车间、设备、原料、包装、检测、港口照片未提供。
   - 不能使用网络图片冒充 DINWEYS 实拍。
   - 没有真实客户案例，不应创建 Case Study；可先做 Technical Application Note。

6. **表单后端未定**
   - Contact 文档只有字段和流程，没有服务端实现。
   - 需要选择 Cloudflare Pages Functions / Worker + Turnstile + 邮件服务或数据库方案；密钥不得进前端。

7. **产品详情页缺口**
   - 现有文档只有 Flaxseed Powder 一个完整产品页。
   - Press Cake、Expeller-Pressed Meal、Defatted Meal、Oil、Hulls、Gum 仍需在确认供应状态和规格后建页。

8. **法规与健康声明边界**
   - 文档明确禁止 `FDA Approved`、`Certified`、`Pet Food Grade`、`Organic`、`Non-GMO` 等无证据状态。
   - 不能给犬猫通用添加量、疾病预防/治疗或健康功效承诺。
