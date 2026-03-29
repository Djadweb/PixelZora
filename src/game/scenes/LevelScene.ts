import Phaser from 'phaser';
import { foxConfig } from '../config/animals/fox';
import {
  BASE_GRAVITY,
  DEBUG_TEXT_STYLE,
  GAME_HEIGHT,
  KILL_ZONE_Y,
  TEST_LEVEL_GOAL,
  TEST_LEVEL_OBSTACLE_RECTS,
  TEST_LEVEL_PLATFORM_RECTS,
  TEST_LEVEL_SPAWN,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from '../config/constants/gameplay';
import { Player } from '../entities/player/Player';
import { PlayerController } from '../entities/player/PlayerController';
import { SceneKeys } from '../core/SceneKeys';
import { configureLevelCamera } from '../systems/CameraSystem';
import { CheckpointSystem } from '../systems/CheckpointSystem';
import { CollectibleSystem } from '../systems/CollectibleSystem';
import { HazardSystem } from '../systems/HazardSystem';
import { InputSystem } from '../systems/InputSystem';
import { calculateJumpApexHeight, isGroundedContact } from '../utils/movement';

export class LevelScene extends Phaser.Scene {
  private platforms!: Phaser.Physics.Arcade.StaticGroup;

  private obstacles!: Phaser.Physics.Arcade.StaticGroup;

  private player!: Player;

  private controller!: PlayerController;

  private inputSystem!: InputSystem;

  private collectibleSystem!: CollectibleSystem;

  private hazardSystem!: HazardSystem;

  private checkpointSystem!: CheckpointSystem;

  private debugLabel!: Phaser.GameObjects.Text;

  private instructionLabel!: Phaser.GameObjects.Text;

  private statusLabel!: Phaser.GameObjects.Text;

  private goalGate!: Phaser.Physics.Arcade.Image;

  private respawnCount = 0;

  private levelComplete = false;

  private statusMessage = '';

  private statusMessageUntil = 0;

  constructor() {
    super(SceneKeys.Level);
  }

  create(): void {
    this.physics.world.gravity.y = BASE_GRAVITY;
    this.physics.world.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

    this.createDebugTextures();
    this.createBackdropTextures();
    this.createBackdrop();
    this.createPlatforms();
    this.createObstacles();

    this.inputSystem = new InputSystem(this);
    this.player = new Player(this, TEST_LEVEL_SPAWN.x, TEST_LEVEL_SPAWN.y, foxConfig);
    this.controller = new PlayerController(this.player, foxConfig, this.inputSystem);

    this.collectibleSystem = new CollectibleSystem(this);
    this.hazardSystem = new HazardSystem(this);
    this.checkpointSystem = new CheckpointSystem(this);
    this.goalGate = this.physics.add
      .staticImage(TEST_LEVEL_GOAL.x, TEST_LEVEL_GOAL.y, 'goal-gate')
      .setOrigin(0.5, 1)
      .refreshBody();

    this.physics.add.collider(this.player, this.platforms);
    this.physics.add.collider(this.player, this.obstacles);
    this.physics.add.collider(this.player, this.collectibleSystem.solidGroup);
    this.physics.add.overlap(this.player, this.hazardSystem.spikeGroup, () => {
      this.respawnPlayer();
    });
    this.physics.add.overlap(this.player, this.hazardSystem.movingHazardGroup, () => {
      this.respawnPlayer();
    });
    this.physics.add.overlap(this.player, this.collectibleSystem.pickupGroup, (_player, collectible) => {
      if ('destroy' in collectible) {
        this.collectibleSystem.collect(collectible as Phaser.GameObjects.GameObject);
        this.showStatus('Pickup collected');
      }
    });
    this.physics.add.overlap(this.player, this.checkpointSystem.group, (_player, checkpoint) => {
      if ('getData' in checkpoint && this.checkpointSystem.activate(checkpoint as Phaser.GameObjects.GameObject)) {
        this.showStatus('Checkpoint activated');
      }
    });
    this.physics.add.overlap(this.player, this.goalGate, () => {
      this.completeLevel();
    });

    configureLevelCamera(this, this.player);

    this.instructionLabel = this.add
      .text(
        16,
        16,
        'Jump the stumps and spikes.\nHit the checkpoint.\nGrab pickups and reach the gate.',
        DEBUG_TEXT_STYLE
      )
      .setScrollFactor(0)
      .setBackgroundColor('rgba(11, 17, 24, 0.72)');

    this.debugLabel = this.add
      .text(16, 98, '', DEBUG_TEXT_STYLE)
      .setScrollFactor(0)
      .setBackgroundColor('rgba(11, 17, 24, 0.72)');

    this.statusLabel = this.add
      .text(this.scale.width / 2, GAME_HEIGHT - 18, '', DEBUG_TEXT_STYLE)
      .setOrigin(0.5, 1)
      .setScrollFactor(0)
      .setBackgroundColor('rgba(11, 17, 24, 0.72)');
  }

  update(time: number, delta: number): void {
    if (this.levelComplete) {
      this.statusLabel.setText('Course clear');
      return;
    }

    this.hazardSystem.update(delta);
    this.controller.update(time);

    const body = this.player.body as Phaser.Physics.Arcade.Body;
    if (body.y > KILL_ZONE_Y) {
      this.respawnPlayer();
    }

    this.debugLabel.setText(
      [
        `Fox speed ${foxConfig.moveSpeed}  jump ${foxConfig.jumpVelocity}`,
        `vx ${body.velocity.x.toFixed(1)}  vy ${body.velocity.y.toFixed(1)}  grounded ${this.getGroundedState() ? 'yes' : 'no'}`,
        `apex ${Math.round(calculateJumpApexHeight(foxConfig.jumpVelocity, BASE_GRAVITY))}px  respawns ${this.respawnCount}`,
      ].join('\n')
    );

    if (time <= this.statusMessageUntil) {
      this.statusLabel.setText(this.statusMessage);
    } else {
      this.statusLabel.setText('');
    }
  }

  private createBackdrop(): void {
    const horizonY = 704;

    this.add.rectangle(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, WORLD_WIDTH, WORLD_HEIGHT, 0x7cc8ee);
    this.add.tileSprite(WORLD_WIDTH / 2, 132, WORLD_WIDTH, 264, 'bg-sky-bands').setScrollFactor(0);
    this.add.image(336, 128, 'bg-sun').setScrollFactor(0);

    for (let index = 0; index < 14; index += 1) {
      const cloud = this.add
        .image(72 + index * 192, 108 + (index % 3) * 42, 'bg-cloud')
        .setScrollFactor(0.08, 0.04)
        .setAlpha(0.92);
      cloud.setScale(index % 2 === 0 ? 1 : 0.84);
    }

    const farMountains = this.add
      .tileSprite(WORLD_WIDTH / 2, horizonY - 146, WORLD_WIDTH + 480, 256, 'bg-mountains-far')
      .setOrigin(0.5, 0.5)
      .setScrollFactor(0.18, 1);
    farMountains.tilePositionX = 12;

    const midMountains = this.add
      .tileSprite(WORLD_WIDTH / 2, horizonY - 118, WORLD_WIDTH + 480, 284, 'bg-mountains-mid')
      .setOrigin(0.5, 0.5)
      .setScrollFactor(0.26, 1);
    midMountains.tilePositionX = 36;

    const meadowBack = this.add
      .tileSprite(WORLD_WIDTH / 2, horizonY - 12, WORLD_WIDTH + 240, 124, 'bg-meadow-back')
      .setScrollFactor(0.34, 1);
    meadowBack.tilePositionX = 18;

    const forestBack = this.add
      .tileSprite(WORLD_WIDTH / 2, horizonY + 16, WORLD_WIDTH + 320, 164, 'bg-forest-back')
      .setScrollFactor(0.46, 1);
    forestBack.tilePositionX = 30;

    const forestFront = this.add
      .tileSprite(WORLD_WIDTH / 2, horizonY + 84, WORLD_WIDTH + 320, 214, 'bg-forest-front')
      .setScrollFactor(0.62, 1);
    forestFront.tilePositionX = 10;

    const waterRibbon = this.add
      .tileSprite(WORLD_WIDTH / 2, 744, WORLD_WIDTH + 240, 34, 'bg-water-ribbon')
      .setScrollFactor(0.86, 1);
    waterRibbon.tilePositionX = 8;

    const grassFront = this.add
      .tileSprite(WORLD_WIDTH / 2, 734, WORLD_WIDTH + 200, 56, 'bg-grass-front')
      .setScrollFactor(0.9, 1);
    grassFront.tilePositionX = 22;
  }

  private createPlatforms(): void {
    this.platforms = this.physics.add.staticGroup();

    for (const rect of TEST_LEVEL_PLATFORM_RECTS) {
      this.createPlatformRect(rect);
    }
  }

  private createObstacles(): void {
    this.obstacles = this.physics.add.staticGroup();

    for (const rect of TEST_LEVEL_OBSTACLE_RECTS) {
      const rows = Math.ceil(rect.height / 32);
      const columns = Math.ceil(rect.width / 32);

      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          this.obstacles
            .create(rect.x + column * 32 + 16, rect.y + row * 32 + 16, 'obstacle-block')
            .setOrigin(0.5)
            .refreshBody();
        }
      }
    }
  }

  private createPlatformRect(rect: (typeof TEST_LEVEL_PLATFORM_RECTS)[number]): void {
    if (rect.height > 16) {
      const columns = rect.width / 64;
      const rows = rect.height / 32;

      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          const textureKey = row === 0 ? 'ground-top-block' : 'ground-fill-block';
          this.platforms
            .create(rect.x + column * 64 + 32, rect.y + row * 32 + 16, textureKey)
            .setOrigin(0.5)
            .refreshBody();
        }
      }

      return;
    }

    const columns = rect.width / 64;
    for (let column = 0; column < columns; column += 1) {
      this.platforms
        .create(rect.x + column * 64 + 32, rect.y + 8, 'platform-block')
        .setOrigin(0.5)
        .refreshBody();
    }
  }

  private createDebugTextures(): void {
    if (!this.textures.exists('ground-top-block')) {
      const groundTop = this.add.graphics();
      groundTop.fillStyle(0x78bc52, 1);
      groundTop.fillRect(0, 0, 64, 10);
      groundTop.fillStyle(0x5f4728, 1);
      groundTop.fillRect(0, 10, 64, 22);
      groundTop.lineStyle(2, 0xa0df76, 1);
      groundTop.lineBetween(0, 10, 64, 10);
      groundTop.generateTexture('ground-top-block', 64, 32);
      groundTop.destroy();
    }

    if (!this.textures.exists('ground-fill-block')) {
      const groundFill = this.add.graphics();
      groundFill.fillStyle(0x5f4728, 1);
      groundFill.fillRect(0, 0, 64, 32);
      groundFill.lineStyle(2, 0x715632, 1);
      groundFill.strokeRect(0, 0, 64, 32);
      groundFill.generateTexture('ground-fill-block', 64, 32);
      groundFill.destroy();
    }

    if (!this.textures.exists('platform-block')) {
      const platform = this.add.graphics();
      platform.fillStyle(0xcfb05d, 1);
      platform.fillRoundedRect(0, 0, 64, 16, 5);
      platform.lineStyle(2, 0xf7dd9d, 1);
      platform.strokeRoundedRect(0, 0, 64, 16, 5);
      platform.lineStyle(2, 0x8c6f36, 0.9);
      platform.lineBetween(4, 12, 60, 12);
      platform.generateTexture('platform-block', 64, 16);
      platform.destroy();
    }

    if (!this.textures.exists('obstacle-block')) {
      const obstacle = this.add.graphics();
      obstacle.fillStyle(0x7a5830, 1);
      obstacle.fillRoundedRect(0, 0, 32, 32, 6);
      obstacle.lineStyle(2, 0xa57743, 1);
      obstacle.strokeRoundedRect(1, 1, 30, 30, 6);
      obstacle.lineStyle(2, 0x593d1f, 0.95);
      obstacle.lineBetween(6, 8, 26, 8);
      obstacle.lineBetween(6, 16, 26, 16);
      obstacle.generateTexture('obstacle-block', 32, 32);
      obstacle.destroy();
    }

    if (!this.textures.exists('landing-block')) {
      const landingBlock = this.add.graphics();
      landingBlock.fillStyle(0xf8d44c, 1);
      landingBlock.fillRoundedRect(0, 0, 64, 24, 7);
      landingBlock.lineStyle(2, 0xfff1a8, 1);
      landingBlock.strokeRoundedRect(1, 1, 62, 22, 7);
      landingBlock.fillStyle(0xffef9a, 0.85);
      landingBlock.fillRect(10, 6, 44, 5);
      landingBlock.lineStyle(2, 0xd4ac25, 0.95);
      landingBlock.lineBetween(8, 18, 56, 18);
      landingBlock.generateTexture('landing-block', 64, 24);
      landingBlock.destroy();
    }

    if (!this.textures.exists('pickup-orb')) {
      const collectible = this.add.graphics();
      collectible.fillStyle(0xd54f4f, 1);
      collectible.fillCircle(9, 9, 9);
      collectible.fillStyle(0x8ed15b, 1);
      collectible.fillRect(8, 0, 3, 6);
      collectible.lineStyle(2, 0xfbd0d0, 1);
      collectible.strokeCircle(9, 9, 8);
      collectible.generateTexture('pickup-orb', 18, 18);
      collectible.destroy();
    }

    if (!this.textures.exists('spike-strip')) {
      const spike = this.add.graphics();
      spike.fillStyle(0xd9dde2, 1);
      for (const startX of [2, 18, 34, 50]) {
        spike.fillTriangle(startX, 16, startX + 6, 0, startX + 12, 16);
      }
      spike.fillStyle(0x9aa3ad, 1);
      spike.fillRect(0, 16, 64, 6);
      spike.lineStyle(2, 0xf7fbff, 0.9);
      spike.lineBetween(0, 16, 64, 16);
      spike.generateTexture('spike-strip', 64, 22);
      spike.destroy();
    }

    if (!this.textures.exists('moving-hazard')) {
      const hazard = this.add.graphics();
      hazard.fillStyle(0x4d5e76, 1);
      hazard.fillCircle(16, 16, 16);
      hazard.fillStyle(0xebeff5, 1);
      hazard.fillTriangle(16, 0, 22, 10, 10, 10);
      hazard.fillTriangle(32, 16, 22, 22, 22, 10);
      hazard.fillTriangle(16, 32, 10, 22, 22, 22);
      hazard.fillTriangle(0, 16, 10, 10, 10, 22);
      hazard.fillStyle(0xb7c2cf, 1);
      hazard.fillCircle(16, 16, 7);
      hazard.generateTexture('moving-hazard', 32, 32);
      hazard.destroy();
    }

    if (!this.textures.exists('checkpoint-post')) {
      const checkpoint = this.add.graphics();
      checkpoint.fillStyle(0x6a4e33, 1);
      checkpoint.fillRect(10, 10, 8, 38);
      checkpoint.fillStyle(0xffd765, 1);
      checkpoint.fillRect(18, 10, 18, 12);
      checkpoint.fillStyle(0xffefb0, 1);
      checkpoint.fillRect(18, 10, 8, 4);
      checkpoint.fillStyle(0x5b8f46, 1);
      checkpoint.fillRect(8, 44, 12, 4);
      checkpoint.generateTexture('checkpoint-post', 40, 50);
      checkpoint.destroy();
    }

    if (!this.textures.exists('goal-gate')) {
      const gate = this.add.graphics();
      gate.fillStyle(0x6a5033, 1);
      gate.fillRect(0, 0, 8, 54);
      gate.fillRect(28, 0, 8, 54);
      gate.fillRect(0, 0, 36, 8);
      gate.fillStyle(0xffd95a, 1);
      gate.fillRect(10, 14, 16, 14);
      gate.fillStyle(0xfff1ab, 1);
      gate.fillRect(12, 16, 10, 4);
      gate.generateTexture('goal-gate', 36, 54);
      gate.destroy();
    }
  }

  private createBackdropTextures(): void {
    if (!this.textures.exists('bg-sky-bands')) {
      const sky = this.add.graphics();
      sky.fillStyle(0x93d6f6, 1);
      sky.fillRect(0, 0, 128, 40);
      sky.fillStyle(0x84cdf1, 1);
      sky.fillRect(0, 40, 128, 24);
      sky.fillStyle(0x77c2ea, 1);
      sky.fillRect(0, 64, 128, 24);
      sky.fillStyle(0x6bb8e4, 1);
      sky.fillRect(0, 88, 128, 40);
      sky.fillStyle(0xaee3fb, 0.18);
      sky.fillRect(0, 24, 128, 8);
      sky.fillRect(0, 72, 128, 8);
      sky.generateTexture('bg-sky-bands', 128, 128);
      sky.destroy();
    }

    if (!this.textures.exists('bg-sun')) {
      const sun = this.add.graphics();
      sun.fillStyle(0xfff5b8, 0.12);
      sun.fillCircle(72, 72, 72);
      sun.fillStyle(0xffef9d, 0.22);
      sun.fillCircle(72, 72, 52);
      sun.fillStyle(0xfff3a7, 1);
      sun.fillRect(44, 44, 56, 56);
      sun.fillStyle(0xfff7ca, 1);
      sun.fillRect(52, 52, 40, 16);
      sun.generateTexture('bg-sun', 144, 144);
      sun.destroy();
    }

    if (!this.textures.exists('bg-cloud')) {
      const cloud = this.add.graphics();
      cloud.fillStyle(0xffffff, 0.92);
      cloud.fillRect(26, 18, 54, 12);
      cloud.fillRect(14, 26, 78, 10);
      cloud.fillRect(34, 10, 26, 10);
      cloud.fillStyle(0xd9f0ff, 0.9);
      cloud.fillRect(6, 28, 20, 8);
      cloud.fillRect(82, 28, 20, 8);
      cloud.generateTexture('bg-cloud', 108, 48);
      cloud.destroy();
    }

    if (!this.textures.exists('bg-mountains-far')) {
      const mountainsFar = this.add.graphics();
      mountainsFar.fillStyle(0x8ca8b8, 1);
      mountainsFar.fillPoints(
        [
          new Phaser.Geom.Point(0, 220),
          new Phaser.Geom.Point(18, 186),
          new Phaser.Geom.Point(36, 200),
          new Phaser.Geom.Point(62, 154),
          new Phaser.Geom.Point(92, 118),
          new Phaser.Geom.Point(126, 188),
          new Phaser.Geom.Point(154, 220),
          new Phaser.Geom.Point(174, 190),
          new Phaser.Geom.Point(206, 138),
          new Phaser.Geom.Point(236, 202),
          new Phaser.Geom.Point(256, 220),
        ],
        true
      );
      mountainsFar.fillStyle(0xa2c0cf, 1);
      mountainsFar.fillRect(80, 144, 12, 8);
      mountainsFar.fillRect(84, 152, 20, 8);
      mountainsFar.fillRect(192, 160, 12, 8);
      mountainsFar.fillRect(196, 168, 20, 8);
      mountainsFar.generateTexture('bg-mountains-far', 256, 224);
      mountainsFar.destroy();
    }

    if (!this.textures.exists('bg-mountains-mid')) {
      const mountainsMid = this.add.graphics();
      mountainsMid.fillStyle(0x5f8194, 1);
      mountainsMid.fillPoints(
        [
          new Phaser.Geom.Point(0, 240),
          new Phaser.Geom.Point(24, 210),
          new Phaser.Geom.Point(54, 180),
          new Phaser.Geom.Point(88, 122),
          new Phaser.Geom.Point(126, 168),
          new Phaser.Geom.Point(152, 208),
          new Phaser.Geom.Point(170, 240),
          new Phaser.Geom.Point(196, 210),
          new Phaser.Geom.Point(228, 152),
          new Phaser.Geom.Point(260, 108),
          new Phaser.Geom.Point(302, 170),
          new Phaser.Geom.Point(334, 240),
          new Phaser.Geom.Point(360, 218),
          new Phaser.Geom.Point(392, 182),
          new Phaser.Geom.Point(430, 144),
          new Phaser.Geom.Point(470, 208),
          new Phaser.Geom.Point(512, 240),
        ],
        true
      );
      mountainsMid.fillStyle(0x7795a6, 1);
      mountainsMid.fillRect(250, 126, 14, 10);
      mountainsMid.fillRect(256, 136, 20, 8);
      mountainsMid.fillRect(84, 142, 12, 8);
      mountainsMid.fillRect(88, 150, 18, 8);
      mountainsMid.generateTexture('bg-mountains-mid', 512, 240);
      mountainsMid.destroy();
    }

    if (!this.textures.exists('bg-meadow-back')) {
      const meadow = this.add.graphics();
      meadow.fillStyle(0x9fda82, 1);
      meadow.fillRect(0, 0, 192, 72);
      meadow.fillStyle(0x7dc162, 1);
      meadow.fillRect(0, 50, 192, 22);
      meadow.fillStyle(0xaee892, 1);
      meadow.fillRect(12, 34, 28, 6);
      meadow.fillRect(58, 40, 36, 6);
      meadow.fillRect(118, 30, 34, 6);
      meadow.generateTexture('bg-meadow-back', 192, 72);
      meadow.destroy();
    }

    if (!this.textures.exists('bg-forest-back')) {
      const forestBack = this.add.graphics();
      forestBack.fillStyle(0x40763b, 1);
      for (const x of [34, 126, 216, 306]) {
        forestBack.fillRect(x, 82, 12, 58);
        forestBack.fillRect(x - 30, 54, 72, 30);
        forestBack.fillRect(x - 18, 32, 48, 26);
        forestBack.fillRect(x - 8, 18, 28, 18);
      }
      forestBack.fillStyle(0x55924b, 1);
      forestBack.fillRect(0, 120, 384, 40);
      forestBack.generateTexture('bg-forest-back', 384, 160);
      forestBack.destroy();
    }

    if (!this.textures.exists('bg-forest-front')) {
      const forestFront = this.add.graphics();
      forestFront.fillStyle(0x2d5f2f, 1);
      for (const x of [42, 150, 258, 366]) {
        forestFront.fillRect(x, 92, 16, 100);
        forestFront.fillRect(x - 36, 56, 88, 40);
        forestFront.fillRect(x - 22, 24, 60, 34);
        forestFront.fillRect(x - 10, 8, 36, 20);
      }
      forestFront.fillStyle(0x3b7a39, 1);
      forestFront.fillRect(0, 162, 420, 52);
      forestFront.generateTexture('bg-forest-front', 420, 214);
      forestFront.destroy();
    }

    if (!this.textures.exists('bg-water-ribbon')) {
      const water = this.add.graphics();
      water.fillStyle(0x7fc7e8, 1);
      water.fillRect(0, 0, 160, 34);
      water.fillStyle(0x5eaad0, 1);
      water.fillRect(0, 16, 160, 18);
      water.fillStyle(0xb4ebff, 0.9);
      water.fillRect(10, 8, 22, 4);
      water.fillRect(62, 12, 28, 4);
      water.fillRect(120, 8, 18, 4);
      water.generateTexture('bg-water-ribbon', 160, 34);
      water.destroy();
    }

    if (!this.textures.exists('bg-grass-front')) {
      const grass = this.add.graphics();
      grass.fillStyle(0x8fd25d, 1);
      grass.fillRect(0, 18, 128, 38);
      grass.fillStyle(0x6cb24e, 1);
      grass.fillRect(0, 30, 128, 26);
      for (const x of [8, 18, 30, 46, 56, 72, 90, 104, 116]) {
        grass.fillStyle(x % 24 === 0 ? 0x79bf58 : 0x9ae06c, 1);
        grass.fillTriangle(x, 18, x + 6, 0, x + 12, 18);
      }
      grass.generateTexture('bg-grass-front', 128, 56);
      grass.destroy();
    }
  }

  private respawnPlayer(): void {
    if (this.levelComplete) {
      return;
    }

    const body = this.player.body as Phaser.Physics.Arcade.Body;
    const respawnPoint = this.checkpointSystem.getRespawnPoint();

    this.respawnCount += 1;
    this.player.setPosition(respawnPoint.x, respawnPoint.y);
    body.stop();
    this.hazardSystem.reset();
    this.showStatus('Respawn');
  }

  private getGroundedState(): boolean {
    const body = this.player.body as Phaser.Physics.Arcade.Body;

    return isGroundedContact({
      blockedDown: body.blocked.down,
      touchingDown: body.touching.down,
      wasTouchingDown: body.wasTouching.down,
      verticalVelocity: body.velocity.y,
    });
  }

  private showStatus(message: string): void {
    this.statusMessage = message;
    this.statusMessageUntil = this.time.now + 1400;
  }

  private completeLevel(): void {
    if (this.levelComplete) {
      return;
    }

    this.levelComplete = true;
    this.statusMessage = 'Course clear';
    this.statusMessageUntil = Number.POSITIVE_INFINITY;

    const body = this.player.body as Phaser.Physics.Arcade.Body;
    body.stop();
    body.setAccelerationX(0);
  }
}
