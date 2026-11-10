const sharedConfig = require('../postcss.config');

// This config runs in a standalone `postcss-cli` build after esbuild
// (`--packages=external`), so bare `@import`s such as 'mixins' and 'vars/...'
// reach PostCSS unresolved. The root config no longer uses `postcss-import`
// (Next.js/Turbopack resolves imports natively), so it is added back here.
// Object key order is plugin order, so `postcss-import` is inserted
// immediately before `@forumone/postcss-advanced-variables`, and
// `postcss-preset-env` keeps its original position.
const plugins = {};
for (const [name, options] of Object.entries(sharedConfig.plugins)) {
  if (name === '@forumone/postcss-advanced-variables') {
    plugins['postcss-import'] = {
      filter: url => url.indexOf('mixins') === -1,
    };
  }
  plugins[name] =
    name === 'postcss-preset-env'
      ? { ...options, 'cascade-layers': true }
      : options;
}

module.exports = {
  ...sharedConfig,
  plugins: {
    ...plugins,
    cssnano: {
      preset: 'lite',
    },
  },
};
