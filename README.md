<div align="center">

<img src="./public/logo.png" alt="咸菜AI Logo" width="120" />

# 咸菜AI · XianCai AI

**你的专属 AI 助手 / Your Personal AI Assistant**

基于 [LobeHub](https://github.com/lobehub/lobehub) v2.3.6 定制的个人 AI 工作台，采用米白色主题与专属 Logo。
A personalized AI workspace customized from [LobeHub](https://github.com/lobehub/lobehub) v2.3.6, featuring a cream-white theme and a custom logo.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-22.x-green.svg)](https://nodejs.org/)
[![pnpm](https://img.shields.io/badge/pnpm-12.x-orange.svg)](https://pnpm.io/)

</div>

---

## 📖 目录 / Table of Contents

- [项目介绍 / Introduction](#-项目介绍--introduction)
- [功能列表 / Features](#-功能列表--features)
- [安装步骤 / Installation](#-安装步骤--installation)
- [使用说明 / Usage](#-使用说明--usage)
- [定制说明 / Customization](#-定制说明--customization)
- [常见问题 / FAQ](#-常见问题--faq)
- [致谢 / Credits](#-致谢--credits)

---

## 👋 项目介绍 / Introduction

**中文**

咸菜AI 是一个基于 LobeHub 深度定制的个人 AI 工作台。它保留了 LobeHub 完整的多智能体协作能力，同时在视觉和品牌上做了专属改造：米白色主题、定制标语「你的专属咸菜AI助手」，以及专属 Logo。项目以本地开发为主，开箱即可与 PostgreSQL、Redis 和 MinIO 等基础设施协同工作。

**English**

XianCai AI is a personalized AI workspace customized from LobeHub. It preserves LobeHub's full multi-agent collaboration capabilities while adding a distinct visual identity: a cream-white theme, the custom slogan "Your Exclusive XianCai AI Assistant", and a dedicated logo. The project is designed for local development and works out of the box with PostgreSQL, Redis, and MinIO infrastructure.

---

## ✨ 功能列表 / Features

| 功能 Feature | 说明 Description |
|---|---|
| 💬 多智能体对话 / Multi-agent chat | 与多个 AI 助理对话、创建话题、管理会话 / Chat with multiple AI agents, create topics, manage conversations |
| 🤖 助理管理 / Agent management | 创建、配置和管理专属 AI 助理 / Create, configure, and manage your own AI agents |
| 🎯 任务与目标 / Tasks & goals | 规划任务、跟踪目标进度 / Plan tasks and track goal progress |
| 📚 资料库 / Knowledge base | 上传和管理文档，构建私有知识库 / Upload and manage documents, build a private knowledge base |
| 🛠️ 工具与技能 / Tools & skills | 通过 MCP 和内置工具扩展助理能力 / Extend agent capabilities via MCP and built-in tools |
| 🏪 应用市场 / Marketplace | 发现、安装和分享助理与插件 / Discover, install, and share agents and plugins |
| 🔐 用户认证 / Authentication | 基于 Better Auth 的登录与会话管理 / Login and session management powered by Better Auth |
| 🎨 专属主题 / Custom theme | 米白色主题与定制品牌视觉 / Cream-white theme with custom branding |

---

## 🚀 安装步骤 / Installation

### 1. 环境要求 / Prerequisites

| 依赖 Dependency | 版本 Version |
|---|---|
| Node.js | 22.x（LTS Krypton，见 `.nvmrc`） / 22.x (LTS Krypton, see `.nvmrc`) |
| pnpm | 12.x（见 `package.json` 的 `packageManager`） / 12.x (see `packageManager` in `package.json`) |
| PostgreSQL | 15+（或使用本地 PGlite） / 15+ (or use local PGlite) |
| Redis | 7+ |
| MinIO | 最新版 / Latest |

### 2. 克隆项目 / Clone the repository

```bash
git clone https://github.com/Luoyu1206/lobehub.git
cd lobehub
```

### 3. 安装依赖 / Install dependencies

```bash
pnpm install
```

> 如果本机已有 pnpm 存储，可使用 `--prefer-offline` 加速安装。
> If you already have a local pnpm store, use `--prefer-offline` to speed up installation.

### 4. 配置环境变量 / Configure environment variables

```bash
cp .env.example .env
```

编辑 `.env`，至少配置以下核心项 / Edit `.env` and configure at least the following core entries:

| 变量 Variable | 说明 Description |
|---|---|
| `APP_URL` | 应用地址，本地为 `http://localhost:3010` / App URL, `http://localhost:3010` locally |
| `AUTH_SECRET` | 认证密钥，可用 `openssl rand -base64 32` 生成 / Auth secret, generate with `openssl rand -base64 32` |
| `DATABASE_URL` | PostgreSQL 连接串 / PostgreSQL connection string |
| `REDIS_URL` | Redis 连接串 / Redis connection string |
| `S3_*` | MinIO 对象存储配置 / MinIO object storage settings |
| `DEEPSEEK_API_KEY` | 模型服务商 API Key / Model provider API key |

> ⚠️ 请勿将 `.env` 提交到 Git 仓库。
> ⚠️ Never commit `.env` to Git.

### 5. 启动基础设施 / Start infrastructure services

确保 PostgreSQL（5432）、Redis（6379）和 MinIO（9000）已启动。
Make sure PostgreSQL (5432), Redis (6379), and MinIO (9000) are running.

Windows 用户可双击项目父目录中的 `start-lobehub.cmd`（与 `lobehub` 文件夹同级），它会自动检查并拉起这些服务，再启动应用。
Windows users can double-click `start-lobehub.cmd` in the parent directory of the project (next to the `lobehub` folder) — it automatically checks and starts these services before launching the app.

### 6. 启动应用 / Start the application

```bash
pnpm dev
```

首次编译通常需要 1–3 分钟 / First compilation usually takes 1–3 minutes.

---

## 🧭 使用说明 / Usage

### 访问应用 / Access the application

- 主应用 / Main app: **http://localhost:3010**
- Vite SPA 开发服务 / Vite SPA dev server: **http://localhost:9876**

打开主应用后会跳转到登录页。本地开发可使用已有账号登录，或通过认证流程创建账号。
The main app redirects to the sign-in page. For local development, sign in with an existing account or create one through the auth flow.

### 常用命令 / Common commands

| 命令 Command | 说明 Description |
|---|---|
| `pnpm dev` | 启动开发服务器 / Start the development server |
| `pnpm build` | 构建生产版本 / Build for production |
| `pnpm start` | 启动生产服务器 / Start the production server |
| `pnpm lint` | 代码检查 / Run lint checks |
| `pnpm test` | 运行测试 / Run tests |

### 界面导览 / UI overview

登录后，左侧边栏包含以下入口 / After signing in, the left sidebar includes:

- **首页 / Home** — 输入需求、快速开始对话 / Enter prompts and start chatting
- **任务与目标 / Tasks & Goals** — 管理任务与目标 / Manage tasks and goals
- **资料库 / Knowledge Base** — 管理文档与知识 / Manage documents and knowledge
- **生成 / Generate** — 内容生成工具 / Content generation tools
- **市场 / Marketplace** — 浏览和添加助理 / Browse and add agents
- **助理 / Agents** — 管理你的 AI 助理 / Manage your AI agents

---

## 🎨 定制说明 / Customization

本项目在 LobeHub 上游代码基础上做了以下定制，便于后续调整：
The following customizations are made on top of upstream LobeHub for easy future adjustments:

| 定制项 Item | 位置 Location |
|---|---|
| 应用名称与 Logo / App name & logo | `packages/business/const/src/branding.ts` — `BRANDING_NAME`、`BRANDING_LOGO_URL` |
| 顶部标语 / Top slogan | `src/features/Home/HomeHeader.tsx` — `HOME_SLOGAN` |
| 米白主题 / Cream theme | `src/styles/global.css` 与各 HTML 模板 / `src/styles/global.css` and HTML templates |
| Logo 图片 / Logo image | `public/logo.png` |

> 品牌后处理器会自动把语言包中的 `LobeHub` / `LobeChat` / `Lobe AI` 替换为新名称，无需逐条修改文案。
> The brand post-processor automatically replaces `LobeHub` / `LobeChat` / `Lobe AI` in locale strings — no need to edit translations one by one.

---

## ❓ 常见问题 / FAQ

**Q: 页面能打开但发送消息报错？**
页面依赖 PostgreSQL、Redis 和 MinIO。请确认这些服务已启动，且 `.env` 中的连接配置正确。
The app depends on PostgreSQL, Redis, and MinIO. Make sure they are running and the connection settings in `.env` are correct.

**Q: 控制台出现 `/virtual:stylex.css` 404？**
这是 Windows 下 Vite 样式链接的已知问题，样式已由 shim 从 Vite 端口注入，不影响页面显示。
This is a known Windows issue with Vite style links. Styles are injected from the Vite port by a shim, so the UI renders correctly.

**Q: 修改了代码但页面没变化？**
按 `Ctrl+F5` 强制刷新浏览器缓存。
Hard-refresh your browser with `Ctrl+F5`.

---

## 🙏 致谢 / Credits

本项目基于 [LobeHub](https://github.com/lobehub/lobehub) 开源项目定制，感谢上游团队贡献。
This project is customized from the open-source [LobeHub](https://github.com/lobehub/lobehub) project. Thanks to the upstream team for their contributions.

上游原始 README 已保留为 `README.upstream.md` 和 `README.zh-CN.upstream.md`。
The original upstream READMEs are preserved as `README.upstream.md` and `README.zh-CN.upstream.md`.

---

## 📄 许可 / License

[MIT](./LICENSE)
