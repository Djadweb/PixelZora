import Phaser from 'phaser';

function createAnimationIfMissing(
  scene: Phaser.Scene,
  key: string,
  texture: string,
  start: number,
  end: number,
  frameRate: number,
  repeat: number
): void {
  if (scene.anims.exists(key)) {
    return;
  }

  scene.anims.create({
    key,
    frames: scene.anims.generateFrameNumbers(texture, { start, end }),
    frameRate,
    repeat,
  });
}

export function createFoxAnimations(scene: Phaser.Scene): void {
  createAnimationIfMissing(scene, 'animal.fox.idle', 'fox-idle', 12, 15, 6, -1);
  createAnimationIfMissing(scene, 'animal.fox.run', 'fox-run', 18, 23, 10, -1);
}
