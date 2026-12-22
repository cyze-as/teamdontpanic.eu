import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const htaccessCopies = [
  { src: 'public/.htaccess', dest: 'dist/.htaccess' },
  { src: 'public/backups/.htaccess', dest: 'dist/backups/.htaccess' },
];

for (const copy of htaccessCopies) {
  const srcPath = resolve(rootDir, copy.src);
  const destPath = resolve(rootDir, copy.dest);
  if (!existsSync(srcPath)) {
    throw new Error(`Missing source file: ${srcPath}`);
  }
  mkdirSync(dirname(destPath), { recursive: true });
  copyFileSync(srcPath, destPath);
  console.log(`Copied ${copy.src} -> ${copy.dest}`);
}

const requiredFiles = [
  'dist/index.html',
  'dist/legal.html',
  'dist/status.html',
  'dist/404.html',
  'dist/robots.txt',
  'dist/.htaccess',
  'dist/backups/.htaccess',
  'dist/backups/definitely-not-passwords.txt',
  'dist/openapi.json',
  'dist/config.json',
  'dist/humans.txt',
  'dist/sitemap.xml',
  'dist/vendor/jquery-3.4.1.min.js',
  'dist/vendor/lodash-4.17.15.min.js',
  'dist/vendor/moment-2.29.1.min.js',
  'dist/images/crap/vibe-ops-war-room-win95.png',
  'dist/images/crap/brussels-transit-ux-win95.png',
  'dist/images/crap/eu-compliance-shutters-win95.png',
  'dist/images/crap/vibe-ops-war-room-fax.png',
  'dist/images/crap/brussels-transit-ux-fax.png',
  'dist/images/crap/eu-compliance-shutters-fax.png',
  'dist/images/crap/vibe-ops-war-room-crt.png',
  'dist/images/crap/brussels-transit-ux-crt.png',
  'dist/images/crap/eu-compliance-shutters-crt.png',
];

for (const relPath of requiredFiles) {
  const fullPath = resolve(rootDir, relPath);
  if (!existsSync(fullPath)) {
    throw new Error(`Postbuild check failed — missing required artifact: ${relPath}`);
  }
}

console.log('Postbuild artifact verification passed.');
