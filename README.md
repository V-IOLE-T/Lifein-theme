
![cover](screenshots/github_cover.jpg)


# Lifein — Make Obsidian Look the Way You Like

[English](./README.md) | [中文](./README_ZH.md)

[![Downloads](https://img.shields.io/badge/dynamic/json?logo=obsidian&color=%237c3aed&label=downloads&query=%24%5B%22Lifein%22%5D.download&url=https%3A%2F%2Freleases.obsidian.md%2Fstats%2Ftheme)](https://github.com/ichris007/Lifein-theme) ![Obsidian](https://img.shields.io/badge/dynamic/json?query=%24.minAppVersion&url=https%3A%2F%2Fraw.githubusercontent.com%2Fichris007%2FLifein-theme%2Fmain%2Fmanifest.json&label=Obsidian&color=7c3aed&prefix=v) [![GitHub stars](https://img.shields.io/github/stars/ichris007/Lifein-theme?style=flat&color=%237c3aed)](https://github.com/ichris007/Lifein-theme/stargazers) [![License](https://img.shields.io/github/license/ichris007/Lifein-theme?color=%237c3aed)](https://github.com/ichris007/Lifein-theme/blob/main/LICENSE)

[Report a bug](https://github.com/ichris007/Lifein-theme/issues/new) · [Request a feature](https://github.com/ichris007/Lifein-theme/issues/new)

> Lifein isn't just a recolor theme — it's a fully tunable interface system. Colors, layout, sidebar, typography, the properties panel, and plugin appearance all live in a single settings panel. Go minimal when you want minimal; go textured when you want texture.
>
> Built on a Glassmorphism visual language and deeply integrated with Style Settings, Lifein is made for focused writing. Less is more: let the interface quietly step back behind your content, and let your notes take center stage.

---

## 🍴 Changes in This Fork (V-IOLE-T/Lifein-theme)

- **Removed the Lifein logo above the file explorer**: the brand banner at the top of the file list and its Style Settings options are gone (the New Tab brand page is kept).
- **Style Settings fully localized to Chinese**: group headings, setting titles, descriptions, and dropdown options in both the theme and plugin-style blocks are now Chinese.
- **Fixed the broken "Sidebar tab style" variants**: Lifein's own sidebar-tab rules outranked the six variants ported from Minimal, so square variants such as "Index square" were still drawn as rounded capsules and active tabs lost their card background. All six variants now work independently — round index cards follow the "Index round 圆角" slider, square variants are always 0 px, and active cards keep their fill and ring.
- **Fixed missing keys in Style Settings' Chinese language pack**: the bundled pack lacks the `默认:` / `错误:` keys, which made every setting's default-value hint render as `undefined`. The companion plugin now switches the UI language to Chinese and backfills those two keys on startup.
- **Added a "Glass mode" toggle button** to switch between two modes:
  - **Eye-friendly (default)**: glass applies only to sidebars, modals, and overlays; the main content area stays opaque for comfortable long reading;
  - **Global glass**: the main content area also gets the same frosted glass (semi-transparent + backdrop blur), letting the background image / wallpaper show through.
- The button is provided by the bundled companion plugin [`plugin/lifein-glass-toggle`](./plugin/lifein-glass-toggle) (theme CSS alone cannot handle clicks).

### Install

1. Copy `theme.css` and `manifest.json` from this repo into `<vault>/.obsidian/themes/Lifein/`;
2. Copy the whole `plugin/lifein-glass-toggle/` folder into `<vault>/.obsidian/plugins/`;
3. Enable **Lifein Glass Toggle** in Obsidian → Settings → Community plugins (restart Obsidian if it does not appear in the list).

### Usage

- The book / sparkles icon button on the left ribbon;
- The "玻璃 · 护眼 / 玻璃 · 全局" button on the right side of the status bar;
- Command palette: `Lifein Glass Toggle: 切换玻璃模式（护眼 / 全局）` (you can bind a hotkey).

Eye-friendly mode is the default, and the choice is saved automatically. Global glass shares the **same glass tokens** as the left/right sidebars and ribbon, so everything stays in sync: adjusting "玻璃不透明度" (glass opacity), "模糊强度" (blur), or "色彩饱和增强" (saturation) in Style Settings changes the sidebars, ribbon, and main pane together (the main pane no longer has its own hardcoded opacity; raise the glass opacity slider if you want it more solid).

---

## 1 ✨ Key Features

### 1.1 🪟 Unified Glassmorphism Visuals

Menus, the command palette, popovers, tooltips, and the Style Settings panel all share one consistent "frosted glass" treatment:
semi-transparent backgrounds + background blur + a subtle saturation boost + a 1px hairline border + rounded corners.
We use only a single layer of glass to avoid the cheap "window-in-window" feel; blur intensity and opacity can be fine-tuned via Style Settings.

### 1.2 🎛 Deeply Integrated Style Settings

The theme ships two major settings blocks and a dozen-plus groups — nearly every detail is adjustable — and the settings panel itself has been reworked (horizontal layout + Lucide icons + the theme's green buttons) to look as good as it works:

- **Colors & Theme**: theme palette, background glass density / blur / saturation, and more.
- **Layout & Navigation**: title & status bar, Banner, sidebar, sidebar on hover.
- **Editing & Typography**: text, inline elements (quote bar · tags · links), lists, tables.
- **Popovers & Interaction**: command palette, menus, page preview.
- **Core Views & Components**: properties panel, Bases.
- **Community Plugin Styles**: Dataview, Calendar, Dust Calendar, Tasks, Kanban, and more.

> Installing the community plugin **Style Settings** is recommended to unlock all adjustments; the theme works fine with its default look even without it.

### 1.3 🎨 Ten Color Schemes (One-Click Reskin)

A built-in "derivation engine" generates the entire interface — backgrounds, text, sidebar, color blocks, code highlighting, and semantic colors — from a single seed color plus a set of saturation ceilings. Switching a scheme = switching the seed hue; the whole theme recolors itself, with no need to hand-tune dozens of variables.

- **10 presets**: Follow Accent Color (= default behavior) / Plain White / Warm Sand / Forest / Teal / Indigo / Jade Black / Rose / Graphite / Pure Black AMOLED.
- **Independent light & dark**: light and dark schemes are chosen separately (the community-standard approach) — the same color reads very differently on light vs. dark backgrounds, so separating them lets you tune accurately; "Pure Black · AMOLED" drives the background to true black in dark mode, saving power with a purer look.
- **Accent color included**: aside from "Follow Accent Color", every other scheme takes over the global accent — buttons, links, and selection states all follow the scheme; if you've explicitly chosen a color under Settings → Appearance → Accent Color, that choice wins and the scheme steps aside.

### 1.4 🧘 Two Focus Modes (Independent)

- **Full Focus Mode**: triggered when you enable Obsidian's native "Focus Mode". Automatically hides the main tab bar / per-page title bar / status bar (revealed on hover), centers the editor (720px + top padding), and dims inactive panes to minimize distraction.
- **Light Focus Mode**: a standalone lightweight focus mode. Hides tabs / title bar / status bar / properties heading / title-bar buttons / scrollbar, **with smooth fade in/out transitions**, and can be bound to a hotkey for one-key toggle in Style Settings.

### 1.5 📱 Cupertino-style Floating Sidebar

A macOS-inspired semi-transparent floating sidebar with customizable background color and toggle, matching the theme's overall glass aesthetic.

### 1.6 🌗 Automatic Light/Dark Inversion

Full light / dark support. Dark mode is achieved by inverting a whole group of variables, so there's no need to maintain two separate color sets.

### 1.7 🧩 Community Plugin Support

Common community plugins are styled and tucked in neatly: Dataview, Calendar, Dust Calendar, Tasks, Kanban — works out of the box and stays unobtrusive.

### 1.8 🗂 Bases View Support

The Core Views & Components group includes dedicated styling for Obsidian Bases.

---

## 2 📸 Screenshots


![Light mode](screenshots/full_light.png)
![Dark mode](screenshots/full_dark.png)
![Glassmorphism](screenshots/glass_all.png)


---

## 3 📦 Installation

### 3.1 Option 1: Obsidian Community Theme 

1. Open Obsidian → Settings → Appearance.
2. Click "Manage" → find **Lifein** in the theme list → enable it.

### 3.2 Option 2: Manual Installation

1. Download `theme.css` from this repository.
2. In your vault, create the directory `.obsidian/themes/Lifein/`.
3. Place `theme.css` inside it (final path: `your-vault/.obsidian/themes/Lifein/theme.css`).
4. Restart Obsidian → Settings → Appearance → Theme → select **Lifein**.

### 3.3 Customization (Optional)

1. Install the **Style Settings** community plugin.
2. Go to Settings → Community Plugins → Style Settings (or the command palette "Style Settings") to see all of Lifein's adjustable options.

### 3.4 Reading the Source (Optional)

`theme.css` in this repository is intentionally minified — it ships as a single line of CSS (plus the verbatim Style Settings `@settings` blocks) to stay well under the theme size limit. **This costs you nothing in adjustability**: every option still lives in the Style Settings panel.

If you'd rather read the code, the fully commented original ships right next to it as **[`theme.source.css`](./theme.source.css)** — 16,000+ lines, with a section banner and an explanation above nearly every block. Install with `theme.css`; read and fork from `theme.source.css`.

---

## 4 🔧 Compatibility & Notes

- Obsidian **v1.7 or above** is recommended (required for Bases and the newer Style Settings).
- The theme works on its own without any plugins; **Style Settings** only unlocks visual adjustments.

---

## 5 📄 License

This theme is released under the **MIT License**. The full terms are in the [LICENSE](LICENSE) file at the repository root.

Copyright © 2026 Chris

---

## 6 🙏 Acknowledgments

- **[Underwater](https://github.com/seniblue/Underwater)** theme: the idea and implementation of Light Focus Mode were referenced from it.
- **[Baseline](https://github.com/svnaxis/obsidian-baseline)** theme: reference for refined layout and the floating sidebar.
- **[Border](https://github.com/akifyss/obsidian-border)** theme: reference for heading styles.
- **[Minimal](https://github.com/kepano/obsidian-minimal)** theme: reference for the multi-block Style Settings structure, Dataview styles, and progress bars.
- The official Obsidian default theme and community provided the foundation and inspiration.

---

<p align="center">With Lifein, let the interface step back so the words can step forward.</p>
