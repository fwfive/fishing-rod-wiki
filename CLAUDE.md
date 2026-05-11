# 项目文档规范

<!-- yumao-workflow spec_version: 8 -->
<!-- 此标记用于 update 命令检测规范版本，请勿删除 -->

本项目采用"文档驱动 AI 开发"范式，所有文档位于 docs/ 目录下。

## 文档体系

| 目录/文件 | 内容 | 生命周期 |
|----------|------|---------|
| docs/STATUS.md | 项目状态摘要 | 常驻 |
| docs/prd/ | 需求文档 | 永久 |
| docs/architecture/ | 架构设计 | 永久 |
| docs/processes/ | 流程文档 | 永久 |
| docs/tasks/ | 任务清单 | 活跃 |
| docs/changelog/ | 变更日志 | 可归档 |
| docs/issues/ | 问题登记簿 | 可归档 |
| docs/issues/LESSONS.md | 经验库 | 常驻 |
| docs/test-reports/ | 测试报告 | 可归档 |
| docs/milestones/ | 里程碑 | 永久 |
| docs/archive/ | 归档目录 | 历史记录 |
| docs/CREDENTIALS.md | 凭证注册表 | 常驻 |

## AI 启动必读（两件套）

每次开始工作前，按以下顺序读取：
1. 本文件（CLAUDE.md）—— 了解项目规则
2. docs/STATUS.md —— 了解项目当前状态

仅在需要深入某个方向时，再读取对应目录的 INDEX.md 和具体文档。

> **注意**：LESSONS.md 不在启动时读取。它的读取时机是"修改代码前"（见强制规则第 1 条），确保在真正需要经验的时刻才加载，避免浪费上下文窗口。

## 强制规则

1. **修改代码前**：执行两项并列检查——(a) 查阅 issues/INDEX.md，检查是否有活跃的相关问题需要注意；(b) 查阅 LESSONS.md（≤20 条时直接读）或 LESSONS-INDEX.md（>20 条时先读索引，按领域关键词匹配后按需读详情），检查是否有相关历史经验。两项检查相互独立，issues/INDEX.md 无相关记录不代表 LESSONS 中也没有
2. **任务完成时**（v1.2 修订）：先在 changelog/ 下创建变更记录（任务级粒度，非逐次提交），再调用完成宏（`bash <PRELUDE_PATH> complete_task <TASK-NNN>`）一次性完成 6 步原子操作——前置检查（review_status / CHANGE / TEST）→ 备份 → frontmatter 同步 → INDEX entry 同步 → STATUS.md 局部更新 → archive_pending 标记 → 备份清理。完成宏由 prelude 提供，**AI 不得手工拼凑这些步骤**——拼凑会导致漂移。完成宏失败时已自动回滚，不留半状态
3. **遇到 bug**：调试超过一轮，必须在 issues/ 下创建问题记录
4. **调试记录**：失败的尝试也必须记录，防止重复调试
5. **信息不重复**：用编号引用其他文档，不复制内容。ISSUE 的解决方案引用 CHANGE 编号，CHANGE 的关联问题引用 ISSUE 编号
6. **只追加不删改**：changelog 和 issues 只追加新记录，不修改或删除历史
7. **INDEX.md 自愈**：每次读取 INDEX.md 时，用 ls 校验目录实际文件，发现不一致时先修复再继续
8. **STATUS.md 更新**：每完成一个 TASK、创建一个 ISSUE、或执行归档后，立即更新 STATUS.md 反映最新项目状态（不要等到会话结束，避免意外中断导致状态丢失）
9. **PRD 变更级联**：PRD 更新后，必须在变更历史中记录影响评估，并检查下游文档
10. **PRD 反向变更**：在开发或调试中发现需求层面的问题时，必须创建 ISSUE（type: change_request），暂停相关任务，等待用户确认后才能修改 PRD
11. **变更请求提醒**：AI 启动时如果在 STATUS.md 中发现"PRD 变更请求（待确认）"区域有条目，必须在开始其他工作前主动提醒用户处理
12. **状态完整性检查（轻量级）**：AI 启动时，不主动扫描所有 INDEX.md（避免违反懒加载原则）。而是在后续工作中，当 AI 因懒加载而读取某个 INDEX.md 时，顺便比对其最新条目日期与 STATUS.md 的 `updated` 日期。如果发现 INDEX.md 中有比 STATUS.md 更新的条目（说明上次操作未完成状态同步），应先执行一次 status 全量重建，修复 STATUS.md 后再继续工作
13. **文档元数据维护**：创建文档时，front matter 中的 `created` 和 `updated` 均填当天日期。修改任何文档内容时，必须同步更新该文档 front matter 中的 `updated` 字段为当天日期。INDEX.md 中的"日期"列通过以下三种时机保持一致：(a) 紧急同步——修改文档时同步更新对应 INDEX.md 条目日期；(b) 懒加载同步——首次读取 INDEX.md 时若发现日期不一致，先修复再继续；(c) status 重建时全量对齐
14. **TASK 创建后自动审阅**：每个 TASK 创建时 `review_status` 设为 `unreviewed`。创建完成后必须立即执行审阅流程（Brainstorming 拓展 + 红蓝对抗收敛），审阅通过后将 `review_status` 更新为 `reviewed`，并在 TASK 文档的"## 0. 审阅记录"段落记录审阅过程。批量创建 TASK 时，先全部创建再逐个审阅
15. **TASK 执行前审阅检查**：将 TASK 状态从 `pending` 改为 `in_progress` 前，必须检查 `review_status`。如果是 `unreviewed`，必须先执行审阅流程，审阅完成后才能开始执行。这是防止未审阅 TASK 进入执行的兜底机制
16. **演进 LOOP 闸口**（v1.2 修订）：执行 evolve 命令进入阶段 4 LOOP 自动循环时，每完成 1 个 TASK **必须调用完成宏**（complete_task）才能进入下一个 TASK；TEST result=pass、review_status=reviewed、CHANGE 已创建是完成宏的前置条件，缺失则完成宏拒绝执行，**LOOP 立即 hard stop**（不进入下一个 TASK，不进入下一轮）。任何调试失败、TEST 不 pass、需要新依赖/凭证、触发 PRD 反向变更、token/时间预算超限、STATUS.md LOOP_STOP 标记，都必须立即停止 LOOP 并主动汇报。**LOOP 终点必跑 status 全量重建**（见规则 #23）
17. **演进同步 PRD 走 change_request**：执行 evolve 命令的阶段 3 Apply（一致性同步）时，如果发现 CHANGE 或 ISSUE 揭示了需要修改 PRD（验收标准、非功能需求、用户故事、功能边界等），必须创建 ISSUE(type: change_request) 走"PRD 反向变更流程"，**绝不直接修改 PRD 文档**。ARCH 和 PROC 类的同步可以直接 patch（递增对应 version 并在变更历史登记"evolve 同步: 来源 CHANGE-XXX"）

## 协同模式强制规则（仅 collab 模式生效）

> 以下规则 #18-#21 仅当项目根 `.yumao/mode.yml` 中 `mode: collab` 时生效。
> `mode: solo`（默认）或文件不存在时，本节全部不适用。
> 完整规则源见 `skills/yumao-workflow/references/collab-rules.md`。
> 完整范式见项目根 `AI开发流程规范-v1.1-多终端协同扩展.md`。

**激活前置（fail-closed）**：collab 模式下执行任何 yumao-workflow 命令前，必须确认 `collab-rules.md` 已加载到当前上下文。未加载时拒绝执行并提示用户检查规则注入或切回 solo 模式。

18. **接 TASK 前必取锁**：执行任何 TASK 的代码改动、状态翻转、归档前，必须通过 prelude 的 `acquire_lock <TASK-NNN>` 获取对应 lock。返回 `lock=held_active` 或 `lock=held_stale` 时必须改挑别的 TASK 或终止本次操作，绝不强写。锁的释放由命令框架在 TASK 状态翻到 done 时自动触发
19. **改 PRD/ARCH/PROC 前必标注影响范围**：在执行 change_request 流程之前，必须在对话正文里明确列出：(a) 受影响的下游文档编号（哪些 TASK / TEST / CHANGE / ISSUE 引用了即将修改的对象）；(b) 当前活跃的其它 agent 列表（id + kind + last_seen，通过 `prelude status` 获取）。这是上下文标注，不假装是异步广播——单人单机下用户即消息总线，标注的目的是让用户在切换终端时能快速看到这条信息
20. **每条命令必走 prelude**：所有 yumao-workflow 命令的执行体第一步必须调用 `bash <PRELUDE_PATH> begin <command-name> [task-id]`，最后一步必须调用 `bash <PRELUDE_PATH> end <command-name> [task-id] [--release-lock]`。prelude 内部完成 mode 读取、心跳刷新、锁取释、编号取号。这是把"AI 自觉"转为"工具链强制"的硬合约机制，AI 跳不掉这一步 Bash 调用
21. **演进命令独占（无 force 旁路）**：`/yumao-workflow:evolve` 是全项目级写入操作，collab 模式下必须独占。执行前先 `prelude status` 读 agent 列表，若除自己外存在任何 active agent（last_seen < 30 分钟）则拒绝执行。**本规则无 `--force` 旁路**——并发 evolve 会互相覆盖 STATUS / LESSONS 合并工作。需要并发场景请走"先 collab off 切回 solo"的显式路径

## 完成宏强制规则（v1.2 新增，任何模式生效）

> 以下规则 #22-#23 在 solo / collab 任何模式下都生效。不依赖 mode.yml。
> 完整规范见项目根 `AI开发流程规范-v1.2-完成宏与归档自动化.md`。

22. **ISSUE 状态翻转必经完成宏**：任何 ISSUE 状态从 `active` / `investigating` 改为 `resolved` / `closed` 时，**AI 不得直接改 ISSUE 文档 frontmatter 的 status 字段**——必须通过 `bash <PRELUDE_PATH> complete_task --issue ISSUE-NNN [--also-from TASK-NNN]` 完成。完成宏会校验：(a) LESSONS 已提取关联本 ISSUE 的经验（未提取则在 archive_pending 加 `reason: needs_lesson`，提示用户在 archive 时补提取）；(b) ISSUE frontmatter 状态翻转 + archive_pending 标记；(c) STATUS.md 局部更新。这条规则覆盖 incident hotfix 路径——突发 ISSUE 处理完毕后立刻收尾，不等 evolve 触发
23. **LOOP 终点 status 全量重建**：evolve 阶段 4 LOOP 结束（无论是正常完成 N 个还是触发停止条件）时，必须立即跑一次 `/yumao-workflow:status` 命令全量重建 STATUS.md。这是防止 LOOP 期间多个完成宏的"局部更新"累积漂移的兜底。status 全量重建过程中若发现 frontmatter 与 INDEX 不一致（例如完成宏被部分回滚后留下的不一致），**报告差异但不自动修复**——交由用户决策

## 版本管理规则

- 项目版本号采用 SemVer：MAJOR.MINOR.PATCH
- 0.x.y 阶段为初始开发，1.0.0 为首次正式发布
- MAJOR 递增：不兼容变更；MINOR 递增：新增功能；PATCH 递增：bug 修复
- 复杂项目：各子系统在架构文档 front matter 中维护独立 current_version
- 里程碑文档必须包含兼容性矩阵（复杂项目）
- 发布前必须验证兼容性矩阵中的版本组合

## 凭证管理规则

### 存储
- 凭证值存储在项目根目录 .env 文件中（AI 可读写）
- .env 必须被 .gitignore 排除，AI 每次操作前应校验
- docs/CREDENTIALS.md 记录凭证元信息（变量名、用途、来源），不记录值

### AI 操作凭证的流程
1. 用户提供凭证 → 校验 .gitignore → 写入 .env
2. 同步更新 .env.example（只写变量名和注释）
3. 同步更新 docs/CREDENTIALS.md（只写元信息）

### 安全红线
- docs/ 下任何文档正文中不得出现凭证实际值
- ISSUE/CHANGELOG/TEST_REPORT 中的错误日志必须脱敏（替换为 [REDACTED]）
- CHANGELOG 中不记录凭证的具体值变化，只记录"更新了 CRED-XXX"
- 代码中不硬编码凭证，通过环境变量读取
- 每次操作 .env 前必须校验 .gitignore
- 接收用户凭证后，提醒用户对话记录中可能保留凭证明文，注意对话历史安全

## 引用格式

跨文档引用使用完整编号：
- 引用需求：PRD-001
- 引用架构：ARCH-001-M1
- 引用流程：PROC-001
- 引用任务：TASK-003
- 引用问题：ISSUE-007
- 引用变更：CHANGE-012
- 引用里程碑：MS-001
- 引用凭证：CRED-001

## 归档规则

1. ISSUES：状态为 resolved/closed 后归档（前提：已提取经验总结到 LESSONS.md）
2. CHANGELOG：超过 60 天的变更记录 → 归档
3. TEST_REPORT：result 为 pass 或 invalidated 且超过 30 天 → 归档；result 为 fail 或 partial 的在关联 ISSUE resolved 后超过 30 天 → 归档
4. TASKS：状态为 done 后归档
5. PRD、ARCHITECTURE、PROCESSES、MILESTONES 永不归档
6. STATUS.md、LESSONS.md、CREDENTIALS.md 永不归档
7. 归档操作：移入 docs/archive/ 对应子目录，更新原 INDEX.md
8. 归档追溯：当引用的文档在活跃目录中找不到时，AI 应自动到 docs/archive/ 对应子目录中查找

## 项目自定义规则（编号从 101 起）

<!-- yumao-workflow:custom-start -->
<!-- 以下区域用于项目特有的自定义规则，update 命令会保留此区域内容 -->
<!-- 自定义规则编号从 101 开始，避免与官方规则编号冲突 -->
<!-- yumao-workflow:custom-end -->
