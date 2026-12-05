# Agent 学习手册

一套面向程序员的 Agent 开发完整学习体系：从 Agent 基础、Harness 工程，到 DeepSeek Harness 源码、LangChain 1.x 实战、项目集成与生产化。

**这是一个纯静态网站：没有构建步骤、没有后端、没有外部 CDN 依赖。下载后直接双击 `index.html` 即可阅读。**

**在线预览：** <http://101.200.186.38:8302/>

![首页](assets/images/readme-home.png)

## 内容概览

共 6 个模块、28 个内容页面（另加 1 个首页）：

| 模块 | 页面数 | 内容 |
|---|---:|---|
| 01 · Agent 基础 | 3 | Agent 定义、LLM 必备知识、架构与模式 |
| 02 · Harness 工程 | 6 | 总览、上下文工程、工具/权限/沙箱、记忆与会话、多 Agent、评测与可观测 |
| 03 · DeepSeek Harness | 4 | 项目概览、Cordis 插件化架构、源码阅读路线、运行与写插件 |
| 04 · 开发与集成 | 4 | 从零写 Mini Harness、框架选型、项目集成、生产化与安全 |
| 05 · 进阶 | 2 | 实战项目与 12 周路线、资源/论文/术语表 |
| 06 · LangChain 实战 | 9 | 1.x 全景、模型消息、Tools、create_agent、中间件、记忆、RAG + Milvus、LangSmith、选型 |

## 界面预览

| Mini Harness | DeepSeek Harness |
|---|---|
| ![Mini Harness](assets/images/readme-mini-harness.png) | ![DeepSeek Harness](assets/images/readme-deepseek-harness.png) |

| LangChain 实战 |
|---|
| ![LangChain](assets/images/readme-langchain.png) |

## 快速开始

### 方式一：直接打开（最简单）

1. 下载或克隆本仓库。
2. 双击根目录的 `index.html`。
3. 用现代浏览器（Chrome / Edge / Firefox / Safari）阅读。

所有页面、样式、脚本和图片都使用相对路径，`file://` 直接打开即可正常工作。

### 方式二：本地静态服务器（可选）

```bash
# 在项目根目录执行
python -m http.server 8000

# 浏览器访问
# http://localhost:8000
```

使用本地服务器时，学习进度（localStorage）会按 `localhost:8000` 这个来源保存；直接双击 HTML 时按文件来源保存，两者互不影响。

## 功能

- 侧边栏导航与页面搜索（按 `/` 聚焦搜索框）
- 自动生成本页目录，滚动高亮
- 学习进度与「标记本页为已完成」，保存在浏览器 localStorage
- 浅色 / 深色主题切换，跟随本地设置
- 代码块一键复制、上一篇 / 下一篇
- 纯 CSS / 内联 SVG 架构图，不依赖 Mermaid 或 CDN
- 响应式布局，桌面、平板、手机均可阅读

## 目录结构

```text
harness_learning/
├── index.html                 学习门户
├── 01-foundations/            3 页：Agent 基础
├── 02-harness/                6 页：Harness 工程
├── 03-deepseek-harness/       4 页：DSH 概览、架构、源码、动手
├── 04-building/               4 页：Mini Harness、选型、集成、生产化
├── 05-advanced/               2 页：项目路线、资源与术语
├── 06-langchain/              9 页：LangChain 1.x 实战
├── assets/
│   ├── css/site.css           全站样式
│   ├── js/app.js              导航、进度、目录、主题、搜索
│   └── images/                README 截图
├── .github/workflows/pages.yml  GitHub Actions 自动发布
├── .nojekyll                  让 GitHub Pages 跳过 Jekyll 处理
└── README.md
```

## 部署

### GitHub Pages（推荐，免费）

项目已内置 `.github/workflows/pages.yml`：推送到 `main` 后，GitHub Actions 会自动上传静态产物并部署到 Pages。无需构建，也无需自备 Secret。

**首次启用（只需一次）**

1. 打开仓库的 **Settings → Pages**。
2. 在 **Build and deployment → Source** 中选择 **GitHub Actions**。
   - 不要选择 **Deploy from a branch**；二选一，否则 Actions 部署会失败。
3. 保存后，在 **Actions → Deploy to GitHub Pages** 中点击 **Run workflow**，或再 `git push origin main` 一次。

**访问地址**

```text
https://ailabshq.github.io/harness_learning/
```

**之后更新**

```bash
git push origin main
```

工作流会自动触发并发布。也可以在 Actions 页面手动运行 `workflow_dispatch`。

说明：

- 工作流只使用官方 Actions：`checkout@v7`、`configure-pages@v6`、`upload-pages-artifact@v5`、`deploy-pages@v5`。
- 权限为最小集合：`contents: read`、`pages: write`、`id-token: write`。
- 仓库根目录已有 `index.html`，Pages 会自动把它作为首页。
- 所有资源与导航都使用相对路径，部署在 `/<仓库名>/` 子路径下也能正常工作。
- 纯静态托管；搜索、进度、主题切换全部是浏览器端功能，不依赖服务端。
- 如果组织策略禁止 GitHub Pages，需要组织管理员先在组织设置中允许。
- 如果使用自定义域名，在 Pages 设置里配置，或添加 `CNAME` 文件。

#### 备选：Deploy from a branch

如果不使用 Actions，也可以在 **Settings → Pages** 中选择：

- **Source**: Deploy from a branch
- **Branch**: `main`，目录 `/ (root)`

这种方式不需要工作流；仓库中的 `.nojekyll` 会让 Pages 跳过 Jekyll 处理。注意不要与上面的 GitHub Actions 方式同时启用。

### 自有服务器

如需同时发布到自有服务器，可以添加一个 `deploy` remote，指向服务器上的裸仓库；推送后由 `post-receive` 钩子自动检出到站点目录：

```bash
git remote add deploy <服务器地址>:/path/to/harness_learning.git
git push deploy main
```

## 更新方式

```bash
# 同步到 GitHub
git push origin main

# 可选：发布到自有服务器（需要先配置 deploy remote）
git push deploy main
```

## 技术栈

- HTML5 + CSS3 + 原生 JavaScript
- 内联 SVG 与 CSS 绘制架构图
- localStorage 保存学习进度与主题
- 无前端框架、无打包工具、无外部 CDN

## 内容说明

- **DeepSeek Harness** 章节基于 2026 年 8–12 月的公开资料整理，项目仍处于 Developer Preview，包名、配置与接口可能随版本变化；请以官方仓库与本地源码为准。
- **LangChain** 章节以 1.x 为主线（课程基于 1.2.12；公开资料显示 2026 年末已到 1.4 左右）。1.0 与 0.3 的 Agent API 差异较大，阅读旧教程时请先确认版本。
- 教程中的基准排名、用户量等数字来自公开报道，仅用于说明趋势，不作为严格事实引用。
- 示例代码以教学为目的，尤其是 Shell 执行与沙箱相关内容，请在隔离环境中运行，不要直接用于生产。

## 本地开发约定

- 页面统一引用 `assets/css/site.css` 与 `assets/js/app.js`；子目录页面使用 `../assets/...`。
- 每个页面通过 `<body data-root="../" data-page="模块/页面.html">` 告诉脚本当前路径。
- 新增页面后，需要同步更新 `assets/js/app.js` 里的 `NAV` 配置；首页目录、上一篇/下一篇会自动生成。
- `.env`、`.venv/`、`.idea/` 已在 `.gitignore` 中排除，不要上传。

---

如果这套教程对你有帮助，欢迎 Star、Fork 或按自己的业务场景改造。
