# Dogeared

[English](README.md) | 中文

Dogeared 是面向中文内容型个人站点的 Astro 7 博客主题，使用原生 CSS 与语义化 design tokens，覆盖文章、归档、标签、专题、搜索、多语言和多种个人数据页面。项目内置 Pagefind 全文搜索、PWA、Markdown 扩展与可选评论、统计、图床等能力。

在线演示：<https://dogeared.marxchou.com>

![Astro](https://img.shields.io/badge/Astro-7.x-BC52EE?logo=astro&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.svg)
![Node](https://img.shields.io/badge/Node-22%2B-339933?logo=node.js&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-12-F69220?logo=pnpm&logoColor=white)
![i18n](https://img.shields.io/badge/i18n-10%20locales-blue)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="screenshots/home-dark.png">
    <img alt="Dogeared home" src="screenshots/home-light.png" width="760">
  </picture>
</p>

| Article Page | Code Blocks |
| --- | --- |
| ![](screenshots/article-light.png) | ![](screenshots/code-light.png) |

| List Page | Search (Pagefind) |
| --- | --- |
| ![](screenshots/blog-light.png) | ![](screenshots/search-light.png) |

## 功能

### 内容与阅读体验

- **编辑式视觉**：暖色纸张感、衬线标题与克制的排版；亮色和暗色主题共用同一套语义化 tokens。
- **文章体系**：支持归档、标签、专题、系列文章、目录、阅读时长、相关文章与文章分享。
- **Markdown 扩展**：Callout、Tabs、图片网格、GitHub Card、Mermaid、PlantUML、KaTeX、MathJax、Chart.js、Markmap、Expressive Code 与加密内容。
- **搜索与订阅**：Pagefind 构建期全文搜索，提供 RSS、Atom、JSON Feed 与 Sitemap。
- **多语言**：10 套界面文案字典；文章支持 `zh` / `en` 双语、语言切换与 `hreflang` 配对。
- **PWA**：可安装、静态资源预缓存与离线回退页面。
- **阅读辅助**：暗色模式、阅读进度、快捷键、站内播放器与文章海报生成。

### 个人站点页面

- 首页、博客列表、归档、标签、专题、搜索与 404 / 500 页面。
- 个人资料与内容页：笔记、豆瓣、Bangumi、相册、友链、项目、技能、设备、游戏、时间线、音乐、电台、文化与服务页面。
- 可选的捐赠页、公告栏、全站水印、外链跳转页与友链申请入口。

### 可选能力

- 评论：Waline / Twikoo。
- 统计与热门文章：Umami。
- 图床缩略图、IndexNow / 百度推送。
- 构建期数据抓取：笔记、豆瓣、Bangumi、友链文章、热门文章与站点统计。

这些能力默认关闭，按需在配置中启用。

### 工程与主题能力

- 原生 CSS + 语义化 tokens，不使用 Tailwind，也不引入 Svelte。
- 组件按 atom / molecule / organism 分层，设计契约、组件规格与性能预算集中维护。
- 可发布的 npm 子包：`@marxchou/dogeared-tokens`、`@marxchou/dogeared-ui`、`@marxchou/dogeared-og-image`。
- 提供 `theme-template/`、`apps/demo/`、`create-site` 与 `theme-sync`，支持覆盖层建站和主题升级。

## 环境要求

- Node.js 22+
- pnpm 12（根 `package.json` 固定为 `pnpm@12.10.1`）
- 可选：`corepack enable`

## 快速开始

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

开发服务器默认运行在 <http://localhost:4321>。构建与预览：

```bash
pnpm build
pnpm preview
```

`pnpm build` 依次执行内容规范化、第三方 CSS 复制、可选数据抓取、Astro 构建与 HTML 压缩。未配置数据源环境变量时，对应抓取步骤会跳过，仓库内的占位数据仍可完成构建。需要跳过抓取的确定性构建时使用：

```bash
pnpm build:ci
```

站点默认数据位于 `src/config/`、`src/content/`、`src/data/`、`src/assets/` 与 `public/`。直接修改这些目录即可开发自己的站点；需要通过主题升级保留站点数据时，使用覆盖层流程。

## 配置

| 路径 | 用途 |
| --- | --- |
| `src/config/site.ts` | 站点标题、描述、域名、作者、图床与页面 meta 默认值 |
| `src/config/feature.ts` | 语言、分页、代码折叠、评论、搜索、统计、公告、水印、分享、捐赠与外链跳转 |
| `src/config/ui.ts` | 主导航、分类入口、社交链接、友链 / 笔记 / 捐赠页配置、页脚与侧栏 |
| `src/config/services.ts` | 服务页条目与联系方式 |
| `src/data/i18n/*.json` | 10 种语言的界面文案字典 |
| `src/content/article/*.md` | 文章内容 |
| `src/content/pages/*.md` | 独立页面内容 |
| `src/data/*.json` | 友链、相册、豆瓣、Bangumi、笔记、热门文章、统计等站点数据 |
| `src/data/entities/*.ts` | 项目、技能、设备、游戏、时间线等实体数据 |
| `src/data/adapters/*.ts` | 实体与页面使用的数据适配层 |
| `src/assets/` | 由 Astro 处理的图片、图标与二维码 |
| `public/` | 原样复制的静态资源与平台配置 |
| `src/content.config.ts` | 文章与页面内容 schema |

`src/config/site.ts` 与 i18n 文件中的 `site` 块都包含站点标题、副标题和描述，修改时需要同步。

文章 frontmatter 由 `src/content.config.ts` 定义，字段、默认值与规范化规则见 [`rules/content-contract.md`](rules/content-contract.md)。最小示例：

```markdown
---
title: My First Post
description: What this post is about.
summary: One-sentence summary, shown on post cards and in RSS.
pubDate: 2026-01-01
tags:
    - Essay
---

Body starts here.
```

中文文章使用 `<slug>.md`，默认路由 `/article/<slug>/`；英文文章使用 `<slug>-en.md`，设置 `lang: en`，路由 `/en/article/<slug>/`。英文文章的 `-en.md` 后缀会由 Astro content layer 去掉句点，生成 `<slug>en` 路由。

## 可选服务

外部能力默认关闭，配置入口位于 `src/config/feature.ts`、`src/config/site.ts` 与 `.env.example`。

| 能力 | 配置方式 |
| --- | --- |
| Waline / Twikoo 评论 | `feature.ts` 的 `comments.provider` 与对应服务配置 |
| Umami 统计 | `feature.ts` 的 `umami.*`；构建期数据由 `UMAMI_*` 环境变量提供 |
| 热门文章 | `feature.ts` 的 `popular.*`；数据由 `scripts/fetch-popular.mjs` 生成 |
| 图床缩略图 | `site.ts` 的 `imageService.transform.*` |
| 友链申请 | `ui.ts` 的 `friendsPage.friendLinkApplyUrl` |
| IndexNow / 百度推送 | 在部署环境配置 `INDEXNOW_KEY` / `BAIDU_TOKEN`；本地可运行 `pnpm seo:indexnow --all` |
| 捐赠、公告、水印、分享 | `feature.ts` 中的对应开关 |
| 外链跳转 | `feature.ts` 的 `redirect.*` 与 `site.ts` 的 `domains` |

以下环境变量用于构建期数据抓取，未配置时对应步骤会跳过：

| 环境变量 | 数据 |
| --- | --- |
| `BLINKO_API_URL` / `BLINKO_API_TOKEN` | 笔记 |
| `DOUBAN_USER_ID` | 豆瓣 |
| `BANGUMI_USER_ID` | Bangumi |
| `FOREVERBLOG_RSS_URL` | 友链文章 |
| `UMAMI_API_URL` / `UMAMI_WEBSITE_ID` / `UMAMI_USERNAME` / `UMAMI_PASSWORD` | 热门文章 |
| `UMAMI_SHARE_SLUG` | 页脚站点统计 |
| `ENCRYPTION_PASSWORD` | 加密文章 |
| `BUILD_CONCURRENCY` | 构建并发 |

## 覆盖层与升级

仓库用三类路径管理主题与站点边界：

| 类别 | 含义 | 升级行为 |
| --- | --- | --- |
| **T · theme** | 主题代码、样式、路由、工具、文档与子包 | `theme-sync --apply` 整体更新 |
| **O · overlay** | 站点标识、内容、数据、资源与平台配置 | 升级时保持不变 |
| **X · exclude** | 构建产物、缓存与归档文件 | 不参与主题升级 |

分类依据是根目录 `site.manifest.json`，以下工具共用同一份清单与分类器：

- `scripts/gates/verify-overlay.mjs`：检查所有已跟踪文件是否严格属于 T / O / X。
- `scripts/theme-sync.mjs`：预览或执行主题升级，只写入 T 路径。
- `scripts/create-site.mjs`：按 `theme → baseline → shim → overlay` 四层组装可构建站点。

`theme-template/` 提供覆盖层基线 `src/` 与 `public/`，`apps/demo/` 提供最小示例覆盖层。用示例覆盖层组装并构建站点：

```bash
node scripts/create-site.mjs --overlay apps/demo --out ../my-site --build
```

常用参数：

```bash
node scripts/create-site.mjs --check-overlay apps/demo
node scripts/create-site.mjs --overlay apps/demo --out ../my-site --build --install
node scripts/create-site.mjs --overlay apps/demo --out ../my-site --force
```

`--install` 会实际执行 `pnpm install --frozen-lockfile`；省略该参数且当前仓库存在 `node_modules` 时，组装器会复用现有依赖目录。`SITE_URL` 环境变量可在构建时覆盖 `site.url`，用于验证部署域名。

主题升级预览：

```bash
node scripts/theme-sync.mjs --from <current-tag> --to <new-tag> --dry-run
node scripts/theme-sync.mjs --from <current-tag> --to <new-tag> --dry-run --overlay apps/demo
```

执行升级：

```bash
node scripts/theme-sync.mjs --from <current-tag> --to <new-tag> --apply
```

`overlay_changed` 与 `unclassified_changed` 必须为 `0`。`--apply` 只覆盖 T 路径，存在未提交改动时会中止。完整规则见 [`docs/overlay-contract.md`](docs/overlay-contract.md) 与 [`docs/upgrade.md`](docs/upgrade.md)。

## 常用命令

| 命令 | 用途 |
| --- | --- |
| `pnpm dev` | 启动开发服务器 |
| `pnpm build` | 完整构建，包含可选数据抓取 |
| `pnpm build:ci` | 跳过数据抓取的确定性构建 |
| `pnpm preview` | 预览 `dist/` |
| `pnpm new-post` | 交互式创建新文章 |
| `pnpm type-check` | TypeScript 检查 |
| `pnpm lint` | Prettier 只读检查 |
| `pnpm format` | Prettier 写入格式化 |
| `pnpm test:unit` | Vitest 单元测试 |
| `pnpm test:e2e` | Playwright e2e 测试，先运行 `pnpm build` |
| `pnpm gates:all` | 顺序执行 12 项常驻门禁 |
| `pnpm gates:overlay` | 单独验证 T / O / X 覆盖层契约 |
| `pnpm test:visual:pages` | 页面级视觉回归 |
| `pnpm test:visual:states` | 状态级视觉回归 |

`verify-overlay` 使用 `git ls-files` 获取文件列表。新增文件后先执行 `git add`，再运行 `pnpm gates:all`。`pnpm format` 会改写文件，格式检查使用 `pnpm lint`。

视觉基线按平台生成。公开源码默认不包含 `e2e/__screenshots__/` 下的基线截图；首次运行视觉门禁前，按 [`rules/visual-regression.md`](rules/visual-regression.md) 在当前平台生成基线。

## 目录概览

```text
.
├── apps/demo/ # 最小示例覆盖层
├── docs/ # 设计系统、覆盖层、升级、发布与部署文档
├── e2e/ # Playwright 测试
├── packages/ # tokens / ui / og-image 三个 npm 子包
├── public/ # 默认站点静态资源
├── rules/ # 开发与门禁硬规则
├── screenshots/ # README 截图
├── scripts/ # 构建、门禁、组装、升级与发布脚本
├── src/ # 主题源码与默认站点数据
├── theme-template/ # 覆盖层基线（src/ 与 public/）
├── astro.config.mjs
├── package.json
├── pnpm-workspace.yaml
└── site.manifest.json # T / O / X 分类清单
```

更细的模块说明见 `src/` 下各目录与 `docs/`。

## 文档

### 设计与组件

- [`docs/DESIGN.md`](docs/DESIGN.md)：设计契约、token 系统、组件规格、禁止项与性能预算。
- [`rules/component-api.md`](rules/component-api.md)：组件 props、API 表面与规格映射。
- [`rules/css-important.md`](rules/css-important.md)：`!important` 的合法场景与准入规则。
- [`docs/package-boundary.md`](docs/package-boundary.md)：三个子包的边界与依赖方向。
- [`docs/npm-consumer.md`](docs/npm-consumer.md)：仅消费 npm 子包的集成方式。

### 内容与质量

- [`rules/content-contract.md`](rules/content-contract.md)：frontmatter 契约、规范化与内容门禁。
- [`rules/project-rules.md`](rules/project-rules.md)：技术栈约束、分层结构、提交规范与命令。
- [`rules/ci-gates.md`](rules/ci-gates.md)：各门禁的判定标准、失败含义与修复方式。
- [`rules/a11y.md`](rules/a11y.md)：无障碍检查要求。
- [`rules/visual-regression.md`](rules/visual-regression.md)：视觉基线平台、阈值与更新流程。
- [`rules/pitfalls.md`](rules/pitfalls.md)：已知构建、缓存与平台问题。
- [`docs/06-performance-budget.md`](docs/06-performance-budget.md)：性能预算与棘轮约定。

### 部署与发布

- [`docs/overlay-contract.md`](docs/overlay-contract.md)：T / O / X 分类规则与升级语义。
- [`docs/upgrade.md`](docs/upgrade.md)：主题升级、回滚与验证流程。
- [`docs/deploy-matrix.md`](docs/deploy-matrix.md)：GitHub Pages / Cloudflare Pages / Vercel 的产物适配。
- [`docs/release.md`](docs/release.md)：三个 npm 子包的锁步发布流程。

## 部署

仓库默认提供 GitHub Pages workflow `.github/workflows/deploy.yml`。推送到 `main` 后自动构建并发布 `dist/`；首次使用需在仓库 Settings → Pages 将 Source 设为 GitHub Actions。

其他静态托管使用以下构建参数：

```text
Build command: pnpm build
Output directory: dist
```

部署前将 `src/config/site.ts` 的 `url` 与 `domains` 改为真实域名。Cloudflare Pages 与 Vercel 的适配层细节见 [`docs/deploy-matrix.md`](docs/deploy-matrix.md)。

## 贡献

修改前先阅读 [`CONTRIBUTING.md`](CONTRIBUTING.md) 与 [`rules/project-rules.md`](rules/project-rules.md)。修改组件或样式时同时核对 [`docs/DESIGN.md`](docs/DESIGN.md) 与 [`rules/component-api.md`](rules/component-api.md)；修改内容模型时核对 [`rules/content-contract.md`](rules/content-contract.md)。

提交前运行：

```bash
pnpm lint && pnpm type-check && pnpm test:unit && pnpm gates:all
```

源码改动后继续运行 `pnpm build:ci` 与 `node scripts/verify-build.mjs`。涉及页面或交互时再运行 `pnpm build` 与对应 Playwright 测试。GitHub Actions 中的公开 CI 会执行相同检查，并额外构建 `apps/demo` 演示站点。

新增文件后先执行 `git add`。

项目技术栈约束：

- CSS 使用原生 CSS 与 design tokens；依赖和构建链中不包含 Tailwind。
- 交互组件使用原生 JS/TS；技术栈不包含 Svelte。
- 颜色只使用语义化 tokens；尺寸使用 `--space-*`、`--text-*`、`--radius-*`、`--shadow-*`。
- atom 与 molecule 组件保持 0 JS。
- 用户可见文案放入 `src/data/i18n/*.json`。

## License

MIT License。许可证与第三方声明见 [`LICENSE`](LICENSE) 与 [`NOTICE`](NOTICE)。
