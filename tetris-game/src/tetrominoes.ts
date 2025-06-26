// テトロミノの定義

import type { TetrominoShape } from './types';

// テトロミノの形状定義
export const TETROMINOES: TetrominoShape[] = [
  // I-piece (水色)
  {
    shape: [
      [0, 0, 0, 0],
      [1, 1, 1, 1],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    color: 1,
  },
  // O-piece (黄色)
  {
    shape: [
      [1, 1],
      [1, 1],
    ],
    color: 2,
  },
  // T-piece (紫)
  {
    shape: [
      [0, 1, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
    color: 3,
  },
  // S-piece (緑)
  {
    shape: [
      [0, 1, 1],
      [1, 1, 0],
      [0, 0, 0],
    ],
    color: 4,
  },
  // Z-piece (赤)
  {
    shape: [
      [1, 1, 0],
      [0, 1, 1],
      [0, 0, 0],
    ],
    color: 5,
  },
  // J-piece (青)
  {
    shape: [
      [1, 0, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
    color: 6,
  },
  // L-piece (オレンジ)
  {
    shape: [
      [0, 0, 1],
      [1, 1, 1],
      [0, 0, 0],
    ],
    color: 7,
  },
];

// ランダムなテトロミノを取得
export const getRandomTetromino = (): TetrominoShape => {
  const randomIndex = Math.floor(Math.random() * TETROMINOES.length);
  return JSON.parse(JSON.stringify(TETROMINOES[randomIndex]));
};

// テトロミノを90度回転
export const rotateTetromino = (tetromino: TetrominoShape): TetrominoShape => {
  const { shape, color } = tetromino;
  const size = shape.length;
  const rotated = Array(size)
    .fill(null)
    .map(() => Array(size).fill(0));

  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      rotated[j][size - 1 - i] = shape[i][j];
    }
  }

  return { shape: rotated, color };
};
