import Phaser from 'phaser';
import { gameConfig } from '../config/gameConfig';

export function createGame(parent: HTMLElement): Phaser.Game {
  const container = document.createElement('div');
  container.id = 'game-root';
  parent.appendChild(container);

  return new Phaser.Game({
    ...gameConfig,
    parent: container,
  });
}
