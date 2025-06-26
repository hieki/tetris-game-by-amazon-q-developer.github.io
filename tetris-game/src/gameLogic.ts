// テトリスのゲームロジック

import type { CellType, Position, TetrominoShape, GameState } from './types';
import { getRandomTetromino } from './tetrominoes';

// ゲームボードの定数
export const BOARD_WIDTH = 10;
export const BOARD_HEIGHT = 20;

// 空のボードを作成
export const createEmptyBoard = (): CellType[][] => {
  return Array(BOARD_HEIGHT)
    .fill(null)
    .map(() => Array(BOARD_WIDTH).fill(0));
};

// 初期ゲーム状態を作成
export const createInitialGameState = (): GameState => {
  return {
    board: createEmptyBoard(),
    currentPiece: getRandomTetromino(),
    currentPosition: { x: Math.floor(BOARD_WIDTH / 2) - 1, y: 0 },
    nextPiece: getRandomTetromino(),
    score: 0,
    level: 1,
    lines: 0,
    gameOver: false,
    paused: false,
  };
};

// 衝突判定
export const isValidPosition = (
  board: CellType[][],
  piece: TetrominoShape,
  position: Position
): boolean => {
  for (let y = 0; y < piece.shape.length; y++) {
    for (let x = 0; x < piece.shape[y].length; x++) {
      if (piece.shape[y][x] !== 0) {
        const newX = position.x + x;
        const newY = position.y + y;

        // 境界チェック
        if (newX < 0 || newX >= BOARD_WIDTH || newY >= BOARD_HEIGHT) {
          return false;
        }

        // ボード上の既存ブロックとの衝突チェック
        if (newY >= 0 && board[newY][newX] !== 0) {
          return false;
        }
      }
    }
  }
  return true;
};

// ピースをボードに配置
export const placePiece = (
  board: CellType[][],
  piece: TetrominoShape,
  position: Position
): CellType[][] => {
  const newBoard = board.map(row => [...row]);

  for (let y = 0; y < piece.shape.length; y++) {
    for (let x = 0; x < piece.shape[y].length; x++) {
      if (piece.shape[y][x] !== 0) {
        const newX = position.x + x;
        const newY = position.y + y;
        if (
          newY >= 0 &&
          newY < BOARD_HEIGHT &&
          newX >= 0 &&
          newX < BOARD_WIDTH
        ) {
          newBoard[newY][newX] = piece.color;
        }
      }
    }
  }

  return newBoard;
};

// 完成した行を削除
export const clearLines = (
  board: CellType[][]
): { newBoard: CellType[][]; linesCleared: number } => {
  const newBoard = board.filter(row => row.some(cell => cell === 0));
  const linesCleared = BOARD_HEIGHT - newBoard.length;

  // 削除された行の分だけ上に空の行を追加
  while (newBoard.length < BOARD_HEIGHT) {
    newBoard.unshift(Array(BOARD_WIDTH).fill(0));
  }

  return { newBoard, linesCleared };
};

// スコア計算
export const calculateScore = (linesCleared: number, level: number): number => {
  const baseScores = [0, 40, 100, 300, 1200];
  return baseScores[linesCleared] * level;
};

// レベル計算
export const calculateLevel = (totalLines: number): number => {
  return Math.floor(totalLines / 10) + 1;
};

// 落下速度計算（ミリ秒）
export const getDropSpeed = (level: number): number => {
  return Math.max(50, 1000 - (level - 1) * 50);
};
