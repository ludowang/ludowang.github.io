# Luda 个人网站（Astro 静态站）

宽幅独立出版物审美（象牙纸底 `#FCFBF7` + 定制钢笔淡彩插画 + 柔和卡片光影）与清晰秩序的结合。

## 本地预览

```powershell
npm install
npm run dev
```

- 正式首页：`http://127.0.0.1:4321`
- 本地版式试衣间（预览未来长文与照片墙样式，不挂在正式导航里）：`http://127.0.0.1:4321/preview`

## 以后往里加内容只需改 3 个地方

1. **首页自述、联系方式、底部「此刻」**：编辑 `src/data/site.ts`（`now` 为空时不渲染，填入文字或照片路径后自动显示）。
2. **新增文章 / 工具 / 影音**：往 `src/content/outputs/` 新增一个 `.md` 文件：
   - 带 `cover` 字段 → 自动渲染为首页画廊卡片；
   - 不带 `cover` 字段 → 自动排入卡片下方的极简文字目录。
3. **图片与音视频**：图片放 `public/images/`，音视频放 `public/media/`。

## 免费上线（Cloudflare Pages / Vercel）

推送到 GitHub 仓库 → 导入 Cloudflare Pages 或 Vercel → 框架选 **Astro**（`npm run build` / 输出 `dist`）→ 绑定自定义域名即可。上线前可删掉 `src/pages/preview.astro`。
