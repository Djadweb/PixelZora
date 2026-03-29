export type HorizontalIntentInput = {
  leftDown: boolean;
  rightDown: boolean;
  lastLeftPressedAt: number;
  lastRightPressedAt: number;
};

export type GroundedContactInput = {
  blockedDown: boolean;
  touchingDown: boolean;
  wasTouchingDown: boolean;
  verticalVelocity: number;
};

export function resolveHorizontalIntent(input: HorizontalIntentInput): -1 | 0 | 1 {
  if (input.leftDown && input.rightDown) {
    if (input.lastLeftPressedAt === input.lastRightPressedAt) {
      return 0;
    }

    return input.lastLeftPressedAt > input.lastRightPressedAt ? -1 : 1;
  }

  if (input.leftDown) {
    return -1;
  }

  if (input.rightDown) {
    return 1;
  }

  return 0;
}

export function isWithinWindow(now: number, timestamp: number, windowMs: number): boolean {
  return Number.isFinite(timestamp) && now - timestamp <= windowMs;
}

export function shouldCutJumpVelocity(
  jumpHeld: boolean,
  verticalVelocity: number,
  jumpAlreadyCut: boolean
): boolean {
  return !jumpHeld && verticalVelocity < 0 && !jumpAlreadyCut;
}

export function isGroundedContact(input: GroundedContactInput): boolean {
  return input.blockedDown || input.touchingDown || (input.wasTouchingDown && input.verticalVelocity >= 0);
}

export function calculateJumpApexHeight(jumpVelocity: number, gravity: number): number {
  return (Math.abs(jumpVelocity) * Math.abs(jumpVelocity)) / (2 * gravity);
}
