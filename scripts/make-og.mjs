/** Draws public/og*.png (1200×630), the pictures shown when a page is shared. Run: node scripts/make-og.mjs */
import sharp from 'sharp';
import { readFileSync } from 'node:fs';

const mark = readFileSync('src/assets/litenly-mark.png').toString('base64');
const draw = (devices) => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#2c176b"/><stop offset="0.55" stop-color="#4a25bd"/><stop offset="1" stop-color="#5f33e1"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <image href="data:image/png;base64,${mark}" x="96" y="170" width="200" height="200"/>
  <text x="350" y="262" font-family="Helvetica Neue, Arial, sans-serif" font-size="96" font-weight="800" fill="#ffffff">Litenly</text>
  <text x="352" y="330" font-family="Helvetica Neue, Arial, sans-serif" font-size="40" fill="#e6e2f7">Photo, video and PDF compressor</text>
  <text x="352" y="382" font-family="Helvetica Neue, Arial, sans-serif" font-size="32" fill="#f2b391">Set the size in KB or MB. ${devices}.</text>
</svg>`;
// One picture for the combined pages and one for each platform's own pages.
for (const [file, devices] of [['og.png', 'iPhone and HarmonyOS'], ['og-ios.png', 'For iPhone'], ['og-harmonyos.png', 'For HarmonyOS']]) {
  await sharp(Buffer.from(draw(devices))).png({ compressionLevel: 9 }).toFile(`public/${file}`);
  console.log(`public/${file} written`);
}
