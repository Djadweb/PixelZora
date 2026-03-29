import Phaser from 'phaser';
import type { AnimalConfig } from '../../config/animals/fox';
import { isGroundedContact } from '../../utils/movement';

export class Player extends Phaser.Physics.Arcade.Sprite {
  private facing: -1 | 1 = 1;

  private readonly animalConfig: AnimalConfig;

  constructor(scene: Phaser.Scene, x: number, y: number, animalConfig: AnimalConfig) {
    super(scene, x, y, 'fox-idle', 12);

    this.animalConfig = animalConfig;

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setOrigin(0.5, 1);
    this.setScale(3);

    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setSize(animalConfig.bodySize.width, animalConfig.bodySize.height);
    body.setOffset(animalConfig.bodySize.offsetX, animalConfig.bodySize.offsetY);
    body.setMaxVelocity(animalConfig.moveSpeed, animalConfig.maxFallSpeed);
    body.setCollideWorldBounds(false);
  }

  updateAnimation(horizontalIntent: -1 | 0 | 1): void {
    if (horizontalIntent !== 0) {
      this.facing = horizontalIntent;
    }

    // Source fox frames face left by default, so only flip when moving right.
    this.setFlipX(this.facing > 0);

    const body = this.body as Phaser.Physics.Arcade.Body;
    const isGrounded = isGroundedContact({
      blockedDown: body.blocked.down,
      touchingDown: body.touching.down,
      wasTouchingDown: body.wasTouching.down,
      verticalVelocity: body.velocity.y,
    });
    const isMovingHorizontally = Math.abs(body.velocity.x) > 6;

    if (!isGrounded) {
      this.anims.stop();
      this.setTexture('fox-idle', 12);

      return;
    }

    if (isGrounded && isMovingHorizontally) {
      this.play(this.animalConfig.animation.runKey, true);
      return;
    }

    this.play(this.animalConfig.animation.idleKey, true);
  }
}
