# Luda 个人网站 · 内容与上云维护指南

这套网站采用 **静态站点（Astro + Markdown）+ Git 推送自动部署** 的极简架构：日常更新内容完全不需要碰布局代码，只需要增改 `src/content/outputs/` 里的 Markdown 文件或 `src/data/enjoy.ts`。

---

## 一、目录分工（你平时只需要关心这 3 个地方）

```text
luda-site/
├── src/
│   ├── data/
│   │   ├── site.ts              # 个人简介、座右铭、联系方式（基本稳定不动）
│   │   └── enjoy.ts             # Enjoy 旅行/生活摄影列表（空数组时自动隐藏）
│   └── content/
│       ├── outputs/             # 已发布的 Outputs（会推送到 GitHub Pages 上线）
│       │   └── instinct-noah-shinn.md
│       └── drafts/              # 未发布的本地草稿（已在 .gitignore 忽略，绝不推到公开仓库）
│           ├── shizhong.md
│           ├── beike-agent.md
│           └── zhiyou-zhijian.md
├── public/
│   └── images/                  # 已发布内容的封面图、文章内插图、Enjoy 照片（enjoy/ 子目录）
└── draft-assets/                # 本地暂存的草稿封面/大视频（已在 .gitignore 忽略）
```

> **核心原则**：未写完的内容留在 `src/content/drafts/`（配图留在 `draft-assets/covers/`），不会被 Git 提交到公开仓库；准备上线时，把 `.md` 拖进 `src/content/outputs/`（`draft: false`）、配图拖进 `public/images/`，`git push` 后约 30 秒自动发布。

---

## 二、5 类内容各自怎么放上去

### 1. 深度文章 / 访谈笔记（`Writing`，带封面）

1. 封面图放到 `public/images/cover-xxx.jpg`。
2. 在 `src/content/outputs/` 新建 `xxx.md`：

```markdown
---
title: '具体、有信息量的标题'
summary: '1–2 句话讲清这篇的核心问题或观点，用于首页卡片和题头导语。'
kind: 'writing'
date: '2026.12'
order: 1
draft: false
cover: '/images/cover-xxx.jpg'
coverStyle: 'blend' # 白底插画/黑白图选 blend（融进纸面）；彩色实拍选 photo
externalUrl: 'https://...' # 可选：原播客/原文链接
externalLabel: '原播客链接（YouTube）↗'
---

正文直接写 Markdown（支持 ## 二级标题、> 引用、列表、插图等）。
```

---

### 2. 随想 / 短感想（`Writing`，不带封面）

平时写几百字的思考、读后感，**不需要专门找图或画图**：

1. 在 `src/content/outputs/` 新建 `note-xxx.md`，**不填 `cover` 字段**：

```markdown
---
title: '关于某件事的一点随想'
summary: '一句话概括这个想法。'
kind: 'writing'
date: '2026.12'
draft: false
---

正文内容……
```

2. 效果：首页不会出现难看的空图占位框，而是自动排在视觉卡片下方的**极简单行文字目录**里，点进去同样是干净的正文精读页；顶部分类栏筛选 `Writing` 时也会一起出现。

---

### 3. 产品 / 工具项目（`Build`：`贝壳 Personal Agent`、`知游知见`）

这两个文件目前已经在 `src/content/outputs/` 里以草稿形式建好了：

- `src/content/outputs/beike-agent.md`
- `src/content/outputs/zhiyou-zhijian.md`

写好文案后：

1. 正文里要放**小程序码、界面截图、Case 对比图**，把图片放进 `public/images/outputs/zhiyou/`（按项目建子目录），正文直接用标准 Markdown 插入：
   ```markdown
   ![知游知见小程序码](/images/outputs/zhiyou/miniprogram-qr.jpg)
   ```
2. 把文件头里的 `draft: true` 改为 `draft: false`。
3. 以后新增其他产品项目，直接复制其中一篇，改 `title / summary / date / cover` 即可。

---

### 4. AI 音乐 / MV（`Media`：`《失重》` 及后续视频）

`src/content/outputs/shizhong.md` 已建好（当前 `draft: true`），裁好字幕的 `shizhong.mp4` 暂存在 `draft-assets/shizhong.mp4`（不占线上包体积）。

> **为什么大视频不要直接塞进 Git / `public/`？**
> Cloudflare Pages 单文件上限是 **25 MiB**，而 `shizhong.mp4` 原文件 36 MB，直接塞仓库既会超限也会把 Git 拖慢。

以后要上线《失重》或其他 MV 时，二选一：

- **方案 A（最省事，适合只有 1–2 个短视频）**：用 `ffmpeg` 压到 12–18 MB（1080p 画质肉眼几乎无损），放回 `public/media/shizhong.mp4`，`videoSrc` 保持 `'/media/shizhong.mp4'`，然后把 `draft: true` 改 `false`。
- **方案 B（长期最优，适合以后还会发多条 MV）**：把 MP4 上传到 **Cloudflare R2**（免费 10 GB 存储 + 零流量费）或阿里云 OSS / 腾讯云 COS，拿到直链后填进 `shizhong.md` 的 `videoSrc: 'https://media.你的域名/shizhong.mp4'`，然后把 `draft: true` 改 `false`。页面里的播放器原生支持任何 `https://` 直链。

---

### 5. 旅行与生活摄影（`Enjoy`）

1. 把挑好的照片放进 `public/images/enjoy/`（建议宽边压到 1600–2000px、单张 < 500 KB，手机打开极快）。
2. 打开 `src/data/enjoy.ts`，在 `photos` 数组里追加：
   ```ts
   {
     src: '/images/enjoy/kyoto-2026.jpg',
     alt: '鸭川傍晚',
     location: '京都 · 鸭川',
     date: '2026.10',
   }
   ```
3. 数组为空时，首页完全隐藏 `Enjoy`；只要填入第一张，首页底部自动长出画册网格。

---

## 三、首页自动排版规则（你不用管 CSS）

- **卡片列数自适应**：
  - 只有 **1 张**带封面卡片（比如首版只发 Noah Shinn）→ 自动铺成**横向全宽主卡**，不会左边孤零零一张、右边空一大块。
  - 普通卡片有 **2 张或 4 张** → 自动切 **2 列对称排版**。
  - 普通卡片 **3 张或 5 张以上** → 自动切 **3 列画册排版**。
- **置顶控制**：想让某篇代表作独占顶部横向大卡，在它的 frontmatter 加 `featured: true` 即可。
- **分类筛选栏**：只有 1 个分类时自动隐藏筛选条；上线第 2 个分类（如新增了 `Build` 或 `Media`）时自动出现 `All · ...`。

---

## 四、线上部署与日常发布流水线

当前架构：**GitHub 公开仓库（`ludowang/ludowang.github.io`） + GitHub Actions 自动构建 + GitHub Pages（`https://ludowang.github.io`）**。

- **草稿隐私保障**：未写完的草稿放 `src/content/drafts/`、未用素材和大视频放 `draft-assets/`，两者均在 `.gitignore` 中被忽略，永远不会被推到公开仓库。
- **以后每次更新内容（日常循环，30 秒上线）**：

```powershell
# 1. 本地预览确认排版（http://127.0.0.1:4321）
npm run dev

# 2. 确认没问题，推送到 GitHub，GitHub Actions 约 30 秒自动构建并更新线上网站
git add .
git commit -m "add: 新文章/新项目标题"
git push
```

- **以后如果想换自己的独立域名**（如 `ludawang.com` / `luda.me`）：在仓库 `Settings → Pages → Custom domain` 填上域名并在域名商配一条 DNS 记录即可，网站代码一行不用改。
