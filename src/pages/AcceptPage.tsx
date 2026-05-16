import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X, Send, ArrowLeft } from 'lucide-react';
import { WuxiaBackground } from '@/components/scenes/WuxiaBackground';
import { ParticleCanvas } from '@/components/particles/ParticleCanvas';
import { ScrollCard } from '@/components/ui/ScrollCard';
import { HeartButton, InkButton } from '@/components/ui/InkButton';
import { Notification } from '@/components/ui/Notification';
import { useProposalStore } from '@/hooks/useProposalStore';
import { useBroadcast } from '@/hooks/useBroadcast';
import type { ProposalData } from '@/types';

export function AcceptPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [proposal, setProposal] = useState<ProposalData | null>(null);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [responseMessage, setResponseMessage] = useState('');
  const [showResponseInput, setShowResponseInput] = useState(false);
  const [notification, setNotification] = useState({ visible: false, message: '' });
  const [hasResponded, setHasResponded] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  const { proposals, getProposal, updateProposalStatus } = useProposalStore();
  const { broadcastResponse } = useBroadcast();

  useEffect(() => {
    if (id) {
      const foundProposal = getProposal(id);
      if (foundProposal) {
        setProposal(foundProposal);
      } else {
        const storedProposals = JSON.parse(localStorage.getItem('wuxia_proposals') || '[]');
        const stored = storedProposals.find((p: ProposalData) => p.id === id);
        if (stored) {
          setProposal(stored);
        }
      }
    }
  }, [id, getProposal, proposals]);

  useEffect(() => {
    if (proposal && isTyping) {
      let index = 0;
      const text = proposal.content;
      const timer = setInterval(() => {
        if (index < text.length) {
          setDisplayedText(text.slice(0, index + 1));
          index++;
        } else {
          setIsTyping(false);
          clearInterval(timer);
        }
      }, 80);

      return () => clearInterval(timer);
    }
  }, [proposal, isTyping]);

  const handleAccept = () => {
    if (!proposal || hasResponded) return;

    setShowCelebration(true);
    setHasResponded(true);
    
    const message = responseMessage || '我愿意！';
    updateProposalStatus(proposal.id, 'accepted', message);
    broadcastResponse(proposal.id, 'accepted', message);

    setTimeout(() => {
      setShowCelebration(false);
      setNotification({ visible: true, message: '💕 你的回应已送达！' });
    }, 2000);
  };

  const handleReject = () => {
    if (!proposal || hasResponded) return;

    setHasResponded(true);
    const message = responseMessage || '抱歉...';
    updateProposalStatus(proposal.id, 'rejected', message);
    broadcastResponse(proposal.id, 'rejected', message);
    
    setNotification({ visible: true, message: '你的回应已送达' });
  };

  const handleBack = () => {
    navigate('/');
  };

  if (!proposal) {
    return (
      <div className="min-h-screen relative overflow-hidden">
        <WuxiaBackground />
        <ParticleCanvas type="light" count={30} />
        
        <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
          <ScrollCard className="max-w-md text-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <p className="text-amber-900 text-lg mb-6" style={{ fontFamily: 'serif' }}>
                未找到表白内容，可能链接已失效...
              </p>
              <InkButton onClick={handleBack} variant="secondary">
                <ArrowLeft size={20} />
                返回首页
              </InkButton>
            </motion.div>
          </ScrollCard>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <WuxiaBackground />
      <ParticleCanvas type={showCelebration ? 'sakura' : 'light'} count={showCelebration ? 80 : 30} />

      <AnimatePresence>
        {showCelebration && (
          <motion.div
            className="fixed inset-0 z-30 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {Array.from({ length: 50 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-4xl"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: '-50px',
                }}
                initial={{ y: -50, opacity: 1, rotate: 0 }}
                animate={{
                  y: window.innerHeight + 100,
                  opacity: [1, 1, 0],
                  rotate: Math.random() * 360,
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  delay: Math.random() * 0.5,
                  ease: 'easeIn',
                }}
              >
                {['💕', '💖', '✨', '🌸', '💝'][Math.floor(Math.random() * 5)]}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12">
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h1
            className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-200 via-amber-200 to-pink-200 mb-4"
            style={{ fontFamily: 'serif' }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            💌 收到一份心意 💌
          </motion.h1>
          <motion.p
            className="text-lg text-amber-100/80"
            style={{ fontFamily: 'serif' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            来自燕云江湖的深情告白
          </motion.p>
        </motion.div>

        <ScrollCard className="w-full max-w-2xl mb-8" delay={0.5}>
          <div className="space-y-6">
            <motion.div
              className="text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <p className="text-amber-700 text-sm mb-4" style={{ fontFamily: 'serif' }}>
                —— 表白内容 ——
              </p>
              <div className="min-h-[100px] flex items-center justify-center">
                <motion.p
                  className="text-2xl md:text-3xl text-amber-900 font-medium leading-relaxed"
                  style={{ fontFamily: 'serif' }}
                >
                  {displayedText}
                  {isTyping && (
                    <motion.span
                      className="inline-block w-0.5 h-6 bg-amber-800 ml-1"
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                    />
                  )}
                </motion.p>
              </div>
            </motion.div>

            {!isTyping && !hasResponded && (
              <>
                <motion.div
                  className="flex justify-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, type: 'spring' }}
                >
                  <HeartButton onClick={handleAccept} />
                </motion.div>

                <motion.div
                  className="text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  <p className="text-amber-700/70 text-sm mb-3" style={{ fontFamily: 'serif' }}>
                    点击爱心接受表白 💕
                  </p>
                  <div className="flex justify-center gap-4">
                    <InkButton
                      variant="secondary"
                      size="sm"
                      onClick={() => setShowResponseInput(!showResponseInput)}
                    >
                      <Send size={18} />
                      附言
                    </InkButton>
                    <InkButton
                      variant="danger"
                      size="sm"
                      onClick={handleReject}
                    >
                      <X size={18} />
                      婉拒
                    </InkButton>
                  </div>
                </motion.div>

                <AnimatePresence>
                  {showResponseInput && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <textarea
                        value={responseMessage}
                        onChange={(e) => setResponseMessage(e.target.value)}
                        placeholder="写下你想说的话..."
                        className="w-full h-24 p-4 bg-amber-50/80 border-2 border-amber-700/30 rounded-lg text-amber-900 placeholder-amber-700/50 focus:outline-none focus:border-amber-600 resize-none"
                        style={{ fontFamily: 'serif' }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            )}

            {hasResponded && (
              <motion.div
                className="text-center py-8"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring' }}
              >
                <motion.div
                  className="text-6xl mb-4"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  {proposal.status === 'accepted' ? '💕' : '🌸'}
                </motion.div>
                <p className="text-xl text-amber-900" style={{ fontFamily: 'serif' }}>
                  {proposal.status === 'accepted' 
                    ? '愿你们在燕云江湖中，携手共度美好时光！' 
                    : '江湖路远，愿各自安好。'}
                </p>
                <div className="mt-6">
                  <InkButton onClick={handleBack} variant="secondary">
                    <ArrowLeft size={20} />
                    返回首页
                  </InkButton>
                </div>
              </motion.div>
            )}
          </div>
        </ScrollCard>

        <motion.p
          className="absolute bottom-4 text-amber-200/40 text-sm"
          style={{ fontFamily: 'serif' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          燕云十六声 · 情缘系统
        </motion.p>
      </div>

      <Notification
        message={notification.message}
        visible={notification.visible}
        type="love"
        onClose={() => setNotification({ visible: false, message: '' })}
      />
    </div>
  );
}
