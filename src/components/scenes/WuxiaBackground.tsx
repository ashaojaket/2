import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export function WuxiaBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawBackground();
    };

    const drawBackground = () => {
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#0a0a0f');
      gradient.addColorStop(0.3, '#1a1a2e');
      gradient.addColorStop(0.6, '#16213e');
      gradient.addColorStop(1, '#0f0f1a');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      drawMountains(ctx, canvas.width, canvas.height);
      drawMoon(ctx, canvas.width, canvas.height);
      drawClouds(ctx, canvas.width, canvas.height);
    };

    const drawMountains = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
      const mountainLayers = [
        { y: height * 0.7, color: 'rgba(20, 20, 30, 0.9)', amplitude: 80, frequency: 0.003 },
        { y: height * 0.6, color: 'rgba(30, 30, 45, 0.8)', amplitude: 100, frequency: 0.004 },
        { y: height * 0.5, color: 'rgba(40, 40, 60, 0.7)', amplitude: 120, frequency: 0.005 },
        { y: height * 0.4, color: 'rgba(50, 50, 75, 0.6)', amplitude: 140, frequency: 0.006 },
      ];

      mountainLayers.forEach(layer => {
        ctx.beginPath();
        ctx.moveTo(0, height);

        for (let x = 0; x <= width; x += 2) {
          const y = layer.y + Math.sin(x * layer.frequency) * layer.amplitude 
                    + Math.sin(x * layer.frequency * 2) * (layer.amplitude * 0.5);
          ctx.lineTo(x, y);
        }

        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = layer.color;
        ctx.fill();
      });
    };

    const drawMoon = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
      const moonX = width * 0.8;
      const moonY = height * 0.15;
      const moonRadius = Math.min(width, height) * 0.08;

      const moonGlow = ctx.createRadialGradient(moonX, moonY, 0, moonX, moonY, moonRadius * 3);
      moonGlow.addColorStop(0, 'rgba(255, 250, 240, 0.3)');
      moonGlow.addColorStop(0.5, 'rgba(255, 250, 240, 0.1)');
      moonGlow.addColorStop(1, 'rgba(255, 250, 240, 0)');
      ctx.fillStyle = moonGlow;
      ctx.beginPath();
      ctx.arc(moonX, moonY, moonRadius * 3, 0, Math.PI * 2);
      ctx.fill();

      const moonGradient = ctx.createRadialGradient(
        moonX - moonRadius * 0.3, moonY - moonRadius * 0.3, 0,
        moonX, moonY, moonRadius
      );
      moonGradient.addColorStop(0, '#FFFEF0');
      moonGradient.addColorStop(0.5, '#F5F5DC');
      moonGradient.addColorStop(1, '#E8E4D0');
      ctx.fillStyle = moonGradient;
      ctx.beginPath();
      ctx.arc(moonX, moonY, moonRadius, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(200, 195, 180, 0.3)';
      ctx.beginPath();
      ctx.arc(moonX - moonRadius * 0.2, moonY + moonRadius * 0.1, moonRadius * 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(moonX + moonRadius * 0.3, moonY - moonRadius * 0.2, moonRadius * 0.1, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawClouds = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
      const clouds = [
        { x: width * 0.1, y: height * 0.2, size: 60 },
        { x: width * 0.3, y: height * 0.15, size: 80 },
        { x: width * 0.6, y: height * 0.25, size: 50 },
        { x: width * 0.85, y: height * 0.3, size: 70 },
      ];

      clouds.forEach(cloud => {
        ctx.save();
        ctx.globalAlpha = 0.15;

        const cloudGradient = ctx.createRadialGradient(
          cloud.x, cloud.y, 0,
          cloud.x, cloud.y, cloud.size
        );
        cloudGradient.addColorStop(0, 'rgba(200, 200, 220, 0.8)');
        cloudGradient.addColorStop(1, 'rgba(200, 200, 220, 0)');

        ctx.fillStyle = cloudGradient;
        ctx.beginPath();
        ctx.arc(cloud.x, cloud.y, cloud.size, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(cloud.x - cloud.size * 0.5, cloud.y + cloud.size * 0.2, cloud.size * 0.6, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(cloud.x + cloud.size * 0.4, cloud.y + cloud.size * 0.1, cloud.size * 0.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      });
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0"
        style={{ zIndex: 0 }}
      />
      <motion.div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.3) 100%)',
          zIndex: 0,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      />
      <motion.div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, rgba(139, 69, 19, 0.05) 50%, transparent 100%)',
          zIndex: 0,
        }}
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </>
  );
}
