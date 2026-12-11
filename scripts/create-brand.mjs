import { readFile, writeFile, mkdir } from 'node:fs/promises';
const brand = JSON.parse(await readFile('src/data/brand.json', 'utf8'));
await mkdir('public/brand', { recursive: true });
function svg(ink, accent, animated = false, background = false) {
  const style = animated
    ? `<style>.letter{stroke-dasharray:1;animation:draw 1.2s ease both}.letter:nth-of-type(2){animation-delay:.12s}.letter:nth-of-type(3){animation-delay:.24s}@keyframes draw{from{stroke-dashoffset:1;opacity:.2}to{stroke-dashoffset:0;opacity:1}}@media(prefers-reduced-motion:reduce){.letter{animation:none}}</style>`
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${brand.viewBox}" role="img" aria-labelledby="title"><title id="title">SS — Sowndharya S monogram — Design, Develop, Lead</title>${style}${background ? '<rect width="96" height="88" rx="19" fill="#0a0f1e"/>' : ''}<path d="${brand.frame}" fill="none" stroke="${accent}" stroke-width="1.6" opacity=".6"/><g fill="none" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">${brand.paths.map((p) => `<path class="letter" pathLength="1" d="${p.d}" stroke="${p.accent ? accent : ink}"/>`).join('')}</g></svg>`;
}
for (const [name, ink, accent, animated] of [
  ['ss-primary', '#14213d', '#397bff', false],
  ['ss-compact', '#14213d', '#397bff', false],
  ['ss-light', '#14213d', '#2457ae', false],
  ['ss-dark', '#f5f2eb', '#79a5ff', false],
  ['ss-monochrome', '#14213d', '#14213d', false],
  ['ss-animated', '#14213d', '#397bff', true],
])
  await writeFile(`public/brand/${name}.svg`, svg(ink, accent, animated));
await writeFile('public/icon.svg', svg('#f5f2eb', '#79a5ff', false, true));
console.log('Created six SS brand variants and favicon.');
