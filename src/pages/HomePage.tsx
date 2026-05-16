import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Copy, Check, Share2, Heart } from 'lucide-react';
import { WuxiaBackground } from '@/components/scenes/WuxiaBackground';
import { ParticleCanvas } from '@/components/particles/ParticleCanvas';
import { ScrollCard } from '@/components/ui/ScrollCard';
import { InkButton } from '@/components/ui/InkButton';
import { Notification, LoveNotification } from '@/components/ui/Notification';
import { useProposalStore } from '@/hooks/useProposalStore';
import { useBroadcast } from '@/hooks/useBroadcast';
import type { Message } from '@/types';

const templates = [
  '愿与君共赏燕云月，携手江湖度余生。',
  '燕云十六声，声声入我心。愿得一人心，白首不相离。',
  '江湖路远，有你相伴，便是最美的风景。',
  '愿做你手中的剑，护你一世周全。',
];

export function HomePage() {
  const navigate = useNavigate();
  const [content, setContent] = useState('');
  const [linkGenerated, setLinkGenerated] = useState(false);
  const [shareLink, setShareLink] = useState('');
  const [copied, setCopied] = useState(false);
  const [notification, setNotification] = useState({ visible: false, message: '' });
  const [loveNotification, setLoveNotification] = useState({ visible: false, message: '', from: '' });
  
  const { createProposal, proposals, messages } = useProposalStore();
  const { broadcastProposal, broadcastNotification } = useBroadcast();

  useEffect(() => {
    const handleBroadcast = (event: MessageEvent) => {
      const { type, payload } = event.data;
      
      if (type === 'response_sent') {
        const response = payload as { proposalId: string; status: string; message: string };
        if (response.status === 'accepted') {
          setLoveNotification({
            visible: true,
            message: response.message || '对方接受了你的表白！',
            from: '心上人',
          });
        } else {
          setNotification({
            visible: true,
            message: response.message || '对方回应了你的表白',
          });
        }
      }
    };

    const channel = new BroadcastChannel('wuxia_proposal_channel');
    channel.onmessage = handleBroadcast;

    return () => channel.close();
  }, []);

  const handleGenerateLink = () => {
    if (!content.trim()) {
      setNotification({ visible: true, message: '请输入表白内容' });
      return;
    }

    const proposal = createProposal(content);
    broadcastProposal(proposal);

    const link = `${window.location.origin}/accept/${proposal.id}`;
    setShareLink(link);
    setLinkGenerated(true);
    setNotification({ visible: true, message: '表白链接已生成！' });
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setNotification({ visible: true, message: '复制失败，请手动复制' });
    }
  };

  const handleSelectTemplate = (template: string) => {
    setContent(template);
  };

  const handleNewProposal = () => {
    setContent('');
    setLinkGenerated(false);
    setShareLink('');
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Debug: Simple background first */}
      <div className="fixed inset-0 bg-gradient-to-b from-slate-900 via-indigo-900 to-slate-900" style={{ zIndex: 0 }} />
      
      <WuxiaBackground />
      <ParticleCanvas type="mixed" count={40} />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12">
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h1
            className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-pink-200 to-amber-200 mb-4"
            style={{ fontFamily: 'serif' }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            燕云十六声
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-amber-100/80"
            style={{ fontFamily: 'serif' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            以剑为笔，以心为墨，书写你的情缘
          </motion.p>
        </motion.div>

        <ScrollCard className="w-full max-w-2xl mb-8" delay={0.5}>
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
            >
              <label className="block text-amber-900 text-lg font-medium mb-3" style={{ fontFamily: 'serif' }}>
                📜 书写你的心意
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="在此写下你的心声..."
                className="w-full h-32 p-4 bg-amber-50/80 border-2 border-amber-700/30 rounded-lg text-amber-900 placeholder-amber-700/50 focus:outline-none focus:border-amber-600 resize-none"
                style={{ fontFamily: 'serif' }}
                disabled={linkGenerated}
              />
            </motion.div>

            {!linkGenerated && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
              >
                <label className="block text-amber-900 text-sm font-medium mb-2" style={{ fontFamily: 'serif' }}>
                  或选择诗意模板：
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {templates.map((template, index) => (
                    <motion.button
                      key={index}
                      className="p-3 text-left text-sm bg-amber-100/50 hover:bg-amber-200/50 border border-amber-600/30 rounded-lg text-amber-800 transition-colors"
                      style={{ fontFamily: 'serif' }}
                      onClick={() => handleSelectTemplate(template)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {template}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {linkGenerated ? (
              <motion.div
                className="space-y-4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="p-4 bg-green-100/50 border-2 border-green-600/30 rounded-lg">
                  <p className="text-green-800 text-sm mb-2" style={{ fontFamily: 'serif' }}>
                    ✨ 表白链接已生成！分享给心上人吧 ✨
                  </p>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={shareLink}
                      readOnly
                      className="flex-1 p-2 bg-white/80 border border-green-500/30 rounded text-sm text-gray-700"
                    />
                    <motion.button
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        copied 
                          ? 'bg-green-600 text-white' 
                          : 'bg-amber-600 hover:bg-amber-700 text-white'
                      }`}
                      onClick={handleCopyLink}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {copied ? <Check size={20} /> : <Copy size={20} />}
                    </motion.button>
                  </div>
                </div>

                <div className="flex gap-4 justify-center">
                  <InkButton
                    variant="secondary"
                    size="sm"
                    onClick={handleNewProposal}
                  >
                    <Share2 size={18} />
                    重新编辑
                  </InkButton>
                </div>
              </motion.div>
            ) : (
              <motion.div
                className="flex justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <InkButton
                  onClick={handleGenerateLink}
                  size="lg"
                >
                  <Heart size={24} />
                  生成表白链接
                </InkButton>
              </motion.div>
            )}
          </div>
        </ScrollCard>

        {proposals.length > 0 && (
          <motion.div
            className="w-full max-w-2xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
          >
            <div className="bg-black/20 backdrop-blur-sm rounded-lg p-4 border border-amber-600/30">
              <h3 className="text-amber-200 font-medium mb-3" style={{ fontFamily: 'serif' }}>
                📋 我的表白记录
              </h3>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {proposals.map((proposal) => (
                  <div
                    key={proposal.id}
                    className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-amber-600/20"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-amber-100 text-sm truncate">{proposal.content}</p>
                      <p className="text-amber-300/60 text-xs mt-1">
                        {new Date(proposal.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <span
                      className={`ml-3 px-2 py-1 rounded text-xs ${
                        proposal.status === 'accepted'
                          ? 'bg-green-600/50 text-green-100'
                          : proposal.status === 'rejected'
                          ? 'bg-red-600/50 text-red-100'
                          : 'bg-amber-600/50 text-amber-100'
                      }`}
                    >
                      {proposal.status === 'accepted' ? '已接受' : proposal.status === 'rejected' ? '已拒绝' : '等待中'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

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
        onClose={() => setNotification({ visible: false, message: '' })}
      />

      <LoveNotification
        message={loveNotification.message}
        from={loveNotification.from}
        visible={loveNotification.visible}
        onClose={() => setLoveNotification({ visible: false, message: '', from: '' })}
      />
    </div>
  );
}
