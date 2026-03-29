import Phaser from 'phaser';
import {
  TEST_LEVEL_CHECKPOINTS,
  TEST_LEVEL_SPAWN,
} from '../config/constants/gameplay';

export type RespawnPoint = {
  x: number;
  y: number;
};

export class CheckpointSystem {
  readonly group: Phaser.Physics.Arcade.StaticGroup;

  private respawnPoint: RespawnPoint = {
    x: TEST_LEVEL_SPAWN.x,
    y: TEST_LEVEL_SPAWN.y,
  };

  private activeCheckpointIndex = -1;

  constructor(scene: Phaser.Scene) {
    this.group = scene.physics.add.staticGroup();

    TEST_LEVEL_CHECKPOINTS.forEach((checkpoint, index) => {
      const checkpointSprite = this.group
        .create(checkpoint.x, checkpoint.y, 'checkpoint-post')
        .setOrigin(0.5, 1)
        .refreshBody();

      checkpointSprite.setData('checkpointIndex', index);
      checkpointSprite.setData('respawnX', checkpoint.respawnX);
      checkpointSprite.setData('respawnY', checkpoint.respawnY);
    });
  }

  activate(checkpoint: Phaser.GameObjects.GameObject): boolean {
    const checkpointIndex = checkpoint.getData('checkpointIndex') as number;

    if (checkpointIndex <= this.activeCheckpointIndex) {
      return false;
    }

    this.activeCheckpointIndex = checkpointIndex;
    this.respawnPoint = {
      x: checkpoint.getData('respawnX') as number,
      y: checkpoint.getData('respawnY') as number,
    };

    for (const child of this.group.getChildren()) {
      const sprite = child as Phaser.Physics.Arcade.Sprite;
      sprite.setTexture('checkpoint-post');
      sprite.clearTint();
    }

    const sprite = checkpoint as Phaser.Physics.Arcade.Sprite;
    sprite.setTint(0xfff1a8);

    return true;
  }

  getRespawnPoint(): RespawnPoint {
    return this.respawnPoint;
  }
}
