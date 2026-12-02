/**
 * Genera los recursos estáticos derivados del logo y la fotografía:
 *   - public/favicon-32x32.png
 *   - public/apple-touch-icon.png
 *   - public/og-image.jpg (1200 × 630)
 *
 * Uso: node scripts/generate-assets.mjs
 */
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');
const faviconSvg = await readFile(path.join(publicDir, 'favicon.svg'));

await sharp(faviconSvg).resize(32, 32).png().toFile(path.join(publicDir, 'favicon-32x32.png'));
await sharp(faviconSvg).resize(180, 180).png().toFile(path.join(publicDir, 'apple-touch-icon.png'));

const photo = path.join(root, 'src/assets/images/taller-reparacion.png');
const base = await sharp(photo)
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .modulate({ brightness: 0.82 })
  .toBuffer();

const overlay = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="shade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#080d18" stop-opacity="0.96"/>
      <stop offset="0.46" stop-color="#080d18" stop-opacity="0.86"/>
      <stop offset="0.78" stop-color="#080d18" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#080d18" stop-opacity="0.05"/>
    </linearGradient>
    <linearGradient id="brand" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#A855F7"/>
      <stop offset="0.5" stop-color="#7C3AED"/>
      <stop offset="1" stop-color="#3B82F6"/>
    </linearGradient>
  </defs>

  <rect width="1200" height="630" fill="url(#shade)"/>

  <g transform="translate(80 92) skewX(-20)">
    <rect width="18" height="40" rx="5" fill="#8B20D9"/>
    <rect x="23" width="18" height="40" rx="5" fill="#2563EB"/>
  </g>
  <text x="152" y="127" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="38" font-weight="700" font-style="italic" fill="#FFFFFF" letter-spacing="-1.6">MR SmartPhone</text>
  <text x="154" y="146" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="11" font-weight="600" fill="#AEB6C4" letter-spacing="4.4">TECNOLOGÍA A TU ALCANCE</text>

  <text x="78" y="288" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="62" font-weight="700" fill="#FFFFFF" letter-spacing="-2.6">Tu celular en</text>
  <text x="78" y="358" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="62" font-weight="700" fill="url(#brand)" letter-spacing="-2.6">manos expertas.</text>

  <text x="80" y="420" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="21" font-weight="400" fill="#C6CBD5">Reparación, diagnóstico y mantenimiento profesional.</text>

  <rect x="80" y="470" width="72" height="3" rx="1.5" fill="url(#brand)"/>

  <text x="80" y="524" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="16" font-weight="600" fill="#FFFFFF">Android</text>
  <circle cx="164" cy="518" r="3" fill="#7C3AED"/>
  <text x="180" y="524" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="16" font-weight="600" fill="#FFFFFF">iPhone</text>
  <circle cx="247" cy="518" r="3" fill="#3B82F6"/>
  <text x="263" y="524" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="16" font-weight="600" fill="#FFFFFF">Diagnóstico profesional</text>
</svg>`;

await sharp(base)
  .composite([{ input: Buffer.from(overlay) }])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(path.join(publicDir, 'og-image.jpg'));

console.log('Recursos generados: favicon-32x32.png, apple-touch-icon.png, og-image.jpg');
