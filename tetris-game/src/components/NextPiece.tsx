// 次のピース表示コンポーネント

import React from 'react';
import type { TetrominoShape, CellType } from '../types';
import './NextPiece.css';

interface NextPieceProps {
  nextPiece: TetrominoShape | null;
}

const NextPiece: React.FC<NextPieceProps> = ({ nextPiece }) => {
  // セルの色を取得
  const getCellColor = (cellType: CellType): string => {
    const colors = [
      'transparent', // 0: 空
      '#00FFFF', // 1: I-piece (水色)
      '#FFFF00', // 2: O-piece (黄色)
      '#800080', // 3: T-piece (紫)
      '#00FF00', // 4: S-piece (緑)
      '#FF0000', // 5: Z-piece (赤)
      '#0000FF', // 6: J-piece (青)
      '#FFA500', // 7: L-piece (オレンジ)
    ];
    return colors[cellType] || colors[0];
  };

  if (!nextPiece) {
    return (
      <div className="next-piece-container">
        <h3>Next</h3>
        <div className="next-piece-preview">
          <div className="empty-preview">-</div>
        </div>
      </div>
    );
  }

  return (
    <div className="next-piece-container">
      <h3>Next</h3>
      <div className="next-piece-preview">
        {nextPiece.shape.map((row, y) => (
          <div key={y} className="preview-row">
            {row.map((cell, x) => (
              <div
                key={`${x}-${y}`}
                className={`preview-cell ${cell !== 0 ? 'filled' : ''}`}
                style={{
                  backgroundColor:
                    cell !== 0 ? getCellColor(nextPiece.color) : 'transparent',
                  border: cell !== 0 ? '1px solid #333' : 'none',
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default NextPiece;
