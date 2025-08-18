# pnpm-monorepo-demo

[English](./README.md)

一个使用 **pnpm workspaces** 管理 TypeScript 多包仓库的最小化示例。

## 项目简介

本仓库演示了 pnpm + TypeScript + Turbo 的组合，并集成了一些常用的开发体验工具。

| 工具 | 作用 |
| ---- | ----- |
| pnpm | 高效、节省空间的包管理器及工作区解析 |
| Turbo | 用于跨工作区的任务编排与缓存 |
| TypeScript | 提供类型安全的统一代码框架 |
| tsdown | 本示例中的构建流程封装器 |
| ESLint & Prettier | 代码静态分析及格式化 |
| Husky & lint-staged | Git 钩子，自动格式化 / Lint 暂存文件 |
| Commitlint | 强制 Conventional Commits 提升提交历史可读性 |

## 仓库结构

```
/               ── 根工作区
│
├── packages/   ── 子工作区（库、应用等）
│   └── core/   ── 本示例导出的基础包
│       └── src/
│       └── package.json
│
├── tsconfig.base.json  ── 所有包共享的 TS 配置
├── pnpm-workspace.yaml ── 声明所有工作区
└── turbo.json          ── 构建及开发任务流水线
```

## 快速开始

1. **安装依赖**（首次）：

   ```bash
   pnpm install
   ```

2. **启动开发模式**（保存自动编译）：

   ```bash
   pnpm dev
   ```

3. **构建全部包**：

   ```bash
   pnpm build
   ```

## 工作流提示

• 使用 `pnpm commit` 通过交互式提示创建符合 Conventional Commits 规范的提交。

• Husky + lint-staged 在提交时自动格式化并检查暂存文件。

• 每个子包可在其自身的 `package.json` 中添加自定义脚本。

## 环境要求

- Node.js ≥ 20.x
- pnpm ≥ 10.x（全局安装：`npm i -g pnpm`）

## 许可证

MIT © 2024