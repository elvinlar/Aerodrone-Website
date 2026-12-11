const fs = require('node:fs');
const path = require('node:path');

const projectRoot = __dirname;
const outputRoot = path.join(projectRoot, 'dist');
const siteFiles = [
  'index.html',
  'drones.html',
  'services.html',
  'contact.html',
  'robots.txt',
  'sitemap.xml',
  'styles.css',
  'image-viewer.js',
  'site-interactions.js',
  'drone-spec-viewer.js',
];
const maxAssetBytes = 25 * 1024 * 1024;

fs.rmSync(outputRoot, { recursive: true, force: true });
fs.mkdirSync(outputRoot, { recursive: true });

for (const file of siteFiles) {
  fs.copyFileSync(path.join(projectRoot, file), path.join(outputRoot, file));
}

const sourceAssets = path.join(projectRoot, 'assets');
const outputAssets = path.join(outputRoot, 'assets');
fs.cpSync(sourceAssets, outputAssets, {
  recursive: true,
  filter(sourcePath) {
    const stat = fs.statSync(sourcePath);
    return !stat.isFile() || stat.size <= maxAssetBytes;
  },
});

console.log(`Website files prepared in ${path.relative(projectRoot, outputRoot)}.`);
