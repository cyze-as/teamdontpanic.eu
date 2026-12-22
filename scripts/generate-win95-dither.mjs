import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const crapDir = resolve(rootDir, 'public/images/crap');

const WIDTH = 480;
const HEIGHT = 270;
const LEVELS = [0, 85, 170, 255];
const SPREAD = 255 / (LEVELS.length - 1);

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

const files = [
  { src: 'vibe-ops-war-room.jpg', dest: 'vibe-ops-war-room-win95.png' },
  { src: 'brussels-transit-ux.jpg', dest: 'brussels-transit-ux-win95.png' },
  { src: 'eu-compliance-shutters.jpg', dest: 'eu-compliance-shutters-win95.png' },
];

function quantize(value) {
  let nearest = LEVELS[0];
  let bestDist = Math.abs(value - nearest);
  for (let i = 1; i < LEVELS.length; i++) {
    const dist = Math.abs(value - LEVELS[i]);
    if (dist < bestDist) {
      bestDist = dist;
      nearest = LEVELS[i];
    }
  }
  return nearest;
}

for (const file of files) {
  const srcPath = resolve(crapDir, file.src);
  const destPath = resolve(crapDir, file.dest);
  if (!existsSync(srcPath)) {
    throw new Error(`Missing source image: ${srcPath}`);
  }

  const { data, info } = await sharp(srcPath)
    .resize(WIDTH, HEIGHT, { fit: 'cover' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const out = Buffer.allocUnsafe(info.width * info.height * 3);

  for (let y = 0; y < info.height; y++) {
    const row = BAYER_4X4[y % 4];
    for (let x = 0; x < info.width; x++) {
      const offset = (row[x % 4] / 16 - 0.5) * SPREAD;
      const idx = (y * info.width + x) * 3;
      out[idx] = quantize(Math.max(0, Math.min(255, data[idx] + offset)));
      out[idx + 1] = quantize(Math.max(0, Math.min(255, data[idx + 1] + offset)));
      out[idx + 2] = quantize(Math.max(0, Math.min(255, data[idx + 2] + offset)));
    }
  }

  await sharp(out, {
    raw: { width: info.width, height: info.height, channels: 3 },
  })
    .png({ palette: true, colours: 64, compressionLevel: 9 })
    .toFile(destPath);

  console.log(`Generated ${file.dest} (${info.width}x${info.height}, 64-color Bayer 4x4)`);
}
