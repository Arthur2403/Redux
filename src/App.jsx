import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Board from './components/Board';
import Controls from './components/Controls';
import Stats from './components/Stats';
import TimerSetup from './components/TimerSetup';

import {
  moveTile,
  resetGame,
  setBoard,
  setTimeLimit,
  shuffleGame,
  tick,
} from './game/gameActions';

import {
  solvePuzzleAStar,
  isSolved,
} from './game/gameLogic';

export default function App() {
  const dispatch = useDispatch();

  const game = useSelector((state) => state.game);

  const [isSolving, setIsSolving] = useState(false);

  useEffect(() => {
    if (!game.started || game.won || game.lost || isSolving) return;

    const interval = setInterval(() => {
      dispatch(tick());
    }, 1000);

    return () => clearInterval(interval);
  }, [
    dispatch,
    game.started,
    game.won,
    game.lost,
    isSolving,
  ]);

  const handleTileClick = (index) => {
    if (isSolving) return;

    dispatch(moveTile(index));
  };

  const handleShuffle = () => {
    if (isSolving) return;

    dispatch(shuffleGame());
  };

  const handleReset = () => {
    setIsSolving(false);
    dispatch(resetGame());
  };

  const handleAutoSolve = async () => {
    if (
      isSolving ||
      !game.started ||
      game.won ||
      game.lost
    ) {
      return;
    }

    setIsSolving(true);

    const solutionPath = solvePuzzleAStar(game.board);

    for (let i = 0; i < solutionPath.length; i++) {
      await new Promise((resolve) =>
        setTimeout(resolve, 350)
      );

      dispatch(setBoard(solutionPath[i]));
    }

    setIsSolving(false);
  };

  useEffect(() => {
    if (isSolved(game.board) && game.started) {
      dispatch(winGame())
    }
  }, [game.board, game.started]);

  return (
    <div className="app">
      <h1>П’ятнашки</h1>

      <div className="topbar">
        <div className="panel timer">
          <p>Залишилось часу: {game.timeLeft} c</p>

          <p>Минуло часу: {game.elapsed} c</p>

          {game.won && (
            <p className="win">
              Перемога!
            </p>
          )}

          {game.lost && (
            <p className="lose">
              Час вийшов. Поразка.
            </p>
          )}

          {isSolving && (
            <p>
              Комп’ютер розв’язує...
            </p>
          )}
        </div>

        <TimerSetup
          timeLimit={game.timeLimit}
          onSetTime={(seconds) =>
            dispatch(setTimeLimit(seconds))
          }
        />
      </div>

      <Controls
        onShuffle={handleShuffle}
        onAutoSolve={handleAutoSolve}
        onReset={handleReset}
        disabled={isSolving}
      />

      <div className="layout">
        <Board
          board={game.board}
          onTileClick={handleTileClick}
        />

        <Stats stats={game.stats} />
      </div>
    </div>
  );
}