import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const products = JSON.parse(readFileSync(join(root, 'public', 'data', 'products.json'), 'utf-8'));
const imagesDir = join(root, 'public', 'images');

mkdirSync(imagesDir, { recursive: true });

const hues = [210, 160, 30, 280, 350];

function svg(width, height, hue, label) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="hsl(${hue}, 55%, 45%)"/>
      <stop offset="100%" stop-color="hsl(${(hue + 40) % 360}, 60%, 35%)"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="white" font-family="system-ui,sans-serif" font-size="${Math.round(width * 0.08)}">${label}</text>
</svg>`;
}

for (const product of products) {
  const hue = hues[Number(product.id) % hues.length];
  const short = product.title.slice(0, 12);
  writeFileSync(join(imagesDir, `prod-${product.id}-400.svg`), svg(400, 300, hue, short));
  writeFileSync(join(imagesDir, `prod-${product.id}-800.svg`), svg(800, 600, hue, short));
}

console.log(`Generated images for ${products.length} products.`);
