export interface ContactItem {
  label: string;
  display: string;
  href?: string;
  type: 'email' | 'link' | 'qr-modal';
  modalTitle?: string;
  qrImage?: string;
}

export type OutputKind = 'build' | 'writing' | 'media';

export const siteConfig = {
  name: 'Luda',
  title: 'Luda',
  description: 'Luda 的个人主页 — 关注互联网、AI、消费电子出海，以及我们应当如何自处。',

  hero: {
    greeting: '你好，我是',
    name: 'Luda',
    motto: 'able to imagine & dare to build',
    bio: '现在在深圳，关注互联网、AI、消费电子出海，以及我们应当如何自处。此前本硕在南开和清华读金融，曾在字节本地生活和快手海外做战略分析。',
    artwork: '/images/hero-classical-ink.jpg',
    artworkAlt: '飞马、神殿与众神聚会的钢笔淡彩插画',
  },

  contacts: [
    {
      label: 'Email',
      display: 'luda_wang@126.com',
      href: 'mailto:luda_wang@126.com',
      type: 'email',
    },
    {
      label: '公众号',
      display: '公众号',
      type: 'qr-modal',
      modalTitle: '贝壳在学习',
      qrImage: '/images/wechat-qr.jpg',
    },
    {
      label: '即刻',
      display: '即刻',
      href: 'https://web.okjike.com/u/09a7fc99-c4cd-4dd4-b4fe-97f10b20d3f5',
      type: 'link',
    },
    {
      label: '小红书',
      display: '小红书',
      href: 'https://www.xiaohongshu.com/user/profile/695ba093000000003702f633',
      type: 'link',
    },
  ] as ContactItem[],
};

export const outputFilterGroups = [
  { id: 'all', label: 'All' },
  { id: 'build', label: 'Build' },
  { id: 'writing', label: 'Writing' },
  { id: 'media', label: 'Media' },
] as const;

export const kindMeta: Record<OutputKind, { label: string; group: OutputKind }> = {
  build: { label: 'Build', group: 'build' },
  writing: { label: 'Writing', group: 'writing' },
  media: { label: 'Media', group: 'media' },
};
