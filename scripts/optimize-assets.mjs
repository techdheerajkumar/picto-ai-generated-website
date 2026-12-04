// Turns the heavy original Figma exports in assets-src/ into light web files
// in public/assets/. Run with: npm run optimize-assets
import sharp from 'sharp';

const SRC = 'assets-src';
const OUT = 'public/assets';

// Blurred background blobs: an SVG blur of 300px+ is very expensive for the
// browser to paint while scrolling. Rendered at 1/8 scale, a blur looks the
// same when CSS scales it back up, and costs almost nothing.
const BLOB_SCALE = 1 / 8;
for (const name of ['bg', 'ellipse-4', 'ellipse-5']) {
  await sharp(`${SRC}/${name}.svg`, { density: 72 * BLOB_SCALE })
    .webp({ quality: 80 })
    .toFile(`${OUT}/${name}.webp`);
}

// Portraits: originals are 4096px wide but are shown about 1050px (hero) and
// 870px (about) wide. Keep 2x of that for high-resolution screens.
const PHOTOS = { hero: 2100, about: 1800 };
for (const [name, width] of Object.entries(PHOTOS)) {
  await sharp(`${SRC}/${name}.png`).resize({ width }).webp({ quality: 82 }).toFile(`${OUT}/${name}.webp`);
}

console.log('Assets optimized.');
