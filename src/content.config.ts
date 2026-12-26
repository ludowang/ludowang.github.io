import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const outputs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/outputs' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    /** build: 产品与工具 · writing: 文章与随想 · media: AI 音乐与 MV */
    kind: z.enum(['build', 'writing', 'media']),
    /** YYYY.MM 格式，首页默认按时间倒序排列 */
    date: z.string(),
    /** 同月份多条内容时的微调顺序（越小越靠前） */
    order: z.number().default(100),
    /** true 时作为草稿仅留在本地，不渲染到首页、不生成线上页面 */
    draft: z.boolean().default(false),
    /** true 时在首页以横向大卡置顶展示 */
    featured: z.boolean().default(false),
    /** 封面图路径（留空时自动排入首页下方极简文字条，适合短随想/感想） */
    cover: z.string().optional(),
    /** blend: 白底插画/黑白图融纸面；photo: 彩色照片原色展示 */
    coverStyle: z.enum(['blend', 'photo']).default('blend'),
    externalUrl: z.string().optional(),
    externalLabel: z.string().optional(),
    /** Media 专属：支持本地 /media/xxx.mp4 或 Cloudflare R2 / OSS 外链 */
    videoSrc: z.string().optional(),
    videoPoster: z.string().optional(),
  }),
});

export const collections = { outputs };
