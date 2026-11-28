# GitHub Projects Findings (`pr4j3sh`)

> Scanned: 2026-11-28  
> Source: GitHub MCP (`get_me`, `search_repositories`, `get_file_contents`) + GitHub public API for inventory reconciliation.  
> Scope: all 55 repositories owned by `pr4j3sh` (52 public, 3 private).  
> Note: 6 forks and `xlsxexweb` were deleted after initial scan; findings updated accordingly.

## Vision

Make these projects **usable and reachable to people**, and connected to each other as a **coherent ecosystem** — apps/tools/packages that fit together rather than isolated repos.

## Summary

| Metric | Value |
|---|---:|
| Total repos | 55 |
| Public / Private | 52 / 3 |
| Originals / Forks | 55 / 0 |
| Archived | 0 |
| Total stars / forks / open issues | 3 / 1 / 9 |

**Language spread:** JavaScript (31), Rust (5), TypeScript (5), Python (4), None/undetected (4), Makefile (3), HTML/CSS/Shell (1 each).

**Key clusters:** Frames/template ecosystem, AI/LLM tools, env/sharing utilities, systems/learning experiments, personal web apps/content.

---

## Per-Repo Analysis

Legend: **Platform** = `cli | frontend | backend | other(<type>)` · **Status** = `usable | in-progress`

| Repo | What it's for (2-liner) | Platform | Status | Notes |
|---|---|---|---|---|
| [walls](https://github.com/pr4j3sh/walls) | Offline procedural wallpaper generator in Rust. Creates a unique high-res PNG + JSON metadata from an orientation argument, with no network/AI/assets. | cli | usable | Public, Rust; recent release activity (2026-11-28). |
| [lofi](https://github.com/pr4j3sh/lofi) | Browser extension that turns music on Spotify/YouTube Music into a late-night vibe with real-time slowdown, reverb, and EQ. Built for Chrome with release workflow/assets. | other(browser-extension) | usable | Public, TypeScript; has build/release flow. |
| [sharenv-api](https://github.com/pr4j3sh/sharenv-api) | Self-hosted FastAPI server for securely managing, syncing, and sharing project environment variables. Backend companion to the `sharenv` CLI. | backend | usable | Public, Python/FastAPI; Docker Hub homepage, docs present. |
| [sharenv](https://github.com/pr4j3sh/sharenv) | Rust CLI to sync/manage/share project env vars against a self-hosted `sharenv-api`. Supports crates.io install and prebuilt binaries. | cli | usable | Public, Rust; crates.io/release artifacts. |
| [chat](https://github.com/pr4j3sh/chat) | Personal "hmu" chat/contact web app. Next.js app with email delivery via Gmail app password env config. | frontend | usable | Public, TypeScript; deployed on Vercel. |
| [uistyles](https://github.com/pr4j3sh/uistyles) | UI Style Index showcasing 31 interface design styles, each rendered as a page with copyable Tailwind classes. Educational/reference frontend for design exploration. | frontend | usable | Public, TypeScript; deployed on Vercel. |
| [in.gov](https://github.com/pr4j3sh/in.gov) | Visualizes India's open government data across sectors (agriculture, economy, energy, weather, trade, railways, crime, population, health, budget). Next.js app using data.gov.in API with snapshot fallback. | frontend | usable | Public, TypeScript; deployed on Vercel. |
| [archives](https://github.com/pr4j3sh/archives) | Personal archive of programming experiments, try-outs, and implementations across languages. Learning/miscellaneous sandbox repo. | other(archive/learning) | in-progress | Public, HTML; ongoing experiments. |
| [notes](https://github.com/pr4j3sh/notes) | Private personal notes repository. Intended for private knowledge capture rather than public consumption. | other(notes/private) | in-progress | Private; no README/content signal. |
| [music](https://github.com/pr4j3sh/music) | Creative repo for making beats using Strudel. Audio/coding experiment rather than a packaged app. | other(creative/audio) | in-progress | Public, JavaScript; minimal README. |
| [cds](https://github.com/pr4j3sh/cds) | C data structures implementation/practice repo. Built/run via Make for learning core DS in C. | other(learning/library) | in-progress | Public, Makefile; learning repo. |
| [lang](https://github.com/pr4j3sh/lang) | Collection for learning programming languages. Serves as a personal language-practice workspace. | other(learning) | in-progress | Public, JavaScript; minimal README. |
| [observer](https://github.com/pr4j3sh/observer) | Go-based TUI for debugging latency in distributed HTTP requests by consuming OpenTelemetry traces. Aims to explain where latency went and why. | cli | in-progress | Public, Go expected by README; roadmap/spec present, early stage. |
| [frames](https://github.com/pr4j3sh/frames) | Scaffolding CLI/template system to bootstrap projects quickly from ready-made templates with pre-integrated utilities. Central entry point for the "frames" template ecosystem. | cli | usable | Public, JavaScript; npm create flow, docs site. |
| [fastapi](https://github.com/pr4j3sh/fastapi) | FastAPI backend server template pre-integrated with logging, CORS, rate limiting, error handling, and docs. Designed to be scaffolded via Frames. | other(template/backend) | usable | Public, Python; template repo. |
| [angular-tw](https://github.com/pr4j3sh/angular-tw) | Angular + Tailwind CSS frontend template with routing, theme mode, icons, pre-styled components, and SEO basics. Scaffolded via Frames. | other(template/frontend) | usable | Public, TypeScript; template repo. |
| [express](https://github.com/pr4j3sh/express) | Express.js backend template pre-integrated with utilities for building APIs quickly. Scaffolded via Frames. | other(template/backend) | usable | Public, JavaScript; template repo. |
| [exhandlers](https://github.com/pr4j3sh/exhandlers) | Collection of Express middleware/handlers for async errors, auth, CORS, logging, rate limiting, passwords, etc. Intended to reduce backend boilerplate. | backend | usable | Public, JavaScript; npm package/library, docs site. |
| [python](https://github.com/pr4j3sh/python) | Python package/library starter template. Provides basic packaging structure for new Python projects via Frames. | other(template/library) | usable | Public, Python; template repo. |
| [js-tw](https://github.com/pr4j3sh/js-tw) | Vanilla JavaScript + Tailwind CSS frontend template with theme mode, icons, responsive pre-styled components. Scaffolded via Frames. | other(template/frontend) | usable | Public, JavaScript; template repo. |
| [next-tw](https://github.com/pr4j3sh/next-tw) | Next.js + Tailwind CSS frontend template with routing, theme mode, icons, pre-styled components, and SEO basics. Scaffolded via Frames. | other(template/frontend) | usable | Public, JavaScript; template repo. |
| [js-docs](https://github.com/pr4j3sh/js-docs) | Documentation template for JavaScript projects using JSDoc-to-MDX workflow. Helps generate API docs sites from code comments. | other(template/docs) | usable | Public, JavaScript; template/tooling. |
| [javascript](https://github.com/pr4j3sh/javascript) | JavaScript npm package starter template producing both CJS and ESM builds. Supports library and binary package scenarios. | other(template/library) | usable | Public, JavaScript; template repo. |
| [express-vercel](https://github.com/pr4j3sh/express-vercel) | Express.js template configured for Vercel deployment. For quickly shipping small Express APIs on Vercel. | other(template/backend) | usable | Public, JavaScript; template repo. |
| [express-mongo](https://github.com/pr4j3sh/express-mongo) | Express.js + MongoDB backend server template. Starter for CRUD/API backends with Mongo persistence. | other(template/backend) | in-progress | Public, JavaScript; minimal README, needs clearer docs. |
| [c](https://github.com/pr4j3sh/c) | C package/library starter template using Make. Provides a simple starting point for C projects. | other(template/library) | usable | Public, Makefile; template repo. |
| [cpp](https://github.com/pr4j3sh/cpp) | C++ package/library starter template using Make. Provides a simple starting point for C++ projects. | other(template/library) | usable | Public, Makefile; template repo. |
| [ui](https://github.com/pr4j3sh/ui) | Official Frames UI CSS stylesheet/design system for HTML tags, custom classes, and light/dark themes. Distributed via CDN/download/import. | frontend | usable | Public, CSS; used by Frames ecosystem. |
| [shared](https://github.com/pr4j3sh/shared) | Private shared resources/repo with minimal public signal. Likely internal assets or common files. | other(private/misc) | in-progress | Private; minimal README. |
| [hippo](https://github.com/pr4j3sh/hippo) | TUI application for browsing and streaming movies/TV series using TMDB data and keyboard-driven navigation. Rust binary with install scripts and releases. | cli | usable | Public, Rust; install/release instructions present. |
| [scripts](https://github.com/pr4j3sh/scripts) | Personal bash scripts installed to `~/.local/bin`. Convenience automation for local workflows. | cli | usable | Public, Shell; installer provided. |
| [blogs](https://github.com/pr4j3sh/blogs) | Personal blogs/content repository. Intended for publishing/sharing learning and writing. | other(content/blog) | in-progress | Public, JavaScript; minimal README, 1 open issue. |
| [books](https://github.com/pr4j3sh/books) | Private collection of CS EPUB books being read, with a reading checklist. Personal learning/library tracking repo. | other(private/notes) | in-progress | Private; personal reading list. |
| [bloog](https://github.com/pr4j3sh/bloog) | JavaScript package/repo with template-like README; likely an early blog/package experiment. Purpose is unclear from current docs. | other(library/experiment) | in-progress | Public, JavaScript; README appears generic/template, needs clarification. |
| [ai](https://github.com/pr4j3sh/ai) | JavaScript npm package for using LLMs inside code, with SheCodes/Ollama support and simple chaining. Developer-facing AI integration utility. | other(npm-library) | usable | Public, JavaScript; published-package style README. |
| [pr4j3sh](https://github.com/pr4j3sh/pr4j3sh) | Personal profile/identity repo/site for pr4j3sh. Acts as a landing/profile presence. | frontend | usable | Public, JavaScript; profile/site repo. |
| [temp-blog](https://github.com/pr4j3sh/temp-blog) | Next.js + Tailwind blog template using MDX, theme mode, icons, and pre-styled components. Scaffolded via Frames. | other(template/frontend) | usable | Public, JavaScript; template repo. |
| [react-auth](https://github.com/pr4j3sh/react-auth) | React frontend template with built-in auth/store management using `@pr4j3sh/auth`, Zustand, toastify, Tailwind. Starter for authenticated React apps. | other(template/frontend) | usable | Public, JavaScript; template repo. |
| [auth](https://github.com/pr4j3sh/auth) | Authentication service + SDK for registration/login and Express auth middleware. Provides hosted API endpoints and client/server integration. | backend | usable | Public, JavaScript; deployed service/API, docs present. |
| [oscar](https://github.com/pr4j3sh/oscar) | CLI tool for semantic search/query over open-source codebases using embeddings, ChromaDB, and Ollama. Helps understand large projects faster. | cli | in-progress | Public, JavaScript; usable concept but setup-heavy/deps. |
| [codemap](https://github.com/pr4j3sh/codemap) | JavaScript npm package that parses a file tree and contents into JSON. Useful for codebase indexing/analysis tooling. | other(npm-library) | usable | Public, JavaScript; npm package. |
| [id](https://github.com/pr4j3sh/id) | JavaScript npm package for generating general-purpose unique hash/IDs. Small utility dependency for other projects. | other(npm-library) | usable | Public, JavaScript; npm package. |
| [env-parser](https://github.com/pr4j3sh/env-parser) | JavaScript npm package that parses ENV variables/`.env` content into JSON. Utility for config/env handling. | other(npm-library) | usable | Public, JavaScript; npm package. |
| [bitter](https://github.com/pr4j3sh/bitter) | BitTorrent client CLI written in JavaScript for downloading torrents via magnet links. Experimental downloader utility. | cli | in-progress | Public, JavaScript; README notes 99% stall issue. |
| [imghost](https://github.com/pr4j3sh/imghost) | JavaScript npm CLI/library for hosting images on imgbb. Simple image upload utility. | cli | in-progress | Public, JavaScript; sparse docs/maintenance signal. |
| [clai](https://github.com/pr4j3sh/clai) | Command-line AI assistant that answers prompts from the terminal using LLMs. Lightweight personal CLI assistant. | cli | usable | Public, JavaScript; npm global install. |
| [hash-tag](https://github.com/pr4j3sh/hash-tag) | Markdown-to-HTML parser written in Rust, also usable via WASM/npm. Supports common markdown elements and optional Frames UI visualization. | cli | usable | Public, Rust; cargo + npm distribution. |
| [vcs](https://github.com/pr4j3sh/vcs) | Simple JavaScript version-control-system experiment implementing basic init/add/object storage concepts. Educational VCS implementation. | cli | in-progress | Public, JavaScript; early prototype, 2 open issues. |
| [imaige](https://github.com/pr4j3sh/imaige) | JavaScript package/CLI for generating images using AI from prompts. Provides binary and library interfaces. | cli | usable | Public, JavaScript; npm package/CLI. |
| [codengine](https://github.com/pr4j3sh/codengine) | Code compilation/execution API server supporting multiple languages via Dockerized runtime. Exposes HTTP endpoints for running code snippets. | backend | usable | Public, JavaScript; Docker-based deploy. |
| [react-tw](https://github.com/pr4j3sh/react-tw) | React + Tailwind CSS frontend template with routing, theme mode, icons, pre-styled components, and SEO basics. Scaffolded via Frames. | other(template/frontend) | usable | Public, JavaScript; template repo. |
| [react-firebase](https://github.com/pr4j3sh/react-firebase) | React + Firebase template with auth, Firestore CRUD, Redux Toolkit, routing, and Tailwind. Starter for Firebase-backed React apps. | other(template/frontend) | usable | Public, JavaScript; template repo, 1 fork. |
| [shorten](https://github.com/pr4j3sh/shorten) | URL shortener API built with Express, Postgres, Redis, Docker/Kubernetes deployment artifacts. Provides shorten/redirect/delete endpoints. | backend | in-progress | Public, JavaScript; 2 open issues, infra-heavy setup. |
| [codexec](https://github.com/pr4j3sh/codexec) | Python CLI package to execute code files in multiple languages via a remote compiler API. Supports optional input files. | cli | usable | Public, Python; pip package style. |
| [rust](https://github.com/pr4j3sh/rust) | Rust package/library starter template. Basic scaffold for creating new Rust crates via Frames. | other(template/library) | usable | Public, Rust; template repo. |

---

## Ecosystem Observations

- **Strong reusable core:** `frames`, `ui`, `exhandlers`, and template repos form a clear scaffold/design system base. This can be the ecosystem "platform layer".
- **Utility packages can be shared primitives:** `id`, `env-parser`, `codemap`, `ai`, `hash-tag` are small building blocks that could be standardized and reused across apps.
- **Product candidates with user-facing value:** `walls`, `lofi`, `sharenv`/`sharenv-api`, `hippo`, `in.gov`, `uistyles`, `chat`, `codengine` have clearer end-user/product shape.
- **Docs/discoverability gaps:** several repos have minimal READMEs/descriptions/topics; template consistency and "how to use" docs vary.
- **Maintenance/clarity needed:** forks kept for contrib/analysis should be labeled clearly; `bloog`, `express-mongo`, `shared`, and older experiments need purpose/status cleanup.
- **Ecosystem opportunity:** define a common "pr4j3sh app" standard (README format, install/run, deploy URL, package metadata, versioning, compatibility with Frames/UI/auth utilities) to make projects reachable and composable.
