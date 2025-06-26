// キーボード入力処理のカスタムフック

import { useEffect, useCallback } from 'react';

interface KeyboardHandlers {
  onMoveLeft: () => void;
  onMoveRight: () => void;
  onMoveDown: () => void;
  onRotate: () => void;
  onDrop: () => void;
  onPause: () => void;
  onReset: () => void;
}

export const useKeyboard = (handlers: KeyboardHandlers) => {
  const handleKeyPress = useCallback(
    (event: KeyboardEvent) => {
      switch (event.code) {
        case 'ArrowLeft':
          event.preventDefault();
          handlers.onMoveLeft();
          break;
        case 'ArrowRight':
          event.preventDefault();
          handlers.onMoveRight();
          break;
        case 'ArrowDown':
          event.preventDefault();
          handlers.onMoveDown();
          break;
        case 'ArrowUp':
        case 'Space':
          event.preventDefault();
          handlers.onRotate();
          break;
        case 'Enter':
          event.preventDefault();
          handlers.onDrop();
          break;
        case 'KeyP':
          event.preventDefault();
          handlers.onPause();
          break;
        case 'KeyR':
          event.preventDefault();
          handlers.onReset();
          break;
        default:
          break;
      }
    },
    [handlers]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);
    return () => {
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, [handleKeyPress]);
};
