import Phaser from 'phaser';
import {
  DEBUG_TEXT_STYLE,
  LANDING_BLOCK_HEIGHT,
  LANDING_BLOCK_WIDTH,
  TEST_LEVEL_LANDING_BLOCK_POSITIONS,
  TEST_LEVEL_PICKUP_POSITIONS,
} from '../config/constants/gameplay';

export class CollectibleSystem {
  readonly pickupGroup: Phaser.Physics.Arcade.StaticGroup;

  readonly solidGroup: Phaser.Physics.Arcade.StaticGroup;

  private collectedCount = 0;

  private readonly totalCount: number;

  private readonly label: Phaser.GameObjects.Text;

  constructor(scene: Phaser.Scene) {
    this.pickupGroup = scene.physics.add.staticGroup();
    this.solidGroup = scene.physics.add.staticGroup();
    this.totalCount = TEST_LEVEL_PICKUP_POSITIONS.length;

    for (const landingBlockPosition of TEST_LEVEL_LANDING_BLOCK_POSITIONS) {
      this.solidGroup
        .create(landingBlockPosition.x, landingBlockPosition.y, 'landing-block')
        .setDisplaySize(LANDING_BLOCK_WIDTH, LANDING_BLOCK_HEIGHT)
        .refreshBody();
    }

    for (const collectiblePosition of TEST_LEVEL_PICKUP_POSITIONS) {
      this.pickupGroup
        .create(collectiblePosition.x, collectiblePosition.y, 'pickup-orb')
        .refreshBody();
    }

    this.label = scene.add
      .text(scene.scale.width - 16, 16, '', DEBUG_TEXT_STYLE)
      .setOrigin(1, 0)
      .setScrollFactor(0);
    this.label.setBackgroundColor('rgba(11, 17, 24, 0.72)');
    this.renderLabel();
  }

  collect(collectible: Phaser.GameObjects.GameObject): void {
    collectible.destroy();
    this.collectedCount += 1;
    this.renderLabel();
  }

  private renderLabel(): void {
    this.label.setText(`Pickups ${this.collectedCount}/${this.totalCount}`);
  }
}
