import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { GalleryItem } from '../data/studioData';

interface LightboxProps {
  item: GalleryItem | null;
  items: GalleryItem[];
  onClose: () => void;
  onChange: (item: GalleryItem) => void;
}

export function Lightbox({ item, items, onClose, onChange }: LightboxProps) {
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });

  useEffect(() => {
    setZoomed(false);
    setOrigin({ x: 50, y: 50 });
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;

    const currentIdx = items.findIndex((entry) => entry.id === item.id);
    const goPrev = () => {
      const prevIdx = (currentIdx - 1 + items.length) % items.length;
      onChange(items[prevIdx]);
    };
    const goNext = () => {
      const nextIdx = (currentIdx + 1) % items.length;
      onChange(items[nextIdx]);
    };

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [item, items, onClose, onChange]);

  const currentIdx = item ? items.findIndex((entry) => entry.id === item.id) : -1;

  const handleStep = (delta: number) => {
    if (!item || items.length === 0) return;
    const nextIdx = (currentIdx + delta + items.length) % items.length;
    onChange(items[nextIdx]);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!zoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin({ x, y });
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[80] bg-[#0B0B0D]/95 backdrop-blur-2xl flex flex-col"
        >
          {/* Top Bar Controls */}
          <div className="flex items-center justify-between gap-4 px-5 md:px-8 py-4 border-b border-white/10 shrink-0">
            <div className="min-w-0">
              <p className="text-xs text-[#D4AF37] tracking-[0.16em]">
                {item.category} · {item.location} · {item.year}
              </p>
              <h3 className="font-display text-lg md:text-xl text-[#F5F5F7] truncate">
                {item.title}
              </h3>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="hidden sm:inline text-xs text-[#A6A29A] tabular-nums mr-2">
                {String(currentIdx + 1).padStart(2, '0')} /{' '}
                {String(items.length).padStart(2, '0')}
              </span>

              <button
                type="button"
                aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                onClick={() => setZoomed((z) => !z)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 text-[#F5F5F7] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
              >
                {zoomed ? (
                  <ZoomOut className="w-4 h-4" />
                ) : (
                  <ZoomIn className="w-4 h-4" />
                )}
              </button>

              <button
                type="button"
                aria-label="Close lightbox"
                onClick={onClose}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 text-[#F5F5F7] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Center Media Canvas */}
          <div
            className="relative flex-1 flex items-center justify-center px-4 md:px-16 py-6 overflow-hidden select-none"
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
          >
            {/* Prev Arrow */}
            <button
              type="button"
              aria-label="Previous photograph"
              onClick={() => handleStep(-1)}
              className="absolute left-3 md:left-6 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/15 bg-[#141418]/80 text-[#F5F5F7] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                onMouseMove={handleMouseMove}
                onClick={() => setZoomed((z) => !z)}
                className={`relative max-h-[68vh] max-w-[90vw] md:max-w-[78vw] overflow-hidden rounded-xl border border-white/10 shadow-2xl ${
                  zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  style={{
                    transform: zoomed ? 'scale(1.85)' : 'scale(1)',
                    transformOrigin: `${origin.x}% ${origin.y}%`,
                    objectPosition: item.objectPosition || 'center',
                  }}
                  className={`max-h-[68vh] w-auto object-contain transition-transform duration-300 ease-out ${
                    item.filterClass || ''
                  }`}
                />
              </motion.div>
            </AnimatePresence>

            {/* Next Arrow */}
            <button
              type="button"
              aria-label="Next photograph"
              onClick={() => handleStep(1)}
              className="absolute right-3 md:right-6 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/15 bg-[#141418]/80 text-[#F5F5F7] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Bottom Caption & EXIF */}
          <div className="px-6 md:px-10 py-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs md:text-sm text-[#A6A29A] shrink-0">
            <p className="max-w-2xl text-[#F5F5F7]/80">{item.story}</p>
            <p className="tabular-nums text-[#D4AF37]/90 whitespace-nowrap shrink-0">
              {item.exif}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
