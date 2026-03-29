import Phaser from 'phaser';
import {
  CAMERA_DEADZONE_HEIGHT,
  CAMERA_DEADZONE_WIDTH,
  CAMERA_LERP_X,
  CAMERA_LERP_Y,
  CAMERA_ZOOM,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from '../config/constants/gameplay';

export function configureLevelCamera(
  scene: Phaser.Scene,
  target: Phaser.GameObjects.GameObject
): void {
  const camera = scene.cameras.main;
  camera.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
  camera.setZoom(CAMERA_ZOOM);
  camera.setDeadzone(CAMERA_DEADZONE_WIDTH, CAMERA_DEADZONE_HEIGHT);
  camera.startFollow(target, true, CAMERA_LERP_X, CAMERA_LERP_Y, -70, 90);
  camera.setBackgroundColor('#6db6d8');
  camera.roundPixels = true;
}
