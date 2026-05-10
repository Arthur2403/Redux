import {
  GAME_AUTO_SOLVE,
  GAME_END,
  GAME_LOSE,
  GAME_MOVE_TILE,
  GAME_RESET,
  GAME_SET_TIME_LIMIT,
  GAME_SHUFFLE,
  GAME_START,
  GAME_TICK,
  GAME_WIN,
} from './gameTypes';

export const startGame = () => ({ type: GAME_START });
export const tick = () => ({ type: GAME_TICK });
export const setTimeLimit = (seconds) => ({ type: GAME_SET_TIME_LIMIT, payload: seconds });
export const shuffleGame = () => ({ type: GAME_SHUFFLE });
export const moveTile = (index) => ({ type: GAME_MOVE_TILE, payload: index });
export const winGame = () => ({ type: GAME_WIN });
export const loseGame = () => ({ type: GAME_LOSE });
export const resetGame = () => ({ type: GAME_RESET });
export const autoSolve = () => ({ type: GAME_AUTO_SOLVE });
export const endGame = () => ({ type: GAME_END });