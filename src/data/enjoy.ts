export interface EnjoyPhoto {
  /** 图片放在 public/images/enjoy/ 下，这里填 '/images/enjoy/xxx.jpg' */
  src: string;
  alt: string;
  /** 地点或简短一句注脚（可选） */
  location?: string;
  /** YYYY.MM（可选） */
  date?: string;
}

/**
 * Enjoy — 旅行与生活摄影
 *
 * photos 为空时首页自动隐藏整个板块，不留空占位符；
 * 放入照片后，首页底部自动按画册网格出现：
 *
 * {
 *   src: '/images/enjoy/kyoto-2026.jpg',
 *   alt: '鸭川傍晚',
 *   location: '京都 · 鸭川',
 *   date: '2026.10',
 * }
 */
export const enjoyConfig = {
  heading: 'Enjoy',
  photos: [] as EnjoyPhoto[],
};
