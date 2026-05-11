---
id: ARCH-001
title: 台钓鱼竿知识平台架构设计
version: v1.0
created: 2026-05-10
updated: 2026-05-10
related_prd: PRD-000, PRD-001, PRD-002, PRD-003
current_version: 0.1.0
---

# ARCH-001: 台钓鱼竿知识平台架构设计

## 1. 概述

引用 PRD-000。本文档定义台钓鱼竿知识平台的技术架构。初期采用纯前端静态站方案，数据以 JSON 文件形式管理，通过 SSG（静态站点生成）实现 SEO 友好和快速加载。

## 2. 技术选型

| 层面 | 选型 | 理由 |
|------|------|------|
| 框架 | Next.js (App Router) | SSG 支持好、SEO 友好、React 生态丰富 |
| 样式 | Tailwind CSS | 移动端优先、开发效率高 |
| 数据存储 | JSON 文件 + 静态生成 | 初期无需后端，部署简单 |
| 部署 | Vercel / Cloudflare Pages | 免费额度充足、CDN 全球加速 |
| 图片 | next/image + WebP | 自动优化、懒加载 |
| 搜索 | 客户端全文搜索（Fuse.js） | 无需后端，数据量可控 |

## 3. 模块划分

| 模块编号 | 模块名称 | 职责 | 依赖 |
|---------|---------|------|------|
| ARCH-001-M1 | 数据层 | 鱼竿 JSON 数据管理、数据校验 schema | 无 |
| ARCH-001-M2 | 鱼竿数据库页面 | 列表/筛选/对比/详情页面 | M1 |
| ARCH-001-M3 | 知识科普页面 | MDX 文章渲染、分类导航 | M1（嵌入卡片） |
| ARCH-001-M4 | 评测推荐页面 | 评测文章、排行榜、选竿助手 | M1, M3 |
| ARCH-001-M5 | 公共组件 | 布局、导航、鱼竿卡片、对比表格 | 无 |
| ARCH-001-M6 | SEO 与性能 | 结构化数据、sitemap、PWA | 无 |

## 4. 接口定义

### 数据层接口（M1）

鱼竿数据 JSON Schema：

```json
{
  "id": "string",
  "brand": "string",
  "series": "string",
  "model": "string",
  "lengths": [3.6, 3.9, 4.5, 4.8, 5.4, 6.3, 7.2],
  "sections": "number",
  "collapsed_length": "number (cm)",
  "weight": { "3.6": 68, "4.5": 95 },
  "tip_diameter": "number (mm)",
  "butt_diameter": "number (mm)",
  "action": "19调 | 28调 | 37调 | 46调 | 55调",
  "hardness": "极硬 | 偏硬 | 中硬 | 中性 | 偏软",
  "carbon_tonnage": "string (如 46T, 40T+46T)",
  "price_range": { "min": 100, "max": 300 },
  "target_fish": ["鲫鱼", "鲤鱼", "草鱼"],
  "scenarios": ["野钓", "黑坑", "竞技"],
  "data_source": "official | measured",
  "image": "string (path)",
  "description": "string"
}
```

### 页面路由

```
/                       首页
/rods                   鱼竿数据库列表
/rods/[id]              鱼竿详情
/rods/compare           鱼竿对比
/knowledge              知识科普目录
/knowledge/[slug]       知识文章详情
/reviews                评测推荐
/reviews/[slug]         评测文章详情
/rankings               排行榜
/guide                  选竿助手
```

## 5. 数据模型

### 鱼竿数据文件组织

```
src/data/
├── rods/
│   ├── schema.json          # 数据校验 schema
│   ├── brands.json          # 品牌列表
│   └── rods.json            # 所有鱼竿数据
├── knowledge/
│   └── categories.json      # 知识分类
└── reviews/
    └── rankings-config.json # 排行榜配置
```

### 内容文件组织

```
src/content/
├── knowledge/               # MDX 知识文章
│   ├── basics/
│   ├── guide/
│   ├── scenarios/
│   └── maintenance/
└── reviews/                 # MDX 评测文章
```

## 6. 技术风险

| 风险 | 影响 | 缓解措施 |
|------|------|---------|
| 鱼竿数据量增长后 JSON 文件过大 | 首屏加载变慢 | 按品牌分片加载、引入数据库 |
| 客户端搜索性能 | 数据 >500 条时可能卡顿 | 预建索引、Web Worker |
| 内容更新频率 | 需要重新部署 | 后续引入 CMS 或 API |

## 7. 变更历史

| 版本 | 日期 | 变更内容 | 影响评估 |
|------|------|---------|---------|
| v1.0 | 2026-05-10 | 初始版本 | — |
