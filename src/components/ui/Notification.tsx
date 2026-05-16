import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart } from 'lucide-react';

interface NotificationProps {
  message: string;
  type?: 'success' | 'info' | 'love';
  onClose?: () => void;
  visible: boolean;
}

export function Notification({ message, type = 'info', onClose, visible }: NotificationProps) {
  const typeStyles = {
    success: {
      bg: 'from-green-800/90 via-green-700/90 to-green-800/90',
      border: 'border-green-500',
      icon: '💚',
    },
    info: {
      bg: 'from-amber-800/90 via-amber-700/90 to-amber-800/90',
      border: 'border-amber-500',
      icon: '📜',
    },
    love: {
      bg: 'from-red-800/90 via-pink-700/90 to-red-800/90',
      border: 'border-pink-500',
      icon: '💕',
    },
  };

  const style = typeStyles[type];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed top-8 right-8 z-50 max-w-md"
          initial={{ opacity: 0, x: 100, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 100, scale: 0.8 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        >
          <div
            className={`
              relative bg-gradient-to-br ${style.bg} backdrop-blur-md
              border-2 ${style.border} rounded-lg shadow-2xl
              p-6 pr-12
            `}
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            
            <div className="flex items-start gap-4">
              <motion.span
                className="text-3xl"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 300 }}
              >
                {style.icon}
              </motion.span>
              
              <div className="flex-1">
                <motion.p
                  className="text-white text-lg font-medium"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {message}
                </motion.p>
              </div>
            </div>

            <motion.button
              className="absolute top-3 right-3 p-1 text-white/60 hover:text-white transition-colors"
              onClick={onClose}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              <X size={20} />
            </motion.button>

            <motion.div
              className="absolute bottom-0 left-0 h-1 bg-white/50 rounded-full"
              initial={{ width: '100%' }}
              animate={{ width: '0%' }}
              transition={{ duration: 5, ease: 'linear' }}
              onAnimationComplete={onClose}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface LoveNotificationProps {
  message: string;
  from?: string;
  visible: boolean;
  onClose?: () => void;
}

export function LoveNotification({ message, from, visible, onClose }: LoveNotificationProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative max-w-lg mx-4"
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 10 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            onClick={e => e.stopPropagation()}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-red-500/20 rounded-2xl blur-2xl" />
            
            <div className="relative bg-gradient-to-br from-pink-900/95 via-red-900/95 to-pink-900/95 backdrop-blur-md border-2 border-pink-400/50 rounded-2xl shadow-2xl p-8">
              <motion.div
                className="absolute -top-6 left-1/2 -translate-x-1/2"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: 'spring', stiffness: 300 }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-red-500 rounded-full flex items-center justify-center shadow-lg">
                  <Heart className="w-6 h-6 text-white" fill="white" />
                </div>
              </motion.div>

              <motion.div
                className="text-center mt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <h3 className="text-2xl font-bold text-pink-200 mb-4">
                  ✨ 收到回应 ✨
                </h3>
                <p className="text-white text-lg mb-4">{message}</p>
                {from && (
                  <p className="text-pink-300 text-sm">
                    —— {from}
                  </p>
                )}
              </motion.div>

              <motion.div
                className="flex justify-center mt-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <motion.button
                  className="px-8 py-3 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-full font-medium shadow-lg hover:shadow-xl transition-shadow"
                  onClick={onClose}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  知道了 💕
                </motion.button>
              </motion.div>

              <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-pink-400/30 rounded-tl-lg" />
              <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-pink-400/30 rounded-tr-lg" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-pink-400/30 rounded-bl-lg" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-pink-400/30 rounded-br-lg" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
