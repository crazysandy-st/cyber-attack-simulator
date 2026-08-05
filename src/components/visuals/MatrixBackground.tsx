import React, { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

export const MatrixBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme, reducedMotion, matrixMode } = useTheme();

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Characters for Matrix stream
    const chars = '010101010101ABCDEFGHIJKLMNOPQRSTUVWXYZ<>/{}[]=$#@!%&*';
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops: number[] = Array(columns).fill(1);

    const draw = () => {
      // Fade effect
      ctx.fillStyle = 'rgba(2, 4, 9, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Color selection based on theme
      if (matrixMode || theme === 'matrix-green') {
        ctx.fillStyle = '#00FF66';
      } else if (theme === 'red-team') {
        ctx.fillStyle = '#FF3344';
      } else {
        ctx.fillStyle = '#00BFFF';
      }

      ctx.font = `${fontSize}px Fira Code, monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillText(text, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [theme, reducedMotion, matrixMode]);

  if (reducedMotion) {
    return <div className="fixed inset-0 pointer-events-none bg-[#020409]" />;
  }

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-25"
    />
  );
};
