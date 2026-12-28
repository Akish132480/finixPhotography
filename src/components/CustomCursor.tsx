import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

type CursorMode = 'default' | 'view' | 'explore';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 520, damping: 38, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 520, damping: 38, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const handleMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setMode('default');
        return;
      }

      const viewEl = target.closest('[data-cursor="view"]');
      if (viewEl) {
        setMode('view');
        return;
      }

      const exploreEl = target.closest('[data-cursor="explore"]');
      if (exploreEl) {
        setMode('explore');
        return;
      }

      setMode('default');
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  const isExpanded = mode !== 'default';
  const label = mode === 'view' ? 'View' : mode === 'explore' ? 'Explore' : '';

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[90] pointer-events-none flex items-center justify-center rounded-full mix-blend-normal"
      style={{
        x,
        y,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: isExpanded ? 76 : 16,
        height: isExpanded ? 76 : 16,
        opacity: visible ? 1 : 0,
        backgroundColor: isExpanded
          ? 'rgba(212, 175, 55, 0.92)'
          : 'rgba(212, 175, 55, 0.14)',
        borderColor: isExpanded
          ? 'rgba(212, 175, 55, 1)'
          : 'rgba(212, 175, 55, 0.65)',
        scale: isExpanded ? 1 : 1,
      }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      initial={{ opacity: 0, width: 16, height: 16 }}
    >
      <div
        className={`w-full h-full rounded-full border flex items-center justify-center transition-colors ${
          isExpanded
            ? 'border-[#D4AF37] text-[#0B0B0D]'
            : 'border-[#D4AF37]/75'
        }`}
      >
        {isExpanded ? (
          <span className="text-[11px] font-semibold tracking-wider text-[#0B0B0D] select-none">
            {label}
          </span>
        ) : (
          <span className="w-1 h-1 rounded-full bg-[#D4AF37]" />
        )}
      </div>
    </motion.div>
  );
}
