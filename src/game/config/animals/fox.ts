export type AnimalConfig = {
  id: string;
  displayName: string;
  moveSpeed: number;
  jumpVelocity: number;
  groundAcceleration: number;
  airAcceleration: number;
  groundDrag: number;
  airDrag: number;
  maxFallSpeed: number;
  bodySize: {
    width: number;
    height: number;
    offsetX: number;
    offsetY: number;
  };
  animation: {
    idleKey: string;
    runKey: string;
  };
};

export const foxConfig: AnimalConfig = {
  id: 'fox',
  displayName: 'Fox',
  moveSpeed: 180,
  jumpVelocity: -760,
  groundAcceleration: 1800,
  airAcceleration: 1100,
  groundDrag: 1800,
  airDrag: 160,
  maxFallSpeed: 520,
  bodySize: {
    width: 18,
    height: 24,
    offsetX: 7,
    offsetY: 8,
  },
  animation: {
    idleKey: 'animal.fox.idle',
    runKey: 'animal.fox.run',
  },
};
