import fs from 'fs';

const buf = fs.readFileSync('f:/CS-UP/Assets/CSup Logo.ico');
const dibOffset = buf.readUInt32LE(18);
const width = 32;
const height = 13;
const pixelOffset = dibOffset + 40;

const pixels = [];
for (let y = 0; y < height; y++) {
  const row = [];
  const actualY = height - 1 - y;
  for (let x = 0; x < width; x++) {
    const idx = pixelOffset + (actualY * width + x) * 4;
    const b = buf[idx];
    const g = buf[idx + 1];
    const r = buf[idx + 2];
    const a = buf[idx + 3];
    row.push({ r, g, b, a });
  }
  pixels.push(row);
}

let rects = '';
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const p = pixels[y][x];
    if (p.a > 10) {
      const hex = '#' + ((1 << 24) + (p.r << 16) + (p.g << 8) + p.b).toString(16).slice(1);
      const op = p.a < 250 ? ` opacity="${(p.a / 255).toFixed(2)}"` : '';
      rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${hex}"${op}/>`;
    }
  }
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 13" shape-rendering="crispEdges">${rects}</svg>`;
fs.writeFileSync('f:/CS-UP/public/logo.svg', svg);
console.log('Successfully generated razor-sharp vector public/logo.svg!');
