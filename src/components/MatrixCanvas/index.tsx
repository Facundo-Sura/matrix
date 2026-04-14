'use client';

import { useRef, useEffect } from 'react';
import { useMatrixRain } from '@/hooks/useMatrixRain';
import styles from './MatrixCanvas.module.css';

export default function MatrixCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useMatrixRain(canvasRef, {
    fontSize: 14,
    speed: 33, // ~30fps
  });

  return (
    <canvas
      ref={canvasRef}
      className={styles.canvas}
      aria-hidden="true"
    />
  );
}
