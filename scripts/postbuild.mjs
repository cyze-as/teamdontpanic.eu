import { copyFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const htaccessSrc = resolve(rootDir, 'public/.htaccess');
const htaccessDest = resolve(rootDir, 'dist/.htaccess');

if (!existsSync(htaccessSrc)) {
  throw new Error(`Missing source file: ${htaccessSrc}`);
}

copyFileSync(htaccessSrc, htaccessDest);
console.log('Copied public/.htaccess -> dist/.htaccess');

const requiredFiles = [
  'dist/index.html',
  'dist/legal.html',
  'dist/404.html',
  'dist/robots.txt',
  'dist/.htaccess',
  'dist/vendor/jquery-3.4.1.min.js',
  'dist/vendor/lodash-4.17.15.min.js',
  'dist/vendor/moment-2.29.1.min.js',
  'dist/images/crap/vibe-ops-war-room-win95.png',
  'dist/images/crap/brussels-transit-ux-win95.png',
  'dist/images/crap/eu-compliance-shutters-win95.png',
];

for (const relPath of requiredFiles) {
  const fullPath = resolve(rootDir, relPath);
  if (!existsSync(fullPath)) {
    throw new Error(`Postbuild check failed — missing required artifact: ${relPath}`);
  }
}

console.log('Postbuild artifact verification passed.');
