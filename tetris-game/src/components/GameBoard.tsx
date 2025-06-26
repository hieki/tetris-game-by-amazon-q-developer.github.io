// ゲームボードコンポーネント

import React from 'react';
import type { CellType, TetrominoShape, Position } from '../types';
import { placePiece } from '../gameLogic';
import './GameBoard.css';

interface GameBoardProps {
  board: CellType[][];
  currentPiece: TetrominoShape | null;
  currentPosition: Position;
}

const GameBoard: React.FC<GameBoardProps> = ({
  board,
  currentPiece,
  currentPosition,
}) => {
  // 現在のピースを含むボードを作成
  const displayBoard = React.useMemo(() => {
    if (!currentPiece) return board;
    return placePiece(board, currentPiece, currentPosition);
  }, [board, currentPiece, currentPosition]);

  // セルの色を取得
  const getCellColor = (cellType: CellType): string => {
    const colors = [
      '#000000', // 0: 空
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

  return (
    <div className="game-board">
      {displayBoard.map((row, y) => (
        <div key={y} className="board-row">
          {row.map((cell, x) => (
            <div
              key={`${x}-${y}`}
              className={`board-cell ${cell !== 0 ? 'filled' : ''}`}
              style={{
                backgroundColor: getCellColor(cell),
                border: cell !== 0 ? '1px solid #333' : '1px solid #444',
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default GameBoard;
