# Flaxseedpowder — DINWEYS 文档包

本仓库用于 DINWEYS（亚麻籽宠物食品原料）中英文 B2B 网站的实施。当前提交只包含**原始文档包、展开后的 Markdown 源文件、来源清单和执行方案**，尚未生成网站代码，也没有把任何未经核实的工厂、产品、认证或出口声明发布到生产环境。

## Source pack

- 原始压缩包：`source/DINWEYS_Flaxseed_Powder_Documents_v1.zip`
- 文件大小：155,962 bytes
- SHA-256：`b832e4feb85279357ea6e0dd72c4909decb5bf907b7cc7f9a9847cd4bb64912f`
- 解压目录：`source/unpacked/`
- 文档数量：11 个 Markdown
- 总词数：37,783
- 源文档版本：V1（2026-12-04 交付）

## 当前状态

| 项目 | 状态 |
|---|---|
| 文档包上传 | 已完成 |
| 解压与来源核对 | 已完成 |
| 页面内容阅读 | 已完成 |
| 执行方案 | `docs/EXECUTION_PLAN.md` |
| 网站代码 | 尚未开始 |
| 生产部署 | 未进行 |
| 最终域名 | 待确认 |
| 法定主体/地址/联系方式 | 待确认 |
| 产品规格/COA/工厂实拍 | 待确认 |

## 重要约束

- 不编造工厂地址、产能、设备、认证、检测值、客户、出口国家、库存、价格或交期。
- 全脂粉、压榨饼、压榨粕、脱脂粕必须分开命名和建数据档案；脱脂方式未确认时不得写 `Solvent-Extracted`。
- 没有真实证据时，不得使用 `FDA Approved`、`Certified`、`Pet Food Grade`、`Organic`、`Non-GMO` 等状态词。
- 英文与中文分别编辑；所有核心页面使用独立 URL、互相指向的 hreflang 和自引用 canonical。
- 未经人工审核不部署生产环境。

## 目录

```text
Flaxseedpowder/
├── README.md
├── source/
│   ├── DINWEYS_Flaxseed_Powder_Documents_v1.zip
│   └── unpacked/                  # 11 份原始 Markdown
├── docs/
│   ├── SOURCE_INVENTORY.md        # 文件用途、词数、版本
│   └── EXECUTION_PLAN.md          # 分阶段执行方案
└── src/                           # 待建立
```
