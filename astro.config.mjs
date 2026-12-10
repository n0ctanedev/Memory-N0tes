import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import n0ctConfig from './n0ct.config.mjs';
import { n0ctane } from '@n0ctanedev/starlight-n0ct';

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://n0ctanedev.github.io',
  base: process.env.BASE_PATH ?? '/Memory-N0tes',
  output: 'static',
  integrations: [starlight(n0ctane(n0ctConfig))],
});
