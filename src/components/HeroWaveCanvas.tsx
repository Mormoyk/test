import { useEffect, useRef } from 'react';

export function HeroWaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animFrame = 0;
    let width = 0;
    let height = 0;
    let time = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const waves = [
      { amp: 36, freq: 0.0028, speed: 0.012, yRatio: 0.64, color: 'rgba(56, 189, 248, 0.16)', width: 1.4 },
      { amp: 48, freq: 0.0021, speed: -0.009, yRatio: 0.7, color: 'rgba(37, 99, 235, 0.24)', width: 1.8 },
      { amp: 28, freq: 0.0036, speed: 0.016, yRatio: 0.76, color: 'rgba(13, 81, 145, 0.34)', width: 1.2 },
      { amp: 54, freq: 0.0017, speed: 0.007, yRatio: 0.82, color: 'rgba(125, 211, 252, 0.11)', width: 1 },
    ];

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      waves.forEach((w, idx) => {
        ctx.beginPath();
        const baseY = height * w.yRatio;
        for (let x = 0; x <= width; x += 14) {
          const y =
            baseY +
            Math.sin(x * w.freq + time * w.speed + idx * 1.4) * w.amp +
            Math.cos(x * w.freq * 0.55 - time * w.speed * 0.7) * (w.amp * 0.45);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = w.color;
        ctx.lineWidth = w.width;
        ctx.stroke();
      });

      if (!prefersReduced) {
        time += 1;
        animFrame = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', resize);
      if (animFrame) cancelAnimationFrame(animFrame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full z-0"
    />
  );
}
