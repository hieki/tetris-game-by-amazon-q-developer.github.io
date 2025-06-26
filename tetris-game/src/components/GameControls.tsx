// ゲームコントロールコンポーネント

import React from 'react';
import './GameControls.css';

interface GameControlsProps {
  gameOver: boolean;
  paused: boolean;
  onPause: () => void;
  onReset: () => void;
}

const GameControls: React.FC<GameControlsProps> = ({
  gameOver,
  paused,
  onPause,
  onReset
}) => {
  return (
    <div className="game-controls">
      <div className="control-buttons">
        <button
          className="control-button"
          onClick={onPause}
          disabled={gameOver}
        >
          {paused ? 'Resume' : 'Pause'}
        </button>
        <button
          className="control-button reset-button"
          onClick={onReset}
        >
          Reset
        </button>
      </div>
      
      <div className="instructions">
        <h4>Controls:</h4>
        <div className="instruction-item">
          <span className="key">←→</span>
          <span>Move</span>
        </div>
        <div className="instruction-item">
          <span className="key">↓</span>
          <span>Soft Drop</span>
        </div>
        <div className="instruction-item">
          <span className="key">↑/Space</span>
          <span>Rotate</span>
        </div>
        <div className="instruction-item">
          <span className="key">Enter</span>
          <span>Hard Drop</span>
        </div>
        <div className="instruction-item">
          <span className="key">P</span>
          <span>Pause</span>
        </div>
        <div className="instruction-item">
          <span className="key">R</span>
          <span>Reset</span>
        </div>
      </div>
    </div>
  );
};

export default GameControls;
