const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = path.join(__dirname, '../frameCoffeMatcha');
const outputDir = path.join(__dirname, '../public/sequence');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function convert() {
  console.log('Starting conversion of 232 JPEGs into 120 WebPs...');
  let successCount = 0;

  for (let i = 1; i <= 120; i++) {
    const originalIndex = Math.round(1 + ((i - 1) * (232 - 1)) / (120 - 1));
    const paddedOriginal = String(originalIndex).padStart(3, '0');
    const inputPath = path.join(inputDir, `ezgif-frame-${paddedOriginal}.jpg`);
    const outputPath = path.join(outputDir, `frame_${i}.webp`);

    if (!fs.existsSync(inputPath)) {
      console.warn(`Warning: File not found: ${inputPath}`);
      continue;
    }

    try {
      await sharp(inputPath)
        .webp({ quality: 80, effort: 4 }) // Effort 4 balances speed and compression
        .toFile(outputPath);
      
      successCount++;
      if (i % 10 === 0 || i === 120 || i === 1) {
        console.log(`Frame ${i}/120 converted (mapped from original frame ${originalIndex})`);
      }
    } catch (err) {
      console.error(`Error converting frame ${i}:`, err);
    }
  }
  console.log(`Conversion complete! Successfuly created ${successCount} WebP frames in ${outputDir}`);
}

convert();
