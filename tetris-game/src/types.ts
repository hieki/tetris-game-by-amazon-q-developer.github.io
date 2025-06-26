// テトリスゲームの型定義

export type CellType = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface Position {
  x: number;
  y: number;
}

export interface TetrominoShape {
  shape: number[][];
  color: CellType;
}

export interface GameState {
  board: CellType[][];
  currentPiece: TetrominoShape | null;
  currentPosition: Position;
  nextPiece: TetrominoShape | null;
  score: number;
  level: number;
  lines: number;
  gameOver: boolean;
  paused: boolean;
}

export interface GameStats {
  score: number;
  level: number;
  lines: number;
}
