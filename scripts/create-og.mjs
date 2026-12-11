import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';
const { person } = JSON.parse(await readFile('src/data/content.json', 'utf8'));
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><radialGradient id="halo"><stop stop-color="#244b89" stop-opacity=".7"/><stop offset="1" stop-color="#0a0f1e" stop-opacity="0"/></radialGradient></defs><rect width="1200" height="630" fill="#0a0f1e"/><circle cx="940" cy="330" r="300" fill="url(#halo)"/><circle cx="940" cy="330" r="240" fill="none" stroke="#bbd6ff" stroke-opacity=".15"/><text x="65" y="247" fill="#f8fafc" font-family="Georgia,serif" font-size="77">${person.name}.</text><text x="67" y="312" fill="#bbd6ff" font-family="Arial,sans-serif" font-size="21">Full-Stack Developer · Project Manager</text><text x="67" y="350" fill="#bbd6ff" font-family="Arial,sans-serif" font-size="21">Generative AI</text><path d="M65 413h575" stroke="#ffffff" stroke-opacity=".15"/><text x="65" y="470" fill="#f5f2eb" font-family="Georgia,serif" font-size="31">From concept to code,</text><text x="65" y="513" fill="#bbd6ff" font-family="Georgia,serif" font-style="italic" font-size="31">and strategy to execution.</text><text x="65" y="588" fill="#a3aec2" font-family="Arial,sans-serif" font-size="13">ERODE, TAMIL NADU, INDIA</text></svg>`;
const portrait = await sharp('public/images/sowndharya-hero.webp')
  .resize({ height: 570 })
  .png()
  .toBuffer();
const logo = await sharp('public/brand/ss-dark.svg').resize(100, 79).png().toBuffer();
await sharp(Buffer.from(svg))
  .composite([
    { input: portrait, left: 742, top: 60 },
    { input: logo, left: 620, top: 45 },
  ])
  .png()
  .toFile('public/og.png');
console.log('Created public/og.png');
