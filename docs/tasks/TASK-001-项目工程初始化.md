---
id: TASK-001
title: 项目工程初始化
created: 2026-05-10
updated: 2026-05-10
status: pending
review_status: reviewed
related_arch: ARCH-001-M5, ARCH-001-M6
related_prd: PRD-001
assignee: AI
milestone: MS-001
---

# TASK-001: 项目工程初始化

## 0. 审阅记录

- **审阅日期**：2026-05-10
- **Brainstorming 拓展**：
  - 缺少 src/data/ 和 src/content/ 目录结构创建（ARCH-001-M1 已定义）
  - 未提及 Node.js 版本要求和包管理器选择
  - 未包含 ESLint/Prettier 配置细节
  - Fuse.js 搜索库是否此阶段安装
  - MDX 支持是否需要预配置
- **红蓝对抗发现**：
  - 🔴 红方攻击点：数据目录（src/data/、src/content/）属于工程骨架，应在此任务创建
  - 🔵 蓝方防御：认同，数据目录是骨架的一部分
  - ⚖️ 最终裁定：采纳 — 补充数据目录创建到完成标准和实施步骤
  - 🔴 红方攻击点：Fuse.js 应此处安装？
  - ⚖️ 最终裁定：驳回 — 搜索功能属于 TASK-003 范畴
  - 🔴 红方攻击点：MDX 支持未配置
  - ⚖️ 最终裁定：驳回 — MDX 属于 v0.2 阶段（PRD-002），MVP 不涉及
- **审阅结论**：已修订（补充数据目录创建）

## 1. 任务目标

引用 ARCH-001。初始化 Next.js 项目，配置 Tailwind CSS、TypeScript、ESLint，建立基础目录结构和公共布局组件。

## 2. 完成标准

- [ ] Next.js App Router 项目创建成功
- [ ] Tailwind CSS 配置完成，移动端优先断点设置
- [ ] TypeScript 严格模式启用
- [ ] 基础布局组件（Header、Footer、Layout）完成
- [ ] 首页骨架页面可访问
- [ ] src/data/ 和 src/content/ 目录结构创建完成
- [ ] dev server 正常启动

## 3. 实施步骤

1. 使用 create-next-app 创建项目（TypeScript + App Router + Tailwind）
2. 配置 tailwind.config 移动端优先断点
3. 创建 src/data/rods/、src/data/knowledge/、src/data/reviews/ 目录
4. 创建 src/content/knowledge/、src/content/reviews/ 目录
5. 创建 src/components/layout/ 目录，实现 Header/Footer/Layout
6. 创建首页骨架（导航到各子模块的入口）
7. 验证 dev server 启动正常

## 4. 依赖关系

- 前置任务：无

## 5. 备注

无
