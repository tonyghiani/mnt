export default {
  'package.json': 'pnpm exec sort-package-json',
  '*.{js,ts,tsx}': ['pnpm exec oxlint', 'pnpm exec eslint --fix'],
  '*.{js,ts,tsx,md}': 'pnpm exec prettier --write --ignore-unknown'
};
