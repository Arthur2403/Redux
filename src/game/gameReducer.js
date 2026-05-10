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
import { createSolvedBoard, isSolved, moveTile, shuffleBoard } from './gameLogic';

const initialStats = {
  competitiveGames: 0,
  wins: 0,
  losses: 0,
  bestTime: null,
  worstTime: null,
  averageTime: 0,
  totalFinishedTime: 0,
  finishedGamesCount: 0,
};

const initialState = {
  board: createSolvedBoard(),
  started: false,
  won: false,
  lost: false,
  timeLimit: 60,
  timeLeft: 60,
  elapsed: 0,
  mode: 'competitive',
  stats: initialStats,
};


function updateStatsOnFinish(stats, elapsed, competitive, won) {
  const next = { ...stats };

  if (competitive) {
    next.competitiveGames += 1;
    if (won) next.wins += 1;
    else next.losses += 1;
  }

  next.totalFinishedTime += elapsed;
  next.finishedGamesCount += 1;
  next.bestTime = next.bestTime === null ? elapsed : Math.min(next.bestTime, elapsed);
  next.worstTime = next.worstTime === null ? elapsed : Math.max(next.worstTime, elapsed);
  next.averageTime = Number((next.totalFinishedTime / next.finishedGamesCount).toFixed(1));

  return next;
}


export function gameReducer(state = initialState, action) {
  switch (action.type) {
    case GAME_SET_TIME_LIMIT:
      return {
        ...state,
        timeLimit: action.payload,
        timeLeft: action.payload,
      };

    case GAME_START: {
      const board = shuffleBoard();
      return {
        ...state,
        board,
        started: true,
        won: false,
        lost: false,
        elapsed: 0,
        timeLeft: state.timeLimit,
      };
    }

    case GAME_SHUFFLE: {
      const board = shuffleBoard();
      return {
        ...state,
        board,
        started: true,
        won: false,
        lost: false,
        elapsed: 0,
        timeLeft: state.timeLimit,
      };
    }

    case GAME_TICK: {
      if (!state.started || state.won || state.lost) return state;
      const nextTimeLeft = state.timeLeft - 1;
      const nextElapsed = state.elapsed + 1;

      if (nextTimeLeft <= 0) {
        const updatedStats = updateStatsOnFinish(state.stats, nextElapsed, true, false);
        return {
          ...state,
          timeLeft: 0,
          elapsed: nextElapsed,
          lost: true,
          started: false,
          stats: updatedStats,
        };
      }

      return {
        ...state,
        timeLeft: nextTimeLeft,
        elapsed: nextElapsed,
      };
    }

    case GAME_MOVE_TILE: {
      if (!state.started || state.won || state.lost) return state;
      const nextBoard = moveTile(state.board, action.payload);
      if (nextBoard === state.board) return state;

      const solved = isSolved(nextBoard);
      if (solved) {
        const updatedStats = updateStatsOnFinish(state.stats, state.elapsed, true, true);
        return {
          ...state,
          board: nextBoard,
          won: true,
          started: false,
          stats: updatedStats,
        };
      }

      return {
        ...state,
        board: nextBoard,
      };
    }

    case GAME_AUTO_SOLVE: {
      if (!state.started || state.won || state.lost) return state;
      const elapsed = state.elapsed;
      const updatedStats = updateStatsOnFinish(state.stats, elapsed, false, true);
      return {
        ...state,
        board: createSolvedBoard(),
        won: true,
        started: false,
        stats: updatedStats,
      };
    }

    case GAME_WIN:
      return { ...state, won: true, started: false };

    case GAME_LOSE:
      return { ...state, lost: true, started: false };

    case GAME_END:
      return { ...state, started: false };

    case GAME_RESET:
      return {
        ...initialState,
        stats: state.stats,
        timeLimit: state.timeLimit,
        timeLeft: state.timeLimit,
      };

    default:
      return state;
  }
}