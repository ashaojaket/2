import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ScrollCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function ScrollCard({ children, className = '', delay = 0 }: ScrollCardProps) {
  return (
    <motion.div
      className={`relative ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay, ease: 'easeOut' }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-amber-900/20 to-amber-800/10 rounded-lg blur-xl" />
      
      <div className="relative bg-gradient-to-b from-amber-50 via-amber-100 to-amber-50 rounded-lg border-4 border-amber-800/50 shadow-2xl overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-amber-800/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-amber-800/30 to-transparent" />
        
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-3 bg-gradient-to-r from-transparent via-amber-700 to-transparent rounded-full opacity-60" />
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-16 h-3 bg-gradient-to-r from-transparent via-amber-700 to-transparent rounded-full opacity-60" />

        <div className="relative p-8 md:p-12">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 left-4 w-20 h-20 border-2 border-amber-800 rounded-full" />
            <div className="absolute bottom-4 right-4 w-16 h-16 border-2 border-amber-800 rounded-full" />
          </div>
          
          {children}
        </div>
      </div>

      <motion.div
        className="absolute -top-2 -left-2 w-8 h-8 bg-gradient-to-br from-red-700 to-red-900 rounded-full shadow-lg border-2 border-red-600"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: delay + 0.3, type: 'spring', stiffness: 300 }}
      >
        <div className="absolute inset-1 bg-gradient-to-br from-red-500 to-red-700 rounded-full" />
      </motion.div>
      <motion.div
        className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-red-700 to-red-900 rounded-full shadow-lg border-2 border-red-600"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: delay + 0.4, type: 'spring', stiffness: 300 }}
      >
        <div className="absolute inset-1 bg-gradient-to-br from-red-500 to-red-700 rounded-full" />
      </motion.div>
      <motion.div
        className="absolute -bottom-2 -left-2 w-8 h-8 bg-gradient-to-br from-red-700 to-red-900 rounded-full shadow-lg border-2 border-red-600"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: delay + 0.5, type: 'spring', stiffness: 300 }}
      >
        <div className="absolute inset-1 bg-gradient-to-br from-red-500 to-red-700 rounded-full" />
      </motion.div>
      <motion.div
        className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-br from-red-700 to-red-900 rounded-full shadow-lg border-2 border-red-600"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: delay + 0.6, type: 'spring', stiffness: 300 }}
      >
        <div className="absolute inset-1 bg-gradient-to-br from-red-500 to-red-700 rounded-full" />
      </motion.div>
    </motion.div>
  );
}
