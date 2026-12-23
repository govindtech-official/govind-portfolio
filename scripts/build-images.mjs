// Makes the portrait sizes the site uses from pic.png, the cut-out photo in the project folder.
import sharp from 'sharp';

for (const width of [420, 720, 1254]) {
  await sharp('pic.png').resize({ width }).webp({ quality: 88 }).toFile(`public/assets/portrait-${width}.webp`);
}
console.log('Portraits are ready.');
