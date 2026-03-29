import { foxConfig } from '../config/animals/fox';

export const animals = {
  fox: foxConfig,
} as const;

export type AnimalId = keyof typeof animals;
