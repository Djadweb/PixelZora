import './styles.css';
import { createGame } from './game/core/Game';

const appRoot = document.querySelector<HTMLDivElement>('#app');

if (!appRoot) {
  throw new Error('Missing #app root element.');
}

createGame(appRoot);
