import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const targetDir = resolve(rootDir, 'public/vendor');

const assets = [
  {
    src: 'node_modules/jquery/dist/jquery.min.js',
    dest: 'jquery-3.4.1.min.js',
  },
  {
    src: 'node_modules/lodash/lodash.min.js',
    dest: 'lodash-4.17.15.min.js',
  },
  {
    src: 'node_modules/moment/min/moment.min.js',
    dest: 'moment-2.29.1.min.js',
  },
];

mkdirSync(targetDir, { recursive: true });

for (const asset of assets) {
  const srcPath = resolve(rootDir, asset.src);
  const destPath = resolve(targetDir, asset.dest);

  if (!existsSync(srcPath)) {
    throw new Error(`Missing vendor asset: ${srcPath}`);
  }

  copyFileSync(srcPath, destPath);
  console.log(`Synced vendor/${asset.dest}`);
}
