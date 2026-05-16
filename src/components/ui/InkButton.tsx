import { motion } from 'framer-motion';
import { ReactNode, useState } from 'react';

interface InkButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
}

export function InkButton({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
}: InkButtonProps) {
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);

  const variantStyles = {
    primary: 'bg-gradient-to-br from-red-600 via-red-700 to-red-800 border-red-500 hover:from-red-500 hover:via-red-600 hover:to-red-700',
    secondary: 'bg-gradient-to-br from-amber-700 via-amber-800 to-amber-900 border-amber-600 hover:from-amber-600 hover:via-amber-700 hover:to-amber-800',
    danger: 'bg-gradient-to-br from-gray-700 via-gray-800 to-gray-900 border-gray-600 hover:from-gray-600 hover:via-gray-700 hover:to-gray-800',
  };

  const sizeStyles = {
    sm: 'px-6 py-2 text-sm',
    md: 'px-8 py-3 text-base',
    lg: 'px-12 py-4 text-lg',
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();

    setRipples(prev => [...prev, { x, y, id }]);

    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== id));
    }, 1000);

    onClick?.();
  };

  return (
    <motion.button
      className={`
        relative overflow-hidden rounded-lg border-2 text-white font-bold
        shadow-lg transition-all duration-300
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
      onClick={handleClick}
      disabled={disabled}
      whileHover={!disabled ? { scale: 1.05, boxShadow: '0 0 30px rgba(220, 38, 38, 0.5)' } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>

      {ripples.map(ripple => (
        <motion.span
          key={ripple.id}
          className="absolute bg-white/30 rounded-full pointer-events-none"
          style={{
            left: ripple.x,
            top: ripple.y,
            transform: 'translate(-50%, -50%)',
          }}
          initial={{ width: 0, height: 0, opacity: 1 }}
          animate={{ width: 300, height: 300, opacity: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      ))}

      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-transparent via-white/10 to-transparent"
        initial={{ y: '100%' }}
        whileHover={{ y: '0%' }}
        transition={{ duration: 0.3 }}
      />

      <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      </div>
    </motion.button>
  );
}

interface HeartButtonProps {
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

export function HeartButton({ onClick, className = '', disabled = false }: HeartButtonProps) {
  const [clicked, setClicked] = useState(false);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; angle: number }[]>([]);

  const handleClick = () => {
    if (disabled || clicked) return;

    setClicked(true);

    const newParticles = Array.from({ length: 12 }, (_, i) => ({
      id: Date.now() + i,
      x: 50,
      y: 50,
      angle: (i * 30) * (Math.PI / 180),
    }));
    setParticles(newParticles);

    setTimeout(() => {
      setParticles([]);
    }, 1500);

    onClick?.();
  };

  return (
    <motion.button
      className={`
        relative w-32 h-32 md:w-40 md:h-40 rounded-full
        bg-gradient-to-br from-red-500 via-pink-500 to-red-600
        border-4 border-red-400
        shadow-2xl
        ${disabled || clicked ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}
        ${className}
      `}
      onClick={handleClick}
      disabled={disabled || clicked}
      whileHover={!disabled && !clicked ? { 
        scale: 1.1, 
        boxShadow: '0 0 50px rgba(236, 72, 153, 0.6), 0 0 100px rgba(239, 68, 68, 0.4)' 
      } : {}}
      whileTap={!disabled && !clicked ? { scale: 0.9 } : {}}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
    >
      <motion.div
        className="absolute inset-2 rounded-full bg-gradient-to-br from-red-400 via-pink-400 to-red-500"
        animate={clicked ? { scale: [1, 1.2, 1] } : {}}
        transition={{ duration: 0.5 }}
      />

      <svg
        viewBox="0 0 24 24"
        className="absolute inset-0 w-full h-full p-6 md:p-8 text-white drop-shadow-lg"
        fill="currentColor"
      >
        <motion.path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, ease: 'easeInOut' }}
        />
      </svg>

      <motion.div
        className="absolute inset-0 rounded-full"
        animate={clicked ? {
          boxShadow: [
            '0 0 0 0 rgba(236, 72, 153, 0.7)',
            '0 0 0 30px rgba(236, 72, 153, 0)',
          ],
        } : {}}
        transition={{ duration: 0.6 }}
      />

      {particles.map(particle => (
        <motion.div
          key={particle.id}
          className="absolute w-3 h-3 bg-pink-400 rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
          initial={{ 
            x: 0, 
            y: 0, 
            opacity: 1, 
            scale: 1 
          }}
          animate={{ 
            x: Math.cos(particle.angle) * 100,
            y: Math.sin(particle.angle) * 100,
            opacity: 0,
            scale: 0,
          }}
          transition={{ 
            duration: 1.5, 
            ease: 'easeOut' 
          }}
        />
      ))}

      <motion.div
        className="absolute inset-0 rounded-full opacity-0"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)',
        }}
        animate={clicked ? { opacity: [0, 1, 0] } : {}}
        transition={{ duration: 0.5 }}
      />
    </motion.button>
  );
}
