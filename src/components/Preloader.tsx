import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [stage, setStage] = useState<'sweep' | 'part' | 'done'>('sweep');

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setStage('done');
      onComplete();
      return;
    }

    const partTimer = window.setTimeout(() => {
      setStage('part');
    }, 1050);

    const doneTimer = window.setTimeout(() => {
      setStage('done');
      onComplete();
    }, 1750);

    return () => {
      window.clearTimeout(partTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  if (stage === 'done') return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[100] pointer-events-none flex flex-col"
        aria-hidden="true"
      >
        {/* Top Obsidian Curtain */}
        <motion.div
          className="flex-1 bg-[#0B0B0D] border-b border-[#D4AF37]/20"
          initial={{ y: 0 }}
          animate={{ y: stage === 'part' ? '-100%' : 0 }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
        />

        {/* Bottom Obsidian Curtain */}
        <motion.div
          className="flex-1 bg-[#0B0B0D] border-t border-[#D4AF37]/20"
          initial={{ y: 0 }}
          animate={{ y: stage === 'part' ? '100%' : 0 }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
        />

        {/* Centered Animated Wordmark */}
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center px-6"
          initial={{ opacity: 1 }}
          animate={{
            opacity: stage === 'part' ? 0 : 1,
            scale: stage === 'part' ? 1.04 : 1,
          }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="font-display text-gold-sweep text-2xl sm:text-4xl md:text-5xl font-semibold tracking-[0.22em] text-center select-none">
            FINIX PHOTOGRAPHY
          </span>
          <motion.div
            className="mt-5 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: '180px', opacity: 0.85 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          />
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
