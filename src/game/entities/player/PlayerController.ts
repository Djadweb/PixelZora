import Phaser from 'phaser';
import {
  BASE_GRAVITY,
  COYOTE_TIME_MS,
  FALL_GRAVITY_MULTIPLIER,
  JUMP_BUFFER_MS,
  VARIABLE_JUMP_CUTOFF,
} from '../../config/constants/gameplay';
import type { AnimalConfig } from '../../config/animals/fox';
import { InputSystem } from '../../systems/InputSystem';
import { isGroundedContact, isWithinWindow, shouldCutJumpVelocity } from '../../utils/movement';
import { Player } from './Player';

export class PlayerController {
  private readonly player: Player;

  private readonly animalConfig: AnimalConfig;

  private readonly input: InputSystem;

  private lastGroundedAt = Number.NEGATIVE_INFINITY;

  private jumpCutApplied = false;

  constructor(player: Player, animalConfig: AnimalConfig, input: InputSystem) {
    this.player = player;
    this.animalConfig = animalConfig;
    this.input = input;
  }

  update(time: number): void {
    const body = this.player.body as Phaser.Physics.Arcade.Body;
    const grounded = isGroundedContact({
      blockedDown: body.blocked.down,
      touchingDown: body.touching.down,
      wasTouchingDown: body.wasTouching.down,
      verticalVelocity: body.velocity.y,
    });
    const horizontalIntent = this.input.getHorizontalIntent();

    if (grounded) {
      this.lastGroundedAt = time;
      this.jumpCutApplied = false;
    }

    body.setDragX(grounded ? this.animalConfig.groundDrag : this.animalConfig.airDrag);
    body.setAccelerationX(
      horizontalIntent * (grounded ? this.animalConfig.groundAcceleration : this.animalConfig.airAcceleration)
    );

    if (horizontalIntent === 0) {
      body.setAccelerationX(0);
    }

    if (this.input.hasBufferedJump(time, JUMP_BUFFER_MS)) {
      const canUseCoyote = isWithinWindow(time, this.lastGroundedAt, COYOTE_TIME_MS);

      if (grounded || canUseCoyote) {
        body.setVelocityY(this.animalConfig.jumpVelocity);
        this.input.consumeJump(time);
        this.lastGroundedAt = Number.NEGATIVE_INFINITY;
        this.jumpCutApplied = false;
      }
    }

    if (shouldCutJumpVelocity(this.input.isJumpHeld(), body.velocity.y, this.jumpCutApplied)) {
      body.setVelocityY(body.velocity.y * VARIABLE_JUMP_CUTOFF);
      this.jumpCutApplied = true;
    }

    if (body.velocity.y > 0) {
      body.setGravityY(BASE_GRAVITY * (FALL_GRAVITY_MULTIPLIER - 1));
    } else {
      body.setGravityY(0);
    }

    this.player.updateAnimation(horizontalIntent);
  }
}
