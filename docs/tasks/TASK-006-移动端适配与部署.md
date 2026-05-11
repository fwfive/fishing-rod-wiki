---
id: TASK-006
title: 移动端适配与部署
created: 2026-05-10
updated: 2026-05-10
status: pending
review_status: reviewed
related_arch: ARCH-001-M6
related_prd: PRD-001
assignee: AI
milestone: MS-001
---

# TASK-006: 移动端适配与部署

## 0. 审阅记录

- **审阅日期**：2026-05-10
- **Brainstorming 拓展**：
  - PWA 离线缓存策略
  - Vercel 部署需要 GitHub 仓库
  - 是否需要自定义域名
  - OG 图片社交分享预览
- **红蓝对抗发现**：
  - 🔴 红方攻击点：OG 图片对社交分享重要（钓友群分享）
  - 🔵 蓝方防御：认同，微信群分享场景多
  - ⚖️ 最终裁定：采纳 — 补充 OG 图片配置
  - 🔴 红方攻击点：应配置自定义域名
  - ⚖️ 最终裁定：部分采纳 — 列为可选项，先用 Vercel 默认域名
  - 🔴 红方攻击点：PWA 缓存更新问题
  - ⚖️ 最终裁定：已覆盖 — next-pwa 默认 stale-while-revalidate
- **审阅结论**：已修订（补充 OG 图片配置）

## 1. 任务目标

引用 ARCH-001-M6。完成全站移动端适配检查、性能优化和部署上线。

## 2. 完成标准

- [ ] 所有页面在 375px-428px 宽度下布局正常
- [ ] 触控交互友好（按钮尺寸 ≥44px、间距合理）
- [ ] Lighthouse 移动端评分 ≥90（Performance）
- [ ] 配置 PWA manifest 和 service worker
- [ ] 配置 OG 图片和社交分享元数据
- [ ] 部署到 Vercel，默认域名可访问
- [ ] sitemap.xml 和 robots.txt 配置正确
- [ ] （可选）自定义域名配置

## 3. 实施步骤

1. 逐页面检查移动端布局，修复问题
2. 运行 Lighthouse 审计，优化性能瓶颈
3. 配置 PWA（manifest.json + next-pwa）
4. 配置 OG 图片和 meta 标签
5. 配置 sitemap 和 robots.txt
6. 推送代码到 GitHub，关联 Vercel 部署
7. 验证线上访问正常

## 4. 依赖关系

- 前置任务：TASK-003, TASK-004, TASK-005（所有页面完成后）

## 5. 备注

无
