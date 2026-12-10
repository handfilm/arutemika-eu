import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

const rootFiles = ['index.html', 'style.css', 'script.js, marketplace-b2b.js', 'CNAME'];
for (const file of rootFiles) {
  const src = path.join(rootDir, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(distDir, file));
  }
}

for (const entry of fs.readdirSync(rootDir, { withFileTypes: true })) {
  if (entry.isFile() && /\.(jpe?g|png|webp|svg|ico)$/i.test(entry.name)) {
    fs.copyFileSync(path.join(rootDir, entry.name), path.join(distDir, entry.name));
  }
}

const imagesSrc = path.join(rootDir, 'images');
if (fs.existsSync(imagesSrc)) {
  fs.cpSync(imagesSrc, path.join(distDir, 'images'), { recursive: true });
}

const publicSrc = path.join(rootDir, 'public');
if (fs.existsSync(publicSrc)) {
  fs.cpSync(publicSrc, distDir, { recursive: true });
}

const exportJsonPath = path.join(distDir, 'export-catalog.json');
if (!fs.existsSync(exportJsonPath)) {
  throw new Error('Build failed: dist/export-catalog.json was not generated.');
}
const parsed = JSON.parse(fs.readFileSync(exportJsonPath, 'utf8'));
console.log(`Build complete: dist/ assembled with ${parsed.items?.length ?? 0} exported leather items.`);
