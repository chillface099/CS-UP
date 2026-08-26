import sharp from 'sharp';
import fs from 'fs';

async function processBackground() {
  const file = fs.existsSync('Assets/bACKGORUND.jpg')
    ? 'Assets/bACKGORUND.jpg'
    : (fs.existsSync('Assets/bACKGROUNFD.jpg') ? 'Assets/bACKGROUNFD.jpg' : 'Assets/Background.jpg');
    
  console.log(`Processing blurred dark background from ${file}...`);
  
  const { data, info } = await sharp(file)
    .resize(2560, 1440, { fit: 'cover' })
    .blur(5) // Smooth atmospheric blur
    .grayscale()
    .negate()
    .normalize()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const pixelCount = info.width * info.height;
  const outBuffer = Buffer.alloc(pixelCount * 3);

  // Ultra-Dark Stealth Midnight Purple Palette
  // Base dark: #030105
  // Creases/Folds: #0a0312
  // Peak subtle ridges: #150622
  for (let i = 0; i < pixelCount; i++) {
    const val = data[i] / 255;
    const intensity = Math.pow(val, 1.6);
    
    const r = Math.min(255, Math.round(3 + intensity * 19 + Math.pow(intensity, 2) * 6));
    const g = Math.min(255, Math.round(1 + intensity * 6 + Math.pow(intensity, 2) * 2));
    const b = Math.min(255, Math.round(5 + intensity * 31 + Math.pow(intensity, 2) * 10));

    outBuffer[i * 3 + 0] = r;
    outBuffer[i * 3 + 1] = g;
    outBuffer[i * 3 + 2] = b;
  }

  await sharp(outBuffer, {
    raw: {
      width: info.width,
      height: info.height,
      channels: 3
    }
  })
  .jpeg({ quality: 92 })
  .toFile('public/background.jpg');

  console.log('Successfully saved blurred dark purple background to public/background.jpg!');
}

processBackground();
