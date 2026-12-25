# Dogeared

English | [中文](README_zh.md)

Dogeared is an Astro 7 blog theme for Chinese content-driven personal sites. It uses native CSS and semantic design tokens, and covers articles, archives, tags, topics, search, multilingual support, and personal data pages. Built-in capabilities include Pagefind full-text search, PWA support, Markdown extensions, and optional comments, analytics, and image hosting.

Live demo: <https://dogeared.marxchou.com>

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

## Features

### Content and Reading Experience

- **Editorial visual design**: warm paper texture, serif headings, and restrained typography; light and dark themes share the same semantic tokens.
- **Article system**: archives, tags, topics, series, table of contents, reading time, related posts, and article sharing.
- **Markdown extensions**: Callout, Tabs, image grids, GitHub Card, Mermaid, PlantUML, KaTeX, MathJax, Chart.js, Markmap, Expressive Code, and encrypted content.
- **Search and feeds**: build-time full-text search with Pagefind, plus RSS, Atom, JSON Feed, and Sitemap.
- **Multilingual support**: 10 interface dictionaries; articles support `zh` / `en`, language switching, and `hreflang` pairing.
- **PWA**: installable, static asset precaching, and an offline fallback page.
- **Reading aids**: dark mode, reading progress, keyboard shortcuts, an in-site player, and article poster generation.

### Personal Site Pages

- Home, blog list, archive, tag, topic, search, and 404 / 500 pages.
- Profile and content pages: notes, Douban, Bangumi, gallery, friends, projects, skills, devices, games, timeline, music, radio, culture, and services.
- Optional donation page, announcement bar, site-wide watermark, external link redirect page, and friend link application entry.

### Optional Capabilities

- Comments: Waline / Twikoo.
- Analytics and popular posts: Umami.
- Image hosting thumbnails, IndexNow, and Baidu indexing.
- Build-time data fetching: notes, Douban, Bangumi, friend articles, popular posts, and site statistics.

These capabilities are disabled by default and can be enabled in configuration as needed.

### Engineering and Theme Capabilities

- Native CSS with semantic tokens; no Tailwind and no Svelte.
- Components are layered as atom / molecule / organism, with the design contract, component specifications, and performance budget maintained in one place.
- Publishable npm subpackages: `@marxchou/dogeared-tokens`, `@marxchou/dogeared-ui`, and `@marxchou/dogeared-og-image`.
- `theme-template/`, `apps/demo/`, `create-site`, and `theme-sync` support overlay-based site creation and theme upgrades.

## Requirements

- Node.js 22+
- pnpm 12 (pinned to `pnpm@12.10.1` in the root `package.json`)
- Optional: `corepack enable`

## Quick Start

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

The development server runs at <http://localhost:4321> by default. To build and preview:

```bash
pnpm build
pnpm preview
```

`pnpm build` runs content normalization, third-party CSS copying, optional data fetching, the Astro build, and HTML compression in sequence. When data source environment variables are not configured, the corresponding fetch steps are skipped, and the placeholder data in the repository still allows the build to complete. For a deterministic build without fetching, use:

```bash
pnpm build:ci
```

Default site data lives in `src/config/`, `src/content/`, `src/data/`, `src/assets/`, and `public/`. Edit these directories directly to develop your own site; use the overlay workflow when site data must be preserved across theme upgrades.

## Configuration

| Path | Purpose |
| --- | --- |
| `src/config/site.ts` | Site title, description, domain, author, image hosting, and page meta defaults |
| `src/config/feature.ts` | Language, pagination, code folding, comments, search, analytics, announcements, watermark, sharing, donation, and external link redirects |
| `src/config/ui.ts` | Main navigation, category entries, social links, friends / notes / donation page configuration, footer, and sidebar |
| `src/config/services.ts` | Service page entries and contact details |
| `src/data/i18n/*.json` | Interface dictionaries for 10 languages |
| `src/content/article/*.md` | Article content |
| `src/content/pages/*.md` | Standalone page content |
| `src/data/*.json` | Site data for friends, gallery, Douban, Bangumi, notes, popular posts, statistics, and more |
| `src/data/entities/*.ts` | Entity data for projects, skills, devices, games, timeline, and more |
| `src/data/adapters/*.ts` | Data adapters used by entities and pages |
| `src/assets/` | Images, icons, and QR codes processed by Astro |
| `public/` | Static assets and platform configuration copied as-is |
| `src/content.config.ts` | Content schema for articles and pages |

Both `src/config/site.ts` and the `site` block in the i18n files contain the site title, subtitle, and description. Keep them in sync when editing.

Article frontmatter is defined by `src/content.config.ts`. See [`rules/content-contract.md`](rules/content-contract.md) for fields, defaults, and normalization rules. Minimal example:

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

Chinese articles use `<slug>.md` and default to the `/article/<slug>/` route. English articles use `<slug>-en.md` with `lang: en` and the `/en/article/<slug>/` route. The Astro content layer strips the dot from the `-en.md` suffix, producing a `<slug>en` route.

## Optional Services

External capabilities are disabled by default. Configuration entry points are `src/config/feature.ts`, `src/config/site.ts`, and `.env.example`.

| Capability | Configuration |
| --- | --- |
| Waline / Twikoo comments | `comments.provider` in `feature.ts` and the corresponding service configuration |
| Umami analytics | `umami.*` in `feature.ts`; build-time data comes from `UMAMI_*` environment variables |
| Popular posts | `popular.*` in `feature.ts`; data is generated by `scripts/fetch-popular.mjs` |
| Image hosting thumbnails | `imageService.transform.*` in `site.ts` |
| Friend link applications | `friendsPage.friendLinkApplyUrl` in `ui.ts` |
| IndexNow / Baidu indexing | Set `INDEXNOW_KEY` / `BAIDU_TOKEN` in the deployment environment; locally, run `pnpm seo:indexnow --all` |
| Donation, announcements, watermark, sharing | Corresponding switches in `feature.ts` |
| External link redirects | `redirect.*` in `feature.ts` and `domains` in `site.ts` |

The following environment variables control build-time data fetching. Corresponding steps are skipped when they are not configured:

| Environment Variable | Data |
| --- | --- |
| `BLINKO_API_URL` / `BLINKO_API_TOKEN` | Notes |
| `DOUBAN_USER_ID` | Douban |
| `BANGUMI_USER_ID` | Bangumi |
| `FOREVERBLOG_RSS_URL` | Friend articles |
| `UMAMI_API_URL` / `UMAMI_WEBSITE_ID` / `UMAMI_USERNAME` / `UMAMI_PASSWORD` | Popular posts |
| `UMAMI_SHARE_SLUG` | Footer site statistics |
| `ENCRYPTION_PASSWORD` | Encrypted articles |
| `BUILD_CONCURRENCY` | Build concurrency |

## Overlay and Upgrades

The repository manages theme and site boundaries with three path categories:

| Category | Meaning | Upgrade Behavior |
| --- | --- | --- |
| **T · theme** | Theme code, styles, routes, utilities, documentation, and subpackages | Fully updated by `theme-sync --apply` |
| **O · overlay** | Site identity, content, data, assets, and platform configuration | Preserved during upgrades |
| **X · exclude** | Build artifacts, caches, and archived files | Excluded from theme upgrades |

Classification is based on the root `site.manifest.json`. The following tools share the same manifest and classifier:

- `scripts/gates/verify-overlay.mjs`: checks that every tracked file strictly belongs to T / O / X.
- `scripts/theme-sync.mjs`: previews or applies theme upgrades, writing only to T paths.
- `scripts/create-site.mjs`: assembles a buildable site from the four layers `theme → baseline → shim → overlay`.

`theme-template/` provides the overlay baseline `src/` and `public/`, while `apps/demo/` provides a minimal example overlay. Assemble and build a site from the example overlay:

```bash
node scripts/create-site.mjs --overlay apps/demo --out ../my-site --build
```

Common options:

```bash
node scripts/create-site.mjs --check-overlay apps/demo
node scripts/create-site.mjs --overlay apps/demo --out ../my-site --build --install
node scripts/create-site.mjs --overlay apps/demo --out ../my-site --force
```

`--install` runs `pnpm install --frozen-lockfile`; if omitted and the current repository has `node_modules`, the assembler reuses the existing dependency directory. The `SITE_URL` environment variable can override `site.url` during the build to verify a deployment domain.

Preview a theme upgrade:

```bash
node scripts/theme-sync.mjs --from <current-tag> --to <new-tag> --dry-run
node scripts/theme-sync.mjs --from <current-tag> --to <new-tag> --dry-run --overlay apps/demo
```

Apply an upgrade:

```bash
node scripts/theme-sync.mjs --from <current-tag> --to <new-tag> --apply
```

`overlay_changed` and `unclassified_changed` must both be `0`. `--apply` only overwrites T paths and aborts when uncommitted changes are present. See [`docs/overlay-contract.md`](docs/overlay-contract.md) and [`docs/upgrade.md`](docs/upgrade.md) for the full rules.

## Common Commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Full build, including optional data fetching |
| `pnpm build:ci` | Deterministic build without data fetching |
| `pnpm preview` | Preview `dist/` |
| `pnpm new-post` | Create a new article interactively |
| `pnpm type-check` | TypeScript check |
| `pnpm lint` | Read-only Prettier check |
| `pnpm format` | Format files with Prettier |
| `pnpm test:unit` | Vitest unit tests |
| `pnpm test:e2e` | Playwright e2e tests; run `pnpm build` first |
| `pnpm gates:all` | Run the 12 permanent gates in sequence |
| `pnpm gates:overlay` | Validate the T / O / X overlay contract separately |
| `pnpm test:visual:pages` | Page-level visual regression tests |
| `pnpm test:visual:states` | State-level visual regression tests |

`verify-overlay` uses `git ls-files` to list files. After adding files, run `git add` before `pnpm gates:all`. `pnpm format` rewrites files; use `pnpm lint` for format checks.

Visual baselines are generated per platform. The public source does not include baseline screenshots under `e2e/__screenshots__/` by default. Before running visual gates for the first time, generate baselines for the current platform according to [`rules/visual-regression.md`](rules/visual-regression.md).

## Directory Overview

```text
.
├── apps/demo/ # Minimal example overlay
├── docs/ # Design system, overlay, upgrade, release, and deployment documentation
├── e2e/ # Playwright tests
├── packages/ # Three npm subpackages: tokens / ui / og-image
├── public/ # Default site static assets
├── rules/ # Hard rules for development and gates
├── screenshots/ # README screenshots
├── scripts/ # Build, gate, assembly, upgrade, and release scripts
├── src/ # Theme source and default site data
├── theme-template/ # Overlay baseline (src/ and public/)
├── astro.config.mjs
├── package.json
├── pnpm-workspace.yaml
└── site.manifest.json # T / O / X classification manifest
```

See the directories under `src/` and `docs/` for more detailed module documentation.

## Documentation

### Design and Components

- [`docs/DESIGN.md`](docs/DESIGN.md): design contract, token system, component specifications, prohibitions, and performance budget.
- [`rules/component-api.md`](rules/component-api.md): component props, API surface, and specification mapping.
- [`rules/css-important.md`](rules/css-important.md): legitimate scenarios and admission rules for `!important`.
- [`docs/package-boundary.md`](docs/package-boundary.md): boundaries and dependency direction for the three subpackages.
- [`docs/npm-consumer.md`](docs/npm-consumer.md): integration using only the npm subpackages.

### Content and Quality

- [`rules/content-contract.md`](rules/content-contract.md): frontmatter contract, normalization, and content gates.
- [`rules/project-rules.md`](rules/project-rules.md): stack constraints, layering, commit conventions, and commands.
- [`rules/ci-gates.md`](rules/ci-gates.md): gate criteria, failure meanings, and remediation.
- [`rules/a11y.md`](rules/a11y.md): accessibility check requirements.
- [`rules/visual-regression.md`](rules/visual-regression.md): visual baseline platforms, thresholds, and update workflow.
- [`rules/pitfalls.md`](rules/pitfalls.md): known build, cache, and platform issues.
- [`docs/06-performance-budget.md`](docs/06-performance-budget.md): performance budget and ratchet conventions.

### Deployment and Release

- [`docs/overlay-contract.md`](docs/overlay-contract.md): T / O / X classification rules and upgrade semantics.
- [`docs/upgrade.md`](docs/upgrade.md): theme upgrade, rollback, and verification workflow.
- [`docs/deploy-matrix.md`](docs/deploy-matrix.md): artifact adaptation for GitHub Pages / Cloudflare Pages / Vercel.
- [`docs/release.md`](docs/release.md): lockstep release workflow for the three npm subpackages.

## Deployment

The repository includes the GitHub Pages workflow `.github/workflows/deploy.yml`. Pushing to `main` automatically builds and publishes `dist/`. For first-time setup, set Source to GitHub Actions under Settings → Pages in the repository.

Other static hosts use the following build settings:

```text
Build command: pnpm build
Output directory: dist
```

Before deploying, update `url` and `domains` in `src/config/site.ts` to the real domain. See [`docs/deploy-matrix.md`](docs/deploy-matrix.md) for Cloudflare Pages and Vercel adaptation details.

## Contributing

Read [`CONTRIBUTING.md`](CONTRIBUTING.md) and [`rules/project-rules.md`](rules/project-rules.md) before making changes. When modifying components or styles, also check [`docs/DESIGN.md`](docs/DESIGN.md) and [`rules/component-api.md`](rules/component-api.md). When modifying the content model, check [`rules/content-contract.md`](rules/content-contract.md).

Run before committing:

```bash
pnpm lint && pnpm type-check && pnpm test:unit && pnpm gates:all
```

After source changes, also run `pnpm build:ci` and `node scripts/verify-build.mjs`. For page or interaction changes, run `pnpm build` and the corresponding Playwright tests. Public CI in GitHub Actions runs the same checks and additionally builds the `apps/demo` demo site.

Run `git add` after adding new files.

Project stack constraints:

- CSS uses native CSS and design tokens; Tailwind is not part of the dependency or build chain.
- Interactive components use native JS/TS; Svelte is not part of the stack.
- Colors use semantic tokens only; sizes use `--space-*`, `--text-*`, `--radius-*`, and `--shadow-*`.
- Atom and molecule components stay at 0 JS.
- User-visible copy belongs in `src/data/i18n/*.json`.

## License

MIT License. See [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE) for the license and third-party notices.
