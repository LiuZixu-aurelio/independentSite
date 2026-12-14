# AGENTS.md — AI 协作总规则

> 本文件是**任何 AI 助手进入本项目的唯一入口**。开始任何工作前，请先完整读完本文件，再按「文档地图」按需深入。
> 本文件应保持**稳定、精简（≤ 150 行）**。会频繁变化的内容一律下沉到 `agent-docs/`，这里只做入口与索引（根目录 `docs/` 保留给 GitHub Pages 静态发布产物）。

---

## 1. 项目快照

- **名称**：中亚日化 B2B 独立站（仓库代号 `independentSite`）
- **一句话**：把公司包装为**源头日化工厂（OEM/ODM 代工 + 批量定制 + 现货批发）**，面向俄罗斯与中亚（哈萨克斯坦等）的批发商 / 分销商 / 连锁采购 / 本地品牌方，做一个**俄/英/哈三语、B2B 询盘导向**的跨境独立站，以「多品牌代工履历 + 批量定制」建立信任并转化为询盘与订单。
- **状态**：初始化 / 规划阶段（详细进度见 `agent-docs/CURRENT_STATE.md`）

---

## 2. 快速命令

> 以下是既定技术栈的目标命令；脚手架落地前可能尚不可用。

```bash
pnpm install    # 安装依赖
pnpm dev        # 本地开发
pnpm build      # 生产构建
pnpm test       # 单元/组件测试（Vitest）
pnpm typecheck  # 类型检查
pnpm lint       # Lint
```

---

## 3. 不可违背的硬规则

1. **先读后写**：动手前先读「文档地图」中与任务相关的文档，禁止在未理解上下文时大改。
2. **最小改动**：只做被明确要求的改动，不做顺手重构、顺手加功能、顺手改风格。
3. **决策留痕**：涉及架构、依赖、数据模型、公共接口的变更，先在 `agent-docs/DECISIONS.md` 追加一条 ADR。
4. **提交前自检**：`test` / `typecheck` / `lint` 必须全部通过，不允许提交失败状态。
5. **不臆测需求**：需求不明确时先提问，不做「我觉得应该是这样」的实现。
6. **不删历史**：`agent-docs/DECISIONS.md` 只追加、不修改历史条目；`CURRENT_STATE.md` 只反映最新状态。
7. **语言约定**：文档与注释用中文；代码标识符用英文；**面向用户的站内文案以俄语 `ru` 为权威版本**。

---

## 4. 文档地图（按需读取，勿盲目全读）

| 文档 | 什么时候读 | 什么时候更新 |
|---|---|---|
| `agent-docs/PROJECT_MEMORY.md` | 每次开始新任务（先读它建立全局认知） | 目标 / 核心约束 / 非目标变化时 |
| `agent-docs/PRODUCT.md` | 涉及需求、功能边界、用户流程、选品与转化 | 产品需求变化时 |
| `agent-docs/DESIGN.md` | 涉及 UI / UX / 样式 / 组件（默认美学：Apple 质感简约 + 克制玻璃） | 设计规范、品牌、组件约定变化时 |
| `agent-docs/ARCHITECTURE.md` | 涉及目录结构、模块、依赖、数据模型、接口 | 技术架构变化时 |
| `agent-docs/DECISIONS.md` | 想推翻或修改已有设计时先读 | 每次重要技术决策（只追加） |
| `agent-docs/CURRENT_STATE.md` | **每次任务开始与结束都要读写** | 每完成一个任务后 |

---

## 5. 标准工作流

1. **恢复上下文**：读 `agent-docs/CURRENT_STATE.md`（现在到哪）→ 读 `agent-docs/PROJECT_MEMORY.md`（全局约束）。
2. **定位相关文档**：按任务类型读 `PRODUCT` / `DESIGN` / `ARCHITECTURE`。
3. **实现**：遵循下方「代码约定」，最小化改动。
4. **收尾**：
   - 更新 `agent-docs/CURRENT_STATE.md`（已完成 / 进行中 / 下一步 / 新坑）。
   - 若做了重要技术选择 → 追加 `agent-docs/DECISIONS.md`。
   - 跑通 `test` / `typecheck` / `lint`。

---

## 6. 代码约定（摘要，详见 ARCHITECTURE / DESIGN）

- **命名**：文件 `kebab-case`、组件 `PascalCase`、变量/函数 `camelCase`。
- **目录**：按功能（feature）而非类型组织，详见 `agent-docs/ARCHITECTURE.md`。
- **错误处理**：统一错误类型 + 边界集中捕获。
- **注释**：只解释「为什么」与非显而易见的约束，禁止复述代码在做什么。
- **依赖**：新增依赖前先说明理由，并记录到 `agent-docs/DECISIONS.md`。
- **多语言**：所有站内文案走 `next-intl`，禁止硬编码；俄语为权威文案。

---

## 7. 边界（不要碰）

- 不提交 `.env`、密钥、凭据。
- **认证/工厂资质必须真实可核验**：禁止虚构 EAC / TR CU / ISO / SGS / 产能 / 客户 logo 等资质与数据。
- 用户询盘数据的采集与存储须遵守数据合规边界（俄 152-ФЗ / GDPR）。
- 不改 CI / 部署配置，除非明确要求。

---

## 8. 完成定义（Definition of Done）

一个任务被视为「完成」，需同时满足：

- [ ] 功能符合需求，边界情况已处理
- [ ] `test` / `typecheck` / `lint` 通过
- [ ] 相关文档已更新（至少 `CURRENT_STATE.md`）
- [ ] 无临时调试代码、无遗留 TODO 注释（或已登记到 `CURRENT_STATE.md`）

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
