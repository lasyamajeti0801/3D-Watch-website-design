import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const publicAssets = path.join(root, 'public', 'assets');

const expectedFrames = {
  clip1: 96,
  clip2: 120,
  clip3: 120,
};

let totalFrames = 0;
let errors = 0;

for (const [clip, expected] of Object.entries(expectedFrames)) {
  const dir = path.join(publicAssets, 'frames', clip);
  if (!fs.existsSync(dir)) {
    console.error(`Missing directory: ${dir}`);
    errors++;
    continue;
  }
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.webp'));
  totalFrames += files.length;
  if (files.length !== expected) {
    console.error(`Expected ${expected} frames in ${clip}, found ${files.length}`);
    errors++;
  } else {
    console.log(`OK ${clip}: ${files.length} WebP frames`);
  }
}

for (const img of ['k1.webp', 'k2.webp', 'k3.webp', 'k4.webp', 'k1.png', 'k2.png', 'k3.png', 'k4.png']) {
  const p = path.join(publicAssets, 'images', img);
  if (!fs.existsSync(p)) {
    console.error(`Missing image: ${p}`);
    errors++;
  }
}

for (const vid of ['clip1.mp4', 'clip2.mp4', 'clip3.mp4', 'clip1-loop.mp4', 'clip2-loop.mp4', 'clip3-loop.mp4']) {
  const p = path.join(publicAssets, 'videos', vid);
  if (!fs.existsSync(p)) {
    console.error(`Missing video: ${p}`);
    errors++;
  }
}

console.log(`Total verified animation frames: ${totalFrames}`);
if (errors > 0) {
  process.exit(1);
}
