import { readFileSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const gameplayConfigPath = path.join(root, 'src/game/config/constants/gameplay.ts');
const foxConfigPath = path.join(root, 'src/game/config/animals/fox.ts');

const gameplayConfig = readFileSync(gameplayConfigPath, 'utf8');
const foxConfig = readFileSync(foxConfigPath, 'utf8');

const requiredGameplayTokens = [
  'BASE_GRAVITY = 1320',
  'COYOTE_TIME_MS = 120',
  'JUMP_BUFFER_MS = 120',
  'FALL_GRAVITY_MULTIPLIER = 1.65',
  'MAX_FALL_SPEED = 520',
];

const requiredFoxTokens = [
  "id: 'fox'",
  'moveSpeed: 180',
  'jumpVelocity: -760',
  'groundAcceleration: 1800',
  'airAcceleration: 1100',
];

const missingGameplayTokens = requiredGameplayTokens.filter((token) => {
  return !gameplayConfig.includes(token);
});
const missingFoxTokens = requiredFoxTokens.filter((token) => {
  return !foxConfig.includes(token);
});

if (missingGameplayTokens.length > 0 || missingFoxTokens.length > 0) {
  if (missingGameplayTokens.length > 0) {
    console.error('Gameplay constants changed or missing:');
    for (const token of missingGameplayTokens) {
      console.error(`- ${token}`);
    }
  }

  if (missingFoxTokens.length > 0) {
    console.error('Fox tuning tokens changed or missing:');
    for (const token of missingFoxTokens) {
      console.error(`- ${token}`);
    }
  }

  process.exit(1);
}

console.log('Gameplay config validation passed.');
