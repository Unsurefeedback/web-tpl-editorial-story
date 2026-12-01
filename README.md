# web-tpl-editorial-story

杂志风品牌周年 / 长滚动叙事网页模板，基于 **Vite + 原生 HTML/CSS/JS + GSAP (ScrollTrigger / SplitText) + Lenis** 构建，所有内容集中在单一配置文件中，开箱即用。

## 特性一览

- **杂志级混排排版**：通过 `@fontsource` 自托管 `Plus Jakarta Sans` + `Instrument Serif`（无需翻墙加载外部字体），并预设中英混排字体栈。
- **丝滑滚动与动效**：`Lenis` 惯性平滑滚动 + `GSAP ScrollTrigger` / `SplitText` 遮罩渐显，自动兼容 `prefers-reduced-motion`。
- **三栏联动时间轴**：左侧 sticky 年份导航、中间 `mix-blend-mode: difference` 反色超大斜体年份滚轮（Odometer）、右侧摄影视差卡片。
- **完整叙事模块**：Hero 纪念短片弹窗、品牌宣言滚动缩放、红色人物与建筑线稿板块、旋转圆章 + 全屏无限垂直跑马灯访谈、01–05 可展开价值观列表、极简下划线订阅弹窗。
- **单文件数据驱动 & 中英双语**：修改 `src/data/site.config.js` 即可一键替换为你的品牌故事、个人履历或作品集。

## 快速开始

```bash
npm install
npm run dev
```

构建生产静态文件（可直接部署到 GitHub Pages / Vercel / Cloudflare Pages）：

```bash
npm run build
```

## 自定义指南

1. **修改文案与双语内容**：编辑 `src/data/site.config.js`，替换 `brand`、`locales.zh` 与 `locales.en` 下的各板块内容。
2. **替换图片与视频**：
   - 将图片/视频放到 `public/media/` 目录。
   - 在 `src/data/site.config.js` 中填入对应路径（例如 `heroMedia.videoUrl: '/media/film.mp4'`，时间轴与访谈条目的 `image: '/media/2026.jpg'`）；留空时会自动展示内置渐变氛围画布。
3. **调整配色与字体**：在 `src/styles/main.css` 顶部的 `:root` 变量区修改 `--bg-paper`、`--bg-crimson`、`--font-sans`、`--font-serif`。

## 协议说明

- 模板源码采用 MIT License，可自由用于个人或商业项目。
- 动画依赖库 GSAP（3.13+）遵循其官方 Standard License（免费涵盖商业用途，通过 `npm install` 安装）。
