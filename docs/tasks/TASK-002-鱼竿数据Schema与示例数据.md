---
id: TASK-002
title: 鱼竿数据 Schema 设计与示例数据
created: 2026-05-10
updated: 2026-05-10
status: pending
review_status: reviewed
related_arch: ARCH-001-M1
related_prd: PRD-001
assignee: AI
milestone: MS-001
---

# TASK-002: 鱼竿数据 Schema 设计与示例数据

## 0. 审阅记录

- **审阅日期**：2026-05-10
- **Brainstorming 拓展**：
  - 50 款数据是否覆盖各价位段和主流品牌
  - 数据校验脚本运行环境（需 tsx 或 ts-node）
  - 手动录入效率问题，是否需要导入工具
  - 同型号不同尺寸重量差异的数据结构支持
- **红蓝对抗发现**：
  - 🔴 红方攻击点：应提供 CSV 导入工具提高效率
  - ⚖️ 最终裁定：驳回 — 50 款 JSON 手动录入可行，后续再考虑
  - 🔴 红方攻击点：品牌覆盖度应有明确要求
  - 🔵 蓝方防御：认同，需确保多品牌覆盖
  - ⚖️ 最终裁定：采纳 — 补充至少覆盖 6 个主流品牌
- **审阅结论**：已修订（补充品牌覆盖度要求）

## 1. 任务目标

引用 ARCH-001-M1。定义鱼竿数据的 JSON Schema，创建 TypeScript 类型定义，录入至少 50 款真实鱼竿的参数数据。

## 2. 完成标准

- [ ] JSON Schema 定义完成，覆盖所有 PRD-001-R1 中的字段
- [ ] TypeScript 类型定义与 Schema 一致
- [ ] 录入 ≥50 款鱼竿数据，覆盖 ≥6 个主流品牌（达瓦、禧玛诺、光威、化氏、天元、钓鱼王等）
- [ ] 数据覆盖低/中/高端价位段
- [ ] 数据校验脚本可运行，校验通过
- [ ] 品牌列表 JSON 完成

## 3. 实施步骤

1. 定义 src/data/rods/schema.json
2. 创建 src/types/rod.ts 类型定义
3. 创建 src/data/rods/brands.json 品牌列表
4. 录入鱼竿数据到 src/data/rods/rods.json
5. 编写数据校验脚本 scripts/validate-data.ts
6. 运行校验确认数据完整性

## 4. 依赖关系

- 前置任务：TASK-001（需要项目基础结构）

## 5. 备注

数据来源以各品牌官方参数为主，标注 data_source: "official"。
