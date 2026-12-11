# Jot

A fast, local-first Markdown notes app. Your notes are plain `.md` files in a folder you choose — no database, no proprietary format.

<p align="center">
  <img src="docs/images/demo.gif" width="960" alt="Editing a note in Jot with Vim keys on the left, while an AI coding agent in a terminal on the right reads the same .md file and answers">
</p>

**[Download for macOS](https://github.com/hina-kura49/jot/releases/latest/download/Jot-macos-universal.dmg)** · **[Download for Linux (AppImage)](https://github.com/hina-kura49/jot/releases/latest/download/Jot-linux-x86_64.AppImage)** · [.deb](https://github.com/hina-kura49/jot/releases/latest/download/Jot-linux-amd64.deb) · [Website](https://hina-kura49.github.io/jot/)

Free and open source. macOS and Linux.

## When you'll use it

- **A work log your AI can read.** Keep project notes in Jot and point your coding agent at the same folder — it reads the plain files directly.
- **Vim keys, even while typing Japanese.** Vim mode keeps working while an IME is on.
- **Capture a thought from any app.** Press `⌃⌥Space` anywhere and it lands in your inbox note.
- **Notes that still open in ten years.** No database, no proprietary format — just a folder of Markdown.

## Features

### Plain Markdown files

Point Jot at a folder and it reads and writes the `.md` files directly. Any other editor — or an AI agent in your terminal — can open the same notes, with nothing to export.

<p align="center">
  <img src="docs/images/ai-reads-md.gif" width="800" alt="A terminal agent searches the vault, reads Projects/Launch plan.md and lists the open tasks">
</p>

### Block editor

Type `# `, `- `, `[] ` or `> ` and the line becomes a heading, list, checklist or quote. Press `/` for the block menu. Code blocks get syntax highlighting, a language picker and a copy button, and `mermaid` blocks render as diagrams.

<p align="center">
  <img src="docs/images/typing.gif" width="760" alt="Typing a heading, a paragraph and a code block: each turns into a block as you type">
</p>

### Vim mode

Optional Vim keybindings (`NORMAL` / `INSERT`, motions like `b` and `o`) that keep working while a Japanese IME is on.

<p align="center">
  <img src="docs/images/vim-mode.gif" width="560" alt="Turning on Vim mode, jumping back a word with b, changing Friday to Monday and adding a task with o">
</p>

### Command palette

`⌘K` / `Ctrl+K` searches page titles, full text and commands from one input.

<p align="center">
  <img src="docs/images/palette.png" width="800" alt="The command palette listing matching pages and full-text results">
</p>

### And more

- **Lossless saving.** Blocks you did not touch are written back byte-for-byte, so opening and saving a file never produces a diff.
- **Page tree.** Nest pages and folders, and drag to reorganize. Links between pages are rewritten when you move things.
- **Quick capture.** A global hotkey opens a small window that appends to your inbox from any app.
- **Light and dark themes.**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/editor-dark.png">
  <img src="docs/images/editor-light.png" alt="Jot showing a page tree on the left and a note with headings, a quote, a code block, a checklist and a table">
</picture>

## Install

**macOS**

1. [Download the .dmg](https://github.com/hina-kura49/jot/releases/latest/download/Jot-macos-universal.dmg) and open it.
2. In the window that opens, drag **Jot** onto the **Applications** folder next to it, then eject the DMG.
3. Open Jot from Applications. It's signed with a Developer ID and notarized by Apple; the first time, macOS asks you to confirm opening an app downloaded from the internet.

**Linux**

Download the [AppImage](https://github.com/hina-kura49/jot/releases/latest/download/Jot-linux-x86_64.AppImage) (`chmod +x` it and run) or the [.deb](https://github.com/hina-kura49/jot/releases/latest/download/Jot-linux-amd64.deb) (`sudo apt install ./Jot-linux-amd64.deb`).

On first launch, a short welcome guide picks the folder for your notes (your vault): **Create it for me** makes `~/Documents/Jot`, or choose any folder. An empty folder gets a short getting-started note (in English or Japanese, following your system language); a folder that already has notes is left untouched.

## Getting started

New to apps like this? The [getting-started guide](https://hina-kura49.github.io/jot/guide.html) walks through every step with a video. No terminal, no account.

1. **Install.** [Download Jot](https://github.com/hina-kura49/jot/releases/latest/download/Jot-macos-universal.dmg), open the file and drag **Jot** onto **Applications**.
   <p><img src="docs/images/install-drag.gif" width="480" alt="Dragging the Jot icon onto the Applications folder in the window that opens"></p>
2. **Open.** Open Jot from Launchpad or Applications. The first time, click **Open** when your Mac asks about an app from the internet.
3. **Choose where your notes live.** The welcome guide checks that Jot is installed, then **Create it for me** makes a “Jot” folder in Documents and shows a ✓.
4. **Write.** Everything saves as you type. `#` and a space makes a heading, `/` opens a menu, `⌘K` searches, and `⌃⌥Space` jots something down from any app.

<p align="center">
  <img src="docs/images/getting-started-en.gif" width="720" alt="The welcome guide: Next, Create it for me (a check appears: Notes are saved in Documents › Jot), then the pages about writing, searching and quick capture, and Start writing">
</p>

To see the guide again, press `⌘K` and type “welcome”.

### はじめての使い方（日本語）

ターミナルもアカウントも要りません。手順ごとの動画は[はじめての人向けの手順](https://hina-kura49.github.io/jot/guide.ja.html)にあります。

1. **入れる。** [Jot をダウンロード](https://github.com/hina-kura49/jot/releases/latest/download/Jot-macos-universal.dmg)してファイルを開き、**Jot** のアイコンを **Applications**（アプリケーション）へドラッグします。
2. **開く。** Launchpad か「アプリケーション」から Jot を開きます。はじめての 1 回だけ、Mac が「インターネットからダウンロードされたアプリです」と聞くので **開く** を押します。
3. **ノートを置く場所を決める。** 案内の 2 枚目で **おすすめの場所に作る** を押すと、「書類」の中に「Jot」フォルダができ、✓ が出ます。好きなフォルダを選んでもかまいません。中のファイルを書きかえたり消したりはしません。
4. **書く。** 書いたそばから自動で保存されます。行の頭で `#` と空白を打つと見出し、`/` でメニュー、`⌘K` で検索、`⌃⌥Space` でどのアプリからでもすぐにメモできます。

<p align="center">
  <img src="docs/images/getting-started-ja.gif" width="720" alt="案内の操作: 次へ、おすすめの場所に作る（ここに保存します: 書類 › Jot と ✓ が出る）、書く・探す・すぐにメモするのページ、はじめる">
</p>

案内をもう一度見るときは、`⌘K` を押して「案内」と打ちます。

## Shortcuts

On Linux, read `⌘` as `Ctrl`.

| Key | Action |
| --- | --- |
| `⌘K` | Command palette |
| `/` | Block menu |
| `⌘F` | Find in page |
| `⌘N` / `⌘⇧N` | New page / new child page |
| `⌘⇧↑` / `⌘⇧↓` | Move block up / down |
| `⌘⇧H` | Export page as a single HTML file |
| `⌃⌥Space` | Quick capture (global) |

## Build from source

You need [Node.js](https://nodejs.org/) and [Rust](https://www.rust-lang.org/tools/install):

```sh
git clone https://github.com/hina-kura49/jot.git
cd jot
npm install
```

**macOS**

```sh
npm run build:app   # → src-tauri/target/release/bundle/macos/Jot.app
./scripts/make-dmg.sh src-tauri/target/release/bundle/macos/Jot.app Jot.dmg   # optional: the installer DMG
```

The DMG window (Jot, an arrow and the Applications link) is set in `bundle.macOS.dmg` of `src-tauri/tauri.conf.json`.
Its background is `src-tauri/dmg/background.svg`; `swift scripts/dmg/render-background.swift` renders the 1x/2x PNGs
and the TIFF the config points to. `make-dmg.sh` installs [dmgbuild](https://dmgbuild.readthedocs.io) into a venv on
first use.

**Linux (Ubuntu / GNOME)**

```sh
sudo apt install libwebkit2gtk-4.1-dev libgtk-3-dev libsoup-3.0-dev librsvg2-dev libayatana-appindicator3-dev libxdo-dev libssl-dev
npx tauri build --features core --no-bundle   # → src-tauri/target/release/jot
```

## Development

```sh
npm run dev     # dev server with mock data at http://localhost:5173
npm test        # unit tests (Vitest)
npm run lint    # oxlint
npm run app     # run the desktop app against mock data
```

The frontend lives in `src/` (React, TypeScript, Milkdown), the vault engine in `core/` (Rust), and the Tauri shell in `src-tauri/`.

More detail, currently in Japanese: [features](docs/features.md) · [Vim mode](docs/vim.md) · [development guide](docs/development.md).

The app UI is in Japanese for now.

## Contributing

Issues and pull requests are welcome. Please run `npm test` and `npm run lint` before opening a PR.

## License

[MIT](LICENSE). The bundled JetBrains Mono font is licensed under the [SIL Open Font License](src/assets/fonts/JetBrainsMono-LICENSE.txt).
