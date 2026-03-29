import { describe, expect, it } from 'vitest';
import {
  calculateJumpApexHeight,
  isGroundedContact,
  isWithinWindow,
  resolveHorizontalIntent,
  shouldCutJumpVelocity,
} from '../../src/game/utils/movement';
import {
  BASE_GRAVITY,
  LANDING_BLOCK_HEIGHT,
  TEST_LEVEL_GROUND_Y,
  TEST_LEVEL_LANDING_BLOCK_POSITIONS,
  TEST_LEVEL_PLATFORM_RECTS,
} from '../../src/game/config/constants/gameplay';
import { foxConfig } from '../../src/game/config/animals/fox';

describe('resolveHorizontalIntent', () => {
  it('returns neutral when no keys are pressed', () => {
    expect(
      resolveHorizontalIntent({
        leftDown: false,
        rightDown: false,
        lastLeftPressedAt: 0,
        lastRightPressedAt: 0,
      })
    ).toBe(0);
  });

  it('uses the latest pressed direction when left and right are both down', () => {
    expect(
      resolveHorizontalIntent({
        leftDown: true,
        rightDown: true,
        lastLeftPressedAt: 20,
        lastRightPressedAt: 10,
      })
    ).toBe(-1);

    expect(
      resolveHorizontalIntent({
        leftDown: true,
        rightDown: true,
        lastLeftPressedAt: 10,
        lastRightPressedAt: 20,
      })
    ).toBe(1);
  });
});

describe('isWithinWindow', () => {
  it('returns true when the timestamp is inside the window', () => {
    expect(isWithinWindow(500, 410, 120)).toBe(true);
  });

  it('returns false when the timestamp is outside the window', () => {
    expect(isWithinWindow(500, 379, 120)).toBe(false);
  });
});

describe('shouldCutJumpVelocity', () => {
  it('cuts jump only while rising and after jump release', () => {
    expect(shouldCutJumpVelocity(false, -200, false)).toBe(true);
    expect(shouldCutJumpVelocity(true, -200, false)).toBe(false);
    expect(shouldCutJumpVelocity(false, 80, false)).toBe(false);
    expect(shouldCutJumpVelocity(false, -200, true)).toBe(false);
  });
});

describe('isGroundedContact', () => {
  it('treats floor and stable wasTouching states as grounded', () => {
    expect(
      isGroundedContact({
        blockedDown: true,
        touchingDown: false,
        wasTouchingDown: false,
        verticalVelocity: 0,
      })
    ).toBe(true);

    expect(
      isGroundedContact({
        blockedDown: false,
        touchingDown: false,
        wasTouchingDown: true,
        verticalVelocity: 12,
      })
    ).toBe(true);
  });
});

describe('test course reachability', () => {
  it('keeps landable surfaces within the Fox jump apex envelope', () => {
    const jumpApexHeight = calculateJumpApexHeight(foxConfig.jumpVelocity, BASE_GRAVITY);
    const raisedPlatformTops = TEST_LEVEL_PLATFORM_RECTS.filter((rect) => rect.height === 16).map((rect) => rect.y);
    const landingBlockTops = TEST_LEVEL_LANDING_BLOCK_POSITIONS.map((block) => {
      return block.y - LANDING_BLOCK_HEIGHT / 2;
    });

    const highestRequiredRise = Math.max(
      ...[...raisedPlatformTops, ...landingBlockTops].map((surfaceTop) => TEST_LEVEL_GROUND_Y - surfaceTop)
    );

    expect(highestRequiredRise).toBeLessThanOrEqual(jumpApexHeight - 8);
  });
});
