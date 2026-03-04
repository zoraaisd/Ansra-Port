// convert-to-webp.mjs
// Converts all PNG / JPG / JPEG files in src/assets to WebP
// Originals are kept; new files get the same name with .webp extension.

import sharp from 'sharp';
import { readdirSync, existsSync } from 'fs';
import { join, extname, basename } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const assetsDir = join(__dirname, 'src', 'assets');

const supported = new Set(['.png', '.jpg', '.jpeg']);

const files = readdirSync(assetsDir).filter(f => supported.has(extname(f).toLowerCase()));

console.log(`\nFound ${files.length} image(s) to convert:\n`);

for (const file of files) {
    const inputPath = join(assetsDir, file);
    const outputName = basename(file, extname(file)) + '.webp';
    const outputPath = join(assetsDir, outputName);

    try {
        await sharp(inputPath)
            .webp({ quality: 85 })
            .toFile(outputPath);

        console.log(`  ✓  ${file}  →  ${outputName}`);
    } catch (err) {
        console.error(`  ✗  ${file}  →  ${err.message}`);
    }
}

console.log('\nDone. All .webp files are in src/assets/\n');
