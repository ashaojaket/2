import { useEffect, useRef, useCallback } from 'react';
import type { Particle, ParticleSystemConfig } from '@/types';

interface ParticleCanvasProps {
  type: 'sakura' | 'light' | 'firefly' | 'mixed';
  count?: number;
  className?: string;
}

const defaultConfig: ParticleSystemConfig = {
  particleCount: 50,
  spawnRate: 2,
  gravity: 0.02,
  wind: 0.5,
  colors: ['#FFB7C5', '#FF69B4', '#FFC0CB', '#FFD700', '#87CEEB'],
};

export function ParticleCanvas({ type, count = 50, className = '' }: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number>();
  const configRef = useRef<ParticleSystemConfig>({ ...defaultConfig, particleCount: count });

  const createParticle = useCallback((particleType: Particle['type']): Particle => {
    const canvas = canvasRef.current;
    if (!canvas) return null as unknown as Particle;

    const baseParticle = {
      x: Math.random() * canvas.width,
      y: -20,
      vx: (Math.random() - 0.5) * 2,
      vy: Math.random() * 1 + 0.5,
      size: Math.random() * 8 + 4,
      opacity: Math.random() * 0.5 + 0.5,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.1,
      life: 0,
      maxLife: Math.random() * 200 + 300,
      type: particleType,
    };

    return baseParticle;
  }, []);

  const drawSakura = (ctx: CanvasRenderingContext2D, particle: Particle) => {
    ctx.save();
    ctx.translate(particle.x, particle.y);
    ctx.rotate(particle.rotation);
    ctx.globalAlpha = particle.opacity;

    ctx.beginPath();
    const petalSize = particle.size;
    for (let i = 0; i < 5; i++) {
      const angle = (i * Math.PI * 2) / 5;
      const x = Math.cos(angle) * petalSize;
      const y = Math.sin(angle) * petalSize;
      ctx.ellipse(x, y, petalSize * 0.6, petalSize * 0.3, angle, 0, Math.PI * 2);
    }
    ctx.fillStyle = '#FFB7C5';
    ctx.fill();
    ctx.strokeStyle = '#FF69B4';
    ctx.lineWidth = 0.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, petalSize * 0.2, 0, Math.PI * 2);
    ctx.fillStyle = '#FFD700';
    ctx.fill();

    ctx.restore();
  };

  const drawLightOrb = (ctx: CanvasRenderingContext2D, particle: Particle) => {
    ctx.save();
    ctx.globalAlpha = particle.opacity;

    const gradient = ctx.createRadialGradient(
      particle.x, particle.y, 0,
      particle.x, particle.y, particle.size
    );
    gradient.addColorStop(0, 'rgba(255, 215, 0, 0.8)');
    gradient.addColorStop(0.5, 'rgba(255, 182, 193, 0.4)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();

    ctx.restore();
  };

  const drawFirefly = (ctx: CanvasRenderingContext2D, particle: Particle) => {
    ctx.save();
    ctx.globalAlpha = particle.opacity * (0.5 + Math.sin(particle.life * 0.1) * 0.5);

    const gradient = ctx.createRadialGradient(
      particle.x, particle.y, 0,
      particle.x, particle.y, particle.size * 2
    );
    gradient.addColorStop(0, 'rgba(144, 238, 144, 0.9)');
    gradient.addColorStop(0.3, 'rgba(50, 205, 50, 0.6)');
    gradient.addColorStop(1, 'rgba(0, 100, 0, 0)');

    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size * 2, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size * 0.3, 0, Math.PI * 2);
    ctx.fillStyle = '#90EE90';
    ctx.fill();

    ctx.restore();
  };

  const updateParticle = (particle: Particle): boolean => {
    particle.x += particle.vx + configRef.current.wind * Math.sin(particle.life * 0.02);
    particle.y += particle.vy;
    particle.rotation += particle.rotationSpeed;
    particle.life++;

    if (particle.type === 'firefly') {
      particle.vx += (Math.random() - 0.5) * 0.1;
      particle.vy += (Math.random() - 0.5) * 0.1;
      particle.vx = Math.max(-1, Math.min(1, particle.vx));
      particle.vy = Math.max(-1, Math.min(1, particle.vy));
    }

    const canvas = canvasRef.current;
    if (!canvas) return false;

    return particle.life < particle.maxLife && particle.y < canvas.height + 50;
  };

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (particlesRef.current.length < configRef.current.particleCount && Math.random() < 0.1) {
      const types: Particle['type'][] = type === 'mixed' 
        ? ['sakura', 'light', 'firefly'] 
        : [type];
      const randomType = types[Math.floor(Math.random() * types.length)];
      particlesRef.current.push(createParticle(randomType));
    }

    particlesRef.current = particlesRef.current.filter(particle => {
      const alive = updateParticle(particle);
      if (alive) {
        switch (particle.type) {
          case 'sakura':
            drawSakura(ctx, particle);
            break;
          case 'light':
            drawLightOrb(ctx, particle);
            break;
          case 'firefly':
            drawFirefly(ctx, particle);
            break;
        }
      }
      return alive;
    });

    animationRef.current = requestAnimationFrame(animate);
  }, [type, createParticle]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [animate]);

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 pointer-events-none ${className}`}
      style={{ zIndex: 1 }}
    />
  );
}
