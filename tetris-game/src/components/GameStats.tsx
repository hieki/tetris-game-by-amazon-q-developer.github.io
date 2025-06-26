// ゲーム統計表示コンポーネント

import React from 'react';
import type { GameStats as GameStatsType } from '../types';
import './GameStats.css';

interface GameStatsProps {
  stats: GameStatsType;
}

const GameStats: React.FC<GameStatsProps> = ({ stats }) => {
  return (
    <div className="game-stats">
      <div className="stat-item">
        <span className="stat-label">Score</span>
        <span className="stat-value">{stats.score.toLocaleString()}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Level</span>
        <span className="stat-value">{stats.level}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Lines</span>
        <span className="stat-value">{stats.lines}</span>
      </div>
    </div>
  );
};

export default GameStats;
