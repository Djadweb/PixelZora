import Phaser from 'phaser';
import { resolveHorizontalIntent } from '../utils/movement';

export class InputSystem {
  private readonly leftKeys: Phaser.Input.Keyboard.Key[];

  private readonly rightKeys: Phaser.Input.Keyboard.Key[];

  private readonly jumpKeys: Phaser.Input.Keyboard.Key[];

  private lastLeftPressedAt = Number.NEGATIVE_INFINITY;

  private lastRightPressedAt = Number.NEGATIVE_INFINITY;

  private lastJumpPressedAt = Number.NEGATIVE_INFINITY;

  private lastJumpConsumedAt = Number.NEGATIVE_INFINITY;

  constructor(scene: Phaser.Scene) {
    const keyboard = scene.input.keyboard;

    if (!keyboard) {
      throw new Error('Keyboard input is unavailable in this scene.');
    }

    this.leftKeys = [keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT), keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A)];
    this.rightKeys = [
      keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT),
      keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
    ];
    this.jumpKeys = [
      keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.UP),
      keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
      keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE),
    ];

    for (const key of this.leftKeys) {
      key.on('down', () => {
        this.lastLeftPressedAt = scene.time.now;
      });
    }

    for (const key of this.rightKeys) {
      key.on('down', () => {
        this.lastRightPressedAt = scene.time.now;
      });
    }

    for (const key of this.jumpKeys) {
      key.on('down', () => {
        this.lastJumpPressedAt = scene.time.now;
      });
    }
  }

  getHorizontalIntent(): -1 | 0 | 1 {
    return resolveHorizontalIntent({
      leftDown: this.leftKeys.some((key) => key.isDown),
      rightDown: this.rightKeys.some((key) => key.isDown),
      lastLeftPressedAt: this.lastLeftPressedAt,
      lastRightPressedAt: this.lastRightPressedAt,
    });
  }

  isJumpHeld(): boolean {
    return this.jumpKeys.some((key) => key.isDown);
  }

  hasBufferedJump(now: number, jumpBufferMs: number): boolean {
    return this.lastJumpPressedAt > this.lastJumpConsumedAt && now - this.lastJumpPressedAt <= jumpBufferMs;
  }

  consumeJump(now: number): void {
    this.lastJumpConsumedAt = now;
  }
}
