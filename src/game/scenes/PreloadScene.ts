import Phaser from 'phaser';
import { SceneKeys } from '../core/SceneKeys';
import { createFoxAnimations } from '../systems/AnimationSystem';

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super(SceneKeys.Preload);
  }

  preload(): void {
    this.load.spritesheet('fox-idle', '/assets/sprites/animals/fox/idle.png', {
      frameWidth: 32,
      frameHeight: 32,
    });
    this.load.spritesheet('fox-run', '/assets/sprites/animals/fox/run.png', {
      frameWidth: 32,
      frameHeight: 32,
    });
  }

  create(): void {
    createFoxAnimations(this);
    this.scene.start(SceneKeys.Level);
  }
}
