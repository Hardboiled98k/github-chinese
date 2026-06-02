# GitHub 中文化插件 · GitHub Chinese Translator

[English](#english) · [中文](#中文)

一个轻量的 Chrome / Edge 扩展，把 GitHub 网页界面**自动翻译成中文**，同时**保留技术专有名词不翻译**（如 `React`、`API`、`PostgreSQL`），让阅读体验更自然。

A lightweight Chrome / Edge extension that **auto-translates the GitHub web UI into Chinese** while **keeping technical proper nouns untranslated** (e.g. `React`, `API`, `PostgreSQL`) for a natural reading experience.

---

## 中文

### 特性

- 🀄 自动翻译 GitHub 页面内容为中文
- 🔒 内置 100+ 技术专有名词白名单，术语保持原文（`GitHub` / `Docker` / `Kubernetes` / `TypeScript` …）
- ⚡ 基于 Google Translate 公共端点，**无需 API Key、无需登录**
- 🎚️ 弹窗一键开关，按需启用
- 🧩 Manifest V3，体积 < 10KB，零第三方依赖

### 安装（开发者模式加载）

1. 下载本仓库（`git clone` 或 Download ZIP）
2. 打开 `chrome://extensions/`
3. 右上角开启 **开发者模式**
4. 点击 **加载已解压的扩展程序**，选择本项目文件夹
5. 访问任意 GitHub 页面，点击扩展图标开启翻译

### 工作原理

`content.js` 扫描页面文本节点 → 按专有名词白名单切分 → 非专有名词片段调用 `translate.googleapis.com` 翻译 → 回填，专有名词原样保留。开关状态存于 `chrome.storage`。

### 项目结构

| 文件 | 作用 |
|------|------|
| `manifest.json` | 扩展清单（Manifest V3） |
| `content.js` | 核心：检测、切分、翻译、回填 |
| `background.js` | Service Worker |
| `popup.html` / `popup.js` | 开关 UI |
| `styles.css` | 样式 |

### 贡献

欢迎 issue / PR：补充专有名词白名单、支持更多语言、优化翻译节流。

---

## English

### Features

- 🀄 Auto-translate the GitHub UI into Chinese
- 🔒 Built-in whitelist of 100+ technical proper nouns kept untranslated
- ⚡ Uses the public Google Translate endpoint — **no API key, no login**
- 🎚️ One-click toggle from the popup
- 🧩 Manifest V3, < 10KB, zero third-party dependencies

### Install (load unpacked)

1. Clone or download this repo
2. Open `chrome://extensions/`
3. Enable **Developer mode** (top right)
4. Click **Load unpacked** and select this folder
5. Open any GitHub page and toggle translation from the extension icon

### How it works

`content.js` walks the page's text nodes, splits each by the proper-noun whitelist, translates the non-proper-noun fragments via `translate.googleapis.com`, and writes them back — proper nouns stay verbatim. Toggle state persists in `chrome.storage`.

### Contributing

Issues and PRs welcome: expand the proper-noun whitelist, add more target languages, improve translation throttling.

---

## License

[MIT](./LICENSE)
