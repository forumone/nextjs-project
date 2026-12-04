import type { StorybookConfig } from '@storybook/nextjs-vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mergeConfig } from 'vite';

const dirname = path.dirname(fileURLToPath(import.meta.url));
const configDir = path.resolve(dirname, '../source/00-config');
const ddevHostname = process.env.DDEV_HOSTNAME || process.env.VIRTUAL_HOST;

const config: StorybookConfig = {
  staticDirs: ['../public'],
  stories: ['../source/**/*.stories.@(js|jsx|ts|tsx)', '../source/**/*.mdx'],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
  ],
  framework: {
    name: '@storybook/nextjs-vite',
    options: {},
  },
  core: {
    // Replace allowedHosts value with your DDEV URL if neither ddevHostname nor the .ddev.site pattern apply.
    allowedHosts: ddevHostname ? [ddevHostname] : ['.ddev.site'],
  },
  viteFinal: async viteConfig =>
    mergeConfig(viteConfig, {
      resolve: {
        // Vite inlines CSS @imports with its own postcss-import before
        // postcss.config.js runs. It must find the mixins that
        // @forumone/postcss-advanced-variables finds through `importPaths`.
        // Keep in sync with `importPaths` in postcss.config.js.
        alias: [
          { find: /^mixins$/, replacement: path.join(configDir, 'mixins.css') },
          {
            find: /^mixins\/(.+)$/,
            replacement: path.join(configDir, 'mixins/$1.css'),
          },
        ],
      },
    }),
};

export default config;
