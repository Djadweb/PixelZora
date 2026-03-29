import { describe, expect, it } from 'vitest';
import { advancePatrolStep } from '../../src/game/utils/hazards';

describe('advancePatrolStep', () => {
  it('moves normally while inside the patrol range', () => {
    expect(
      advancePatrolStep({
        currentX: 100,
        velocityX: 120,
        minX: 80,
        maxX: 160,
        deltaMs: 100,
      })
    ).toEqual({
      x: 112,
      velocityX: 120,
    });
  });

  it('clamps and reverses when the mover reaches the right edge', () => {
    expect(
      advancePatrolStep({
        currentX: 154,
        velocityX: 120,
        minX: 80,
        maxX: 160,
        deltaMs: 100,
      })
    ).toEqual({
      x: 160,
      velocityX: -120,
    });
  });

  it('clamps and reverses when the mover reaches the left edge', () => {
    expect(
      advancePatrolStep({
        currentX: 86,
        velocityX: -120,
        minX: 80,
        maxX: 160,
        deltaMs: 100,
      })
    ).toEqual({
      x: 80,
      velocityX: 120,
    });
  });
});
