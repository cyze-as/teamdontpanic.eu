import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const explicitCopies = [
  { src: 'public/.htaccess', dest: 'dist/.htaccess' },
  { src: 'public/backups/.htaccess', dest: 'dist/backups/.htaccess' },
  { src: 'public/.well-known/ai-plugin.json', dest: 'dist/.well-known/ai-plugin.json' },
];

for (const copy of explicitCopies) {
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
  'dist/team.html',
  'dist/manifesto.html',
  'dist/blog.html',
  'dist/careers.html',
  'dist/changelog.html',
  'dist/legal.html',
  'dist/imprint.html',
  'dist/status.html',
  'dist/404.html',
  'dist/favicon.svg',
  'dist/logo.svg',
  'dist/logo-crest.svg',
  'dist/robots.txt',
  'dist/llms.txt',
  'dist/llms-full.txt',
  'dist/.htaccess',
  'dist/backups/.htaccess',
  'dist/backups/definitely-not-passwords.txt',
  'dist/backups/env.production.txt',
  'dist/.well-known/ai-plugin.json',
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
  'dist/images/team/dieter-vibe-schmidt.jpg',
  'dist/images/team/dieter-vibe-schmidt-win95.png',
  'dist/images/team/dieter-vibe-schmidt-fax.png',
  'dist/images/team/dieter-vibe-schmidt-crt.png',
  'dist/images/team/chantal-de-vries.jpg',
  'dist/images/team/chantal-de-vries-win95.png',
  'dist/images/team/chantal-de-vries-fax.png',
  'dist/images/team/chantal-de-vries-crt.png',
  'dist/images/team/sven-ole-lindqvist.jpg',
  'dist/images/team/sven-ole-lindqvist-win95.png',
  'dist/images/team/sven-ole-lindqvist-fax.png',
  'dist/images/team/sven-ole-lindqvist-crt.png',
  'dist/images/team/clippy-9000.jpg',
  'dist/images/team/clippy-9000-win95.png',
  'dist/images/team/clippy-9000-fax.png',
  'dist/images/team/clippy-9000-crt.png',
];

for (const relPath of requiredFiles) {
  const fullPath = resolve(rootDir, relPath);
  if (!existsSync(fullPath)) {
    throw new Error(`Postbuild check failed — missing required artifact: ${relPath}`);
  }
}

if (existsSync(resolve(rootDir, 'dist/.well-known/security.txt'))) {
  throw new Error('Postbuild check failed — dist/.well-known/security.txt must remain intentionally absent.');
}

console.log('Postbuild artifact verification passed.');
