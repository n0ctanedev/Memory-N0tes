import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import n0ctConfig from './n0ct.config.mjs';
import { n0ctane, n0ctaneAstro } from '@n0ctanedev/starlight-n0ct';
import { createMemoryN0ctInstallPromptIntegration } from './src/pwa-install-prompt.mjs';

// Keep N0ctane's Expressive Code defaults, but wrap long lines whenever a
// code display is unavoidable (for example, in technical documentation).
const baseStarlightConfig = n0ctane(n0ctConfig);
const expressiveCodeConfig = baseStarlightConfig.expressiveCode;
const expressiveCodeOptions =
  expressiveCodeConfig && typeof expressiveCodeConfig === 'object'
    ? expressiveCodeConfig
    : {};

const wrappedStarlightConfig = {
  ...baseStarlightConfig,
  expressiveCode: expressiveCodeConfig === false
    ? false
    : {
        ...expressiveCodeOptions,
        defaultProps: {
          ...expressiveCodeOptions.defaultProps,
          wrap: true,
        },
      },
};

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://n0ctanedev.github.io',
  base: process.env.BASE_PATH ?? '/memory-n0tes',
  output: 'static',
  integrations: [
    createMemoryN0ctInstallPromptIntegration(),
    ...n0ctaneAstro(n0ctConfig),
    starlight(wrappedStarlightConfig),
  ],
});
