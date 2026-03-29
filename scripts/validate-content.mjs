import { existsSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();

const requiredAssets = [
  'public/assets/sprites/animals/fox/idle.png',
  'public/assets/sprites/animals/fox/run.png',
];

const missing = requiredAssets.filter((relativePath) => {
  return !existsSync(path.join(root, relativePath));
});

if (missing.length > 0) {
  console.error('Missing runtime assets:');
  for (const assetPath of missing) {
    console.error(`- ${assetPath}`);
  }
  process.exit(1);
}

console.log('Content validation passed.');
