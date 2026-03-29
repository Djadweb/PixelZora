import Phaser from 'phaser';
import {
  TEST_LEVEL_MOVING_HAZARDS,
  TEST_LEVEL_SPIKE_POSITIONS,
} from '../config/constants/gameplay';
import { advancePatrolStep } from '../utils/hazards';

type MovingHazardConfig = (typeof TEST_LEVEL_MOVING_HAZARDS)[number];

export class HazardSystem {
  readonly spikeGroup: Phaser.Physics.Arcade.StaticGroup;

  readonly movingHazardGroup: Phaser.Physics.Arcade.Group;

  private readonly movers: Phaser.Physics.Arcade.Image[] = [];

  constructor(scene: Phaser.Scene) {
    this.spikeGroup = scene.physics.add.staticGroup();
    this.movingHazardGroup = scene.physics.add.group({
      allowGravity: false,
      immovable: true,
    });

    for (const spike of TEST_LEVEL_SPIKE_POSITIONS) {
      this.spikeGroup.create(spike.x, spike.y, 'spike-strip').setOrigin(0.5, 1).refreshBody();
    }

    for (const mover of TEST_LEVEL_MOVING_HAZARDS) {
      const hazard = scene.physics.add
        .image(mover.x, mover.y, 'moving-hazard')
        .setImmovable(true);

      const body = hazard.body as Phaser.Physics.Arcade.Body;
      body.setAllowGravity(false);

      hazard.setData('startX', mover.x);
      hazard.setData('patrol', mover);
      hazard.setData('velocityX', mover.speed);

      this.movingHazardGroup.add(hazard);
      this.movers.push(hazard);
    }
  }

  update(deltaMs: number): void {
    for (const mover of this.movers) {
      const config = mover.getData('patrol') as MovingHazardConfig;
      const velocityX = mover.getData('velocityX') as number;
      const result = advancePatrolStep({
        currentX: mover.x,
        velocityX,
        minX: config.minX,
        maxX: config.maxX,
        deltaMs,
      });

      mover.x = result.x;
      mover.setData('velocityX', result.velocityX);
      mover.setFlipX(result.velocityX < 0);

      const body = mover.body as Phaser.Physics.Arcade.Body;
      body.updateFromGameObject();
    }
  }

  reset(): void {
    for (const mover of this.movers) {
      const config = mover.getData('patrol') as MovingHazardConfig;
      mover.x = mover.getData('startX') as number;
      mover.setData('velocityX', config.speed);
      mover.setFlipX(config.speed < 0);

      const body = mover.body as Phaser.Physics.Arcade.Body;
      body.updateFromGameObject();
    }
  }
}
