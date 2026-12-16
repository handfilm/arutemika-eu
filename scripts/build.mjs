import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

const excludedRootFiles = new Set([
  'package.json',
  'package-lock.json',
  'metadata.json',
  'vercel.json',
  'server.js',
  'bun.lock'
]);

// Copy core HTML, CNAME, and all runtime JS / CSS assets from root
const requiredRootFiles = ['index.html', 'style.css', 'script.js', 'marketplace-b2b.js', 'CNAME'];
for (const file of requiredRootFiles) {
  const src = path.join(rootDir, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(distDir, file));
  }
}

for (const entry of fs.readdirSync(rootDir, { withFileTypes: true })) {
  if (!entry.isFile() || excludedRootFiles.has(entry.name)) continue;
  if (/\.(css|js|jpe?g|png|webp|gif|svg|ico|woff2?|ttf|json|txt|xml|webmanifest)$/i.test(entry.name)) {
    fs.copyFileSync(path.join(rootDir, entry.name), path.join(distDir, entry.name));
  }
}

// Copy images directory recursively
const imagesSrc = path.join(rootDir, 'images');
if (fs.existsSync(imagesSrc)) {
  fs.cpSync(imagesSrc, path.join(distDir, 'images'), { recursive: true });
}

// Copy public/ directory contents (including _headers and export-catalog.json) to dist root
const publicSrc = path.join(rootDir, 'public');
if (fs.existsSync(publicSrc)) {
  fs.cpSync(publicSrc, distDir, { recursive: true });
}

// Fallback copy of root _headers if present and not already copied from public/
const rootHeaders = path.join(rootDir, '_headers');
const distHeadersPath = path.join(distDir, '_headers');
if (!fs.existsSync(distHeadersPath) && fs.existsSync(rootHeaders)) {
  fs.copyFileSync(rootHeaders, distHeadersPath);
}

// Verify critical runtime assets in dist/
const requiredDistFiles = [
  'index.html',
  'style.css',
  'script.js',
  'marketplace-b2b.js',
  '_headers',
  'export-catalog.json'
];
for (const reqFile of requiredDistFiles) {
  const fullPath = path.join(distDir, reqFile);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Build failed: required asset dist/${reqFile} is missing.`);
  }
}

// Verify _headers sets explicit JavaScript Content-Type
const headersContent = fs.readFileSync(distHeadersPath, 'utf8');
if (!headersContent.includes('/*.js') || !headersContent.includes('Content-Type: application/javascript; charset=utf-8')) {
  throw new Error('Build failed: dist/_headers must explicitly set Content-Type: application/javascript; charset=utf-8 for /*.js.');
}

// Verify export-catalog.json and all referenced local image assets exist in dist/
const parsed = JSON.parse(fs.readFileSync(path.join(distDir, 'export-catalog.json'), 'utf8'));
const items = parsed.items || [];
for (const item of items) {
  const rawImg = item.imageUrl || item.image || '';
  if (!rawImg) continue;
  const relImg = rawImg.replace(/^https:\/\/arutemika\.com\//i, '').replace(/^\//, '');
  if (!fs.existsSync(path.join(distDir, relImg))) {
    throw new Error(`Build failed: referenced catalog image dist/${relImg} is missing.`);
  }
}

console.log(`Build complete: dist/ assembled with ${items.length} exported leather items, JS/CSS runtime assets, and _headers.`);
