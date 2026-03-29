export type PatrolStepInput = {
  currentX: number;
  velocityX: number;
  minX: number;
  maxX: number;
  deltaMs: number;
};

export type PatrolStepResult = {
  x: number;
  velocityX: number;
};

export function advancePatrolStep(input: PatrolStepInput): PatrolStepResult {
  const deltaSeconds = input.deltaMs / 1000;
  const nextX = input.currentX + input.velocityX * deltaSeconds;

  if (nextX <= input.minX) {
    return {
      x: input.minX,
      velocityX: Math.abs(input.velocityX),
    };
  }

  if (nextX >= input.maxX) {
    return {
      x: input.maxX,
      velocityX: -Math.abs(input.velocityX),
    };
  }

  return {
    x: nextX,
    velocityX: input.velocityX,
  };
}
