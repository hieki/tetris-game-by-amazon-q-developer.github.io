// ゲーム状態管理のカスタムフック

import { useState, useCallback, useEffect, useRef } from 'react';
import type { GameState, Position } from '../types';
import {
  createInitialGameState,
  isValidPosition,
  placePiece,
  clearLines,
  calculateScore,
  calculateLevel,
  getDropSpeed,
} from '../gameLogic';
import { getRandomTetromino, rotateTetromino } from '../tetrominoes';

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(createInitialGameState);
  const dropTimeRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  // ピースを移動
  const movePiece = useCallback((deltaX: number, deltaY: number) => {
    setGameState(prevState => {
      if (prevState.gameOver || prevState.paused || !prevState.currentPiece) {
        return prevState;
      }

      const newPosition: Position = {
        x: prevState.currentPosition.x + deltaX,
        y: prevState.currentPosition.y + deltaY,
      };

      if (
        isValidPosition(prevState.board, prevState.currentPiece, newPosition)
      ) {
        return {
          ...prevState,
          currentPosition: newPosition,
        };
      }

      return prevState;
    });
  }, []);

  // ピースを回転
  const rotatePiece = useCallback(() => {
    setGameState(prevState => {
      if (prevState.gameOver || prevState.paused || !prevState.currentPiece) {
        return prevState;
      }

      const rotatedPiece = rotateTetromino(prevState.currentPiece);

      if (
        isValidPosition(
          prevState.board,
          rotatedPiece,
          prevState.currentPosition
        )
      ) {
        return {
          ...prevState,
          currentPiece: rotatedPiece,
        };
      }

      return prevState;
    });
  }, []);

  // ピースを一番下まで落とす
  const dropPiece = useCallback(() => {
    setGameState(prevState => {
      if (prevState.gameOver || prevState.paused || !prevState.currentPiece) {
        return prevState;
      }

      // 一番下まで落とす位置を計算
      let newY = prevState.currentPosition.y;
      while (
        isValidPosition(prevState.board, prevState.currentPiece, {
          x: prevState.currentPosition.x,
          y: newY + 1,
        })
      ) {
        newY++;
      }

      // ピースをボードに配置
      const newBoard = placePiece(prevState.board, prevState.currentPiece, {
        x: prevState.currentPosition.x,
        y: newY,
      });

      // 行を削除
      const { newBoard: clearedBoard, linesCleared } = clearLines(newBoard);

      // スコアとレベルを更新
      const newLines = prevState.lines + linesCleared;
      const newLevel = calculateLevel(newLines);
      const newScore =
        prevState.score + calculateScore(linesCleared, prevState.level);

      // 新しいピースの初期位置
      const nextPiece = prevState.nextPiece || getRandomTetromino();
      const newPiecePosition: Position = { x: Math.floor(10 / 2) - 1, y: 0 };

      // ゲームオーバー判定
      const gameOver = !isValidPosition(
        clearedBoard,
        nextPiece,
        newPiecePosition
      );

      return {
        ...prevState,
        board: clearedBoard,
        currentPiece: nextPiece,
        currentPosition: newPiecePosition,
        nextPiece: getRandomTetromino(),
        score: newScore,
        level: newLevel,
        lines: newLines,
        gameOver,
      };
    });
  }, []);

  // ピースを1マス下に移動（自動落下）
  const moveDown = useCallback(() => {
    setGameState(prevState => {
      if (prevState.gameOver || prevState.paused || !prevState.currentPiece) {
        return prevState;
      }

      const newPosition: Position = {
        x: prevState.currentPosition.x,
        y: prevState.currentPosition.y + 1,
      };

      // 下に移動できる場合は移動
      if (
        isValidPosition(prevState.board, prevState.currentPiece, newPosition)
      ) {
        return {
          ...prevState,
          currentPosition: newPosition,
        };
      }

      // 移動できない場合はピースを固定して新しいピースを生成
      // ピースをボードに配置
      const newBoard = placePiece(
        prevState.board,
        prevState.currentPiece,
        prevState.currentPosition
      );

      // 行を削除
      const { newBoard: clearedBoard, linesCleared } = clearLines(newBoard);

      // スコアとレベルを更新
      const newLines = prevState.lines + linesCleared;
      const newLevel = calculateLevel(newLines);
      const newScore =
        prevState.score + calculateScore(linesCleared, prevState.level);

      // 新しいピースの初期位置
      const nextPiece = prevState.nextPiece || getRandomTetromino();
      const newPiecePosition: Position = { x: Math.floor(10 / 2) - 1, y: 0 };

      // ゲームオーバー判定
      const gameOver = !isValidPosition(
        clearedBoard,
        nextPiece,
        newPiecePosition
      );

      return {
        ...prevState,
        board: clearedBoard,
        currentPiece: nextPiece,
        currentPosition: newPiecePosition,
        nextPiece: getRandomTetromino(),
        score: newScore,
        level: newLevel,
        lines: newLines,
        gameOver,
      };
    });
  }, []);

  // ゲームをリセット
  const resetGame = useCallback(() => {
    setGameState(createInitialGameState());
    dropTimeRef.current = 0;
    lastTimeRef.current = 0;
  }, []);

  // ゲームを一時停止/再開
  const togglePause = useCallback(() => {
    setGameState(prevState => ({
      ...prevState,
      paused: !prevState.paused,
    }));
  }, []);

  // ゲームループ
  useEffect(() => {
    let animationId: number;

    const gameLoop = (time: number) => {
      if (lastTimeRef.current === 0) {
        lastTimeRef.current = time;
      }

      const deltaTime = time - lastTimeRef.current;
      lastTimeRef.current = time;

      if (!gameState.gameOver && !gameState.paused) {
        dropTimeRef.current += deltaTime;
        const dropSpeed = getDropSpeed(gameState.level);

        if (dropTimeRef.current >= dropSpeed) {
          moveDown();
          dropTimeRef.current = 0;
        }
      }

      animationId = requestAnimationFrame(gameLoop);
    };

    animationId = requestAnimationFrame(gameLoop);

    return () => {
      cancelAnimationFrame(animationId);
    };
    // moveDownを依存関係に含めると無限ループが発生するため意図的に除外
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState.gameOver, gameState.paused, gameState.level]);

  return {
    gameState,
    movePiece,
    rotatePiece,
    dropPiece,
    resetGame,
    togglePause,
  };
};
