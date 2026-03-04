# GolfFlow

🏌️ **GolfFlow 高尔夫赛事管理平台** - 一个完整的高尔夫球场运营与赛事管理解决方案

## 📖 项目简介

GolfFlow 是一个基于现代化技术栈的 Monorepo 项目，提供高尔夫球场的预约、计分、赛事管理等核心功能。平台覆盖 C 端（球员/球童）和 B 端（商户/平台运营）的完整业务场景。

## 🏗️ 项目结构

```
golf-flow/
├── apps/                          # 应用程序
│   ├── api/                       # NestJS 后端 API 服务
│   ├── admin-web/                 # 平台管理后台 (Vue 3)
│   ├── merchant-web/              # 商户运营后台 (Vue 3)
│   └── mobile-app/                # 移动端 App (Expo/React Native)
├── packages/                      # 共享包
│   ├── shared-types/              # 共享 TypeScript 类型定义
│   └── utils/                     # 共享工具函数
├── doc/                           # 项目文档
└── ui-draft/                      # UI 原型设计
```

## 🛠️ 技术栈

| 模块         | 技术                                     |
| ------------ | ---------------------------------------- |
| **后端 API** | NestJS, TypeORM, MySQL, Redis, Socket.IO |
| **管理后台** | Vue 3, Vite, Ant Design Vue, Pinia       |
| **商户后台** | Vue 3, Vite, Ant Design Vue, Pinia       |
| **移动端**   | Expo, React Native, Zustand              |
| **包管理**   | pnpm (Monorepo Workspace)                |

## 🚀 快速开始

### 环境要求

- **Node.js**: >= 20.19.0
- **pnpm**: >= 10.27.0
- **MySQL**: >= 8.0
- **Redis**: >= 6.0

### 安装依赖

```bash
pnpm install
```

### 环境配置

```bash
# 复制环境变量模板
cp .env.example .env.local

# 编辑 .env.local 配置数据库和 Redis 连接信息
```

### 启动开发服务

```bash
# 启动后端 API 服务
pnpm dev:api

# 启动平台管理后台
pnpm dev:admin

# 启动商户运营后台
pnpm dev:merchant

# 启动移动端 (Web 模式)
pnpm dev:app
```

### 构建生产版本

```bash
# 构建所有应用
pnpm build:all

# 单独构建
pnpm build:api
pnpm build:admin
pnpm build:merchant
pnpm build:android
```

## 📋 可用脚本

| 命令                | 描述                     |
| ------------------- | ------------------------ |
| `pnpm dev:api`      | 启动后端 API 开发服务    |
| `pnpm dev:admin`    | 启动平台管理后台开发服务 |
| `pnpm dev:merchant` | 启动商户运营后台开发服务 |
| `pnpm dev:app`      | 启动移动端 Web 模式      |
| `pnpm build:all`    | 构建所有应用             |
| `pnpm typecheck`    | 运行类型检查             |
| `pnpm lint`         | 运行代码检查             |

## 🐳 Docker 开发环境

项目提供 Docker Compose 配置用于快速启动 MySQL 和 Redis：

```bash
docker-compose up -d
```

## 📁 共享包说明

### @golfflow/shared-types

共享的 TypeScript 类型定义，包含：

- 用户、球场、预约等实体类型
- API 请求/响应类型
- 通用枚举和常量

### @golfflow/utils

共享的工具函数，包含：

- 成绩计算函数
- 日期时间处理
- 通用验证函数

## 🔧 开发规范

- **包管理**: 使用 pnpm
- **代码风格**: Prettier + ESLint
- **Git 提交**: 遵循 Conventional Commits 规范，提交信息使用中文
- **类型检查**: 严格模式 TypeScript

## 📄 许可证

私有项目，保留所有权利。
