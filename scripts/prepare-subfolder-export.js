const fs = require('node:fs');
const path = require('node:path');

const outputDir = path.resolve(__dirname, '..', 'out');
const subfolderDir = path.join(outputDir, 'kc-garments');

if (!fs.existsSync(path.join(outputDir, 'index.html'))) {
  throw new Error('Static export is missing out/index.html');
}

fs.rmSync(subfolderDir, { recursive: true, force: true });
fs.mkdirSync(subfolderDir, { recursive: true });

for (const entry of fs.readdirSync(outputDir)) {
  if (entry === 'kc-garments') continue;
  fs.cpSync(path.join(outputDir, entry), path.join(subfolderDir, entry), {
    recursive: true,
  });
}

console.log('Created the /kc-garments/ static site in out/kc-garments/.');
