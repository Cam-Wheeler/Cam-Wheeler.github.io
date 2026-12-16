import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://cam-wheeler.github.io',
  // .mdx posts can import components (e.g. interactive figures) and use them inline.
  integrations: [mdx()],
});
