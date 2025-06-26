// メインのテトリスコンポーネント

import React from 'react';
import { useGameState } from '../hooks/useGameState';
import { useKeyboard } from '../hooks/useKeyboard';
import GameBoard from './GameBoard';
import NextPiece from './NextPiece';
import GameStats from './GameStats';
import GameControls from './GameControls';
import GameOverlay from './GameOverlay';
import './Tetris.css';

const Tetris: React.FC = () => {
  const {
    gameState,
    movePiece,
    rotatePiece,
    dropPiece,
    resetGame,
    togglePause
  } = useGameState();

  // キーボード入力の処理
  useKeyboard({
    onMoveLeft: () => movePiece(-1, 0),
    onMoveRight: () => movePiece(1, 0),
    onMoveDown: () => movePiece(0, 1),
    onRotate: rotatePiece,
    onDrop: dropPiece,
    onPause: togglePause,
    onReset: resetGame
  });

  const stats = {
    score: gameState.score,
    level: gameState.level,
    lines: gameState.lines
  };

  return (
    <div className="tetris-container">
      <div className="tetris-header">
        <h1>Tetris</h1>
      </div>
      
      <div className="tetris-game">
        <div className="game-area">
          <div className="game-board-container">
            <GameBoard
              board={gameState.board}
              currentPiece={gameState.currentPiece}
              currentPosition={gameState.currentPosition}
            />
            <GameOverlay
              gameOver={gameState.gameOver}
              paused={gameState.paused}
              score={gameState.score}
              onReset={resetGame}
            />
          </div>
        </div>
        
        <div className="game-sidebar">
          <NextPiece nextPiece={gameState.nextPiece} />
          <GameStats stats={stats} />
          <GameControls
            gameOver={gameState.gameOver}
            paused={gameState.paused}
            onPause={togglePause}
            onReset={resetGame}
          />
        </div>
      </div>
    </div>
  );
};

export default Tetris;
