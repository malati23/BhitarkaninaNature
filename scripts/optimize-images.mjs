import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const RAW_DIR = path.resolve('src/assets/raw');
const OUT_DIR = path.resolve('public/images/optimized');
const WIDTHS = [640, 1280, 1920];

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function isUpToDate(srcPath, outFiles) {
  try {
    const srcStat = await fs.stat(srcPath);
    for (const outPath of outFiles) {
      const outStat = await fs.stat(outPath);
      if (outStat.mtimeMs < srcStat.mtimeMs) return false;
    }
    return true;
  } catch {
    return false;
  }
}

async function optimizeImage(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (!['.png', '.jpg', '.jpeg', '.webp'].includes(ext)) return;

  const baseName = path.basename(filePath, ext);
  const expectedOutputs = [
    ...WIDTHS.map((w) => path.join(OUT_DIR, `${baseName}-${w}.avif`)),
    ...WIDTHS.map((w) => path.join(OUT_DIR, `${baseName}-${w}.webp`)),
    path.join(OUT_DIR, `${baseName}-1280.jpg`),
  ];

  if (await isUpToDate(filePath, expectedOutputs)) {
    return;
  }

  const metadata = await sharp(filePath).metadata();
  console.log(`Optimizing ${baseName} (${metadata.width}x${metadata.height})...`);

  for (const width of WIDTHS) {
    const targetWidth = metadata.width && metadata.width < width ? metadata.width : width;
    const pipeline = sharp(filePath).resize({
      width: targetWidth,
      withoutEnlargement: true,
    });

    await pipeline
      .clone()
      .avif({ quality: 64, effort: 4 })
      .toFile(path.join(OUT_DIR, `${baseName}-${width}.avif`));

    await pipeline
      .clone()
      .webp({ quality: 82 })
      .toFile(path.join(OUT_DIR, `${baseName}-${width}.webp`));

    if (width === 1280) {
      await pipeline
        .clone()
        .jpeg({ quality: 84, mozjpeg: true })
        .toFile(path.join(OUT_DIR, `${baseName}-${width}.jpg`));
    }
  }
}

async function main() {
  await ensureDir(RAW_DIR);
  await ensureDir(OUT_DIR);

  const entries = await fs.readdir(RAW_DIR);
  if (entries.length === 0) {
    console.log('No raw images found in src/assets/raw.');
    return;
  }

  for (const entry of entries) {
    await optimizeImage(path.join(RAW_DIR, entry));
  }

  console.log('Image optimization complete -> public/images/optimized');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
