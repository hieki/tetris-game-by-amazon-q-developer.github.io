// ゲームオーバーレイコンポーネント

import React from 'react';
import './GameOverlay.css';

interface GameOverlayProps {
  gameOver: boolean;
  paused: boolean;
  score: number;
  onReset: () => void;
}

const GameOverlay: React.FC<GameOverlayProps> = ({
  gameOver,
  paused,
  score,
  onReset,
}) => {
  if (!gameOver && !paused) {
    return null;
  }

  return (
    <div className="game-overlay">
      <div className="overlay-content">
        {gameOver ? (
          <>
            <h2 className="overlay-title">Game Over</h2>
            <p className="final-score">Final Score: {score.toLocaleString()}</p>
            <button className="overlay-button" onClick={onReset}>
              Play Again
            </button>
          </>
        ) : (
          <>
            <h2 className="overlay-title">Paused</h2>
            <p className="overlay-message">Press P to resume</p>
          </>
        )}
      </div>
    </div>
  );
};

export default GameOverlay;
