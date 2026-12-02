const prettier = 'pnpm -w exec prettier --write --ignore-unknown';
const eslint = 'pnpm exec eslint --fix --no-warn-ignored';

export const packageTasks = {
  '*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}': [eslint, prettier],
  '!(*.{js,jsx,mjs,cjs,ts,tsx,mts,cts})': prettier
};

export const rootTasks = { '*': prettier };
