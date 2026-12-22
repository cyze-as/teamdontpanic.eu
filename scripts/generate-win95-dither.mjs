import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const WIN95_LEVELS = [0, 85, 170, 255];
const WIN95_SPREAD = 255 / (WIN95_LEVELS.length - 1);

const FAX_INK = [24, 24, 20];
const FAX_PAPER = [246, 244, 236];

const CRT_PALETTE = [
  [4, 10, 5],
  [14, 77, 30],
  [34, 181, 72],
  [122, 255, 154],
];

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

const jobs = [
  { dir: 'public/images/crap', base: 'vibe-ops-war-room', width: 480, height: 270 },
  { dir: 'public/images/crap', base: 'brussels-transit-ux', width: 480, height: 270 },
  { dir: 'public/images/crap', base: 'eu-compliance-shutters', width: 480, height: 270 },
  { dir: 'public/images/team', base: 'dieter-vibe-schmidt', width: 280, height: 280 },
  { dir: 'public/images/team', base: 'chantal-de-vries', width: 280, height: 280 },
  { dir: 'public/images/team', base: 'sven-ole-lindqvist', width: 280, height: 280 },
  { dir: 'public/images/team', base: 'clippy-9000', width: 280, height: 280 },
];

function clampByte(value) {
  return Math.max(0, Math.min(255, value));
}

function quantizeNearest(value, levels) {
  let nearest = levels[0];
  let bestDist = Math.abs(value - nearest);
  for (let i = 1; i < levels.length; i++) {
    const dist = Math.abs(value - levels[i]);
    if (dist < bestDist) {
      bestDist = dist;
      nearest = levels[i];
    }
  }
  return nearest;
}

for (const job of jobs) {
  const dirPath = resolve(rootDir, job.dir);
  const srcPath = resolve(dirPath, `${job.base}.jpg`);
  if (!existsSync(srcPath)) {
    throw new Error(`Missing source image: ${srcPath}`);
  }

  const { data, info } = await sharp(srcPath)
    .resize(job.width, job.height, { fit: 'cover' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const win95Out = Buffer.allocUnsafe(info.width * info.height * 3);
  const faxOut = Buffer.allocUnsafe(info.width * info.height * 3);
  const crtOut = Buffer.allocUnsafe(info.width * info.height * 3);

  for (let y = 0; y < info.height; y++) {
    const row = BAYER_4X4[y % 4];
    for (let x = 0; x < info.width; x++) {
      const bayerNorm = row[x % 4] / 16 - 0.5;
      const idx = (y * info.width + x) * 3;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      const win95Offset = bayerNorm * WIN95_SPREAD;
      win95Out[idx] = quantizeNearest(clampByte(r + win95Offset), WIN95_LEVELS);
      win95Out[idx + 1] = quantizeNearest(clampByte(g + win95Offset), WIN95_LEVELS);
      win95Out[idx + 2] = quantizeNearest(clampByte(b + win95Offset), WIN95_LEVELS);

      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const faxContrasted = clampByte((lum - 128) * 1.25 + 132);
      const faxColor = faxContrasted + bayerNorm * 200 >= 128 ? FAX_PAPER : FAX_INK;
      faxOut[idx] = faxColor[0];
      faxOut[idx + 1] = faxColor[1];
      faxOut[idx + 2] = faxColor[2];

      const crtAdjusted = clampByte(lum + bayerNorm * 85);
      const crtIdx = Math.min(3, Math.floor((crtAdjusted / 256) * 4));
      const crtColor = CRT_PALETTE[crtIdx];
      crtOut[idx] = crtColor[0];
      crtOut[idx + 1] = crtColor[1];
      crtOut[idx + 2] = crtColor[2];
    }
  }

  await sharp(win95Out, { raw: { width: info.width, height: info.height, channels: 3 } })
    .png({ palette: true, colours: 64, compressionLevel: 9 })
    .toFile(resolve(dirPath, `${job.base}-win95.png`));

  await sharp(faxOut, { raw: { width: info.width, height: info.height, channels: 3 } })
    .png({ palette: true, colours: 2, compressionLevel: 9 })
    .toFile(resolve(dirPath, `${job.base}-fax.png`));

  await sharp(crtOut, { raw: { width: info.width, height: info.height, channels: 3 } })
    .png({ palette: true, colours: 4, compressionLevel: 9 })
    .toFile(resolve(dirPath, `${job.base}-crt.png`));

  console.log(`Generated ${job.dir}/${job.base}-{win95,fax,crt}.png (${info.width}x${info.height})`);
}
