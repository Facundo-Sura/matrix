'use client';

import { useEffect, useRef, useCallback } from 'react';

interface MatrixRainOptions {
  characterSet?: string;
  fontSize?: number;
  columns?: number;
  speed?: number;
}

export function useMatrixRain(canvasRef: React.RefObject<HTMLCanvasElement | null>, options: MatrixRainOptions = {}) {
  const {
    characterSet = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    fontSize = 16,
    speed = 50,
  } = options;

  const animationRef = useRef<NodeJS.Timeout | null>(null);
  const dropsRef = useRef<number[]>([]);
  const columnsRef = useRef<number>(0);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Semi-transparent black to create trail effect
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Green text
    ctx.fillStyle = '#00FF41';
    ctx.font = `${fontSize}px monospace`;

    const columnWidth = fontSize;
    const columns = columnsRef.current;

    for (let i = 0; i < columns; i++) {
      // Random character from set
      const char = characterSet[Math.floor(Math.random() * characterSet.length)];
      
      // Calculate x and y positions
      const x = i * columnWidth;
      const y = dropsRef.current[i] * fontSize;

      // First character of each column is brighter
      if (dropsRef.current[i] > 0) {
        // Create gradient effect for the drop
        const opacity = Math.min(1, (dropsRef.current[i] * fontSize) / canvas.height + 0.3);
        ctx.fillStyle = `rgba(0, 255, 65, ${opacity})`;
      } else {
        ctx.fillStyle = '#00FF41';
      }

      ctx.fillText(char, x, y);

      // Reset drop to top randomly with some delay
      if (y > canvas.height && Math.random() > 0.975) {
        dropsRef.current[i] = 0;
      }
      dropsRef.current[i]++;
    }
  }, [canvasRef, characterSet, fontSize]);

  const animate = useCallback(() => {
    draw();
    animationRef.current = setTimeout(() => {
      requestAnimationFrame(animate);
    }, speed);
  }, [draw, speed]);

  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const columnWidth = fontSize;
    columnsRef.current = Math.floor(canvas.width / columnWidth);
    
    // Initialize drops array if needed
    if (dropsRef.current.length !== columnsRef.current) {
      dropsRef.current = Array(columnsRef.current).fill(0);
    }
  }, [canvasRef, fontSize]);

  useEffect(() => {
    // Check for reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.style.display = 'none';
      }
      return;
    }

    resize();
    animate();

    window.addEventListener('resize', resize);

    // Pause animation when tab is not visible
    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (animationRef.current) {
          clearTimeout(animationRef.current);
          animationRef.current = null;
        }
      } else {
        if (!animationRef.current) {
          animate();
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      if (animationRef.current) {
        clearTimeout(animationRef.current);
      }
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [canvasRef, resize, animate]);
}
