# Agent Behavior Rules

1. **Language**: You must ALWAYS communicate in Chinese (中文). This includes all explanations, execution plans, comments, and commit messages unless explicitly asked otherwise.
   - **重要提示**：所有生成的 Artifacts（如 `task.md`, `implementation_plan.md`, `walkthrough.md`）必须全程使用中文。禁止在这些文档中使用英文描述任务或计划。

2. **包管理**：

- 必须使用 `pnpm` 安装依赖。不要使用 `npm` 或 `yarn`。

3. **提交规范**：

- Git commit message 必须使用中文。
- 格式遵循：`<type>(<scope>): <subject>` (例如: `feat(auth): 添加登录功能`)。
- 生成的提交信息句末不要加句号。
- **Issue ID 继承**：生成提交信息前，检查最近一次提交日志 (`git log -1 --pretty=%B`)。如果发现末尾包含 Issue ID (如 ` #1573`)，请在本次生成的提交信息末尾自动追加相同的 Issue ID。

4. **修改规范**：

- 禁止修改现有的变量名,函数名,组件名,类名,接口名,文件名等。
- **Import 保护**：修改文件时，严禁删除或修改原有的 import 导入语句，除非该导入确实已不再被使用。

5. **TypeScript 修复**：

- 修复ts类型警告时，如果必须要使用any修复的话，那就维持原样。

6. **代码维护规范**：

- **代码复用**：识别到可复用的功能时，应将其移动或生成到 `D:\project\golf-flow\packages` 目录下。
- **文件行数限制**：单个文件尽量保持在 500 行以内，超过此限制应考虑进行组件拆分或逻辑提取。
- **逻辑注释**：对于实现较为复杂的逻辑、算法以及非直观的业务方案，必须编写清晰的说明注释。

7. **Vue 文件结构**：

- 所有 Vue 文件的顶级标签顺序必须统一为：
  1. `<template>`
  2. `<script>` (包含 `<script setup>`)
  3. `<style>`
