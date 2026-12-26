import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ludowang.github.io',
  output: 'static',
  devToolbar: {
    enabled: false,
  },
  build: {
    format: 'directory',
  },
  markdown: {
    shikiConfig: {
      theme: 'github-light',
    },
  },
});
