import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Maximize2 } from 'lucide-react';
import {
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/studioData';

const FILTERS: GalleryCategory[] = ['All', 'Events', 'Candid', 'Portraits'];

interface GalleryProps {
  onSelectPhoto: (item: GalleryItem) => void;
}

export function Gallery({ onSelectPhoto }: GalleryProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('All');
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  const visibleItems =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <section
      id="gallery"
      className="relative bg-[#0B0B0D] py-24 md:py-32 px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header + Animated Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF37] mb-3">
              Curated Portfolio
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#F5F5F7] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Stories Held in Light &amp; Shadow
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#A6A29A] leading-relaxed">
              Every frame is chosen for honesty over perfection. Filter by discipline and select any photograph to inspect it full-screen.
            </p>
          </motion.div>

          {/* Animated Segmented Pill Filter Bar (interactive button tabs) */}
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-full bg-[#141418] border border-white/10 self-start lg:self-end"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  data-cursor="explore"
                  className={`relative px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                    isActive
                      ? 'text-[#0B0B0D]'
                      : 'text-[#A6A29A] hover:text-[#F5F5F7]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="galleryActiveFilterPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#D4AF37]"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Editorial Masonry Grid */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, idx) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(idx * 0.06, 0.3),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="break-inside-avoid group"
              >
                <button
                  type="button"
                  onClick={() => onSelectPhoto(item)}
                  data-cursor="view"
                  aria-label={`View ${item.title} in full-screen lightbox`}
                  className="relative block w-full overflow-hidden rounded-2xl bg-[#141418] border border-white/8 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
                >
                  <div className={`relative w-full ${item.aspectClass} overflow-hidden`}>
                    {!failedIds[item.id] ? (
                      <img
                        src={item.image}
                        alt={`${item.title} — ${item.category} photography by Finix Photography`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() =>
                          setFailedIds((prev) => ({ ...prev, [item.id]: true }))
                        }
                        style={{ objectPosition: item.objectPosition || 'center' }}
                        className={`w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 ${
                          item.filterClass || ''
                        }`}
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1B1915] to-[#141418] p-6">
                        <Camera className="w-8 h-8 text-[#D4AF37]/45" />
                        <span className="font-display text-sm text-[#F5F5F7]/70">
                          {item.title}
                        </span>
                      </div>
                    )}

                    {/* Darkened Hover Caption Overlay */}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/92 via-[#0B0B0D]/35 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 md:p-6"
                    >
                      <div className="flex items-start justify-between gap-4 translate-y-2 sm:group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                        <div>
                          <p className="text-[11px] font-medium text-[#D4AF37] tracking-[0.14em] mb-1">
                            {item.category} · {item.location}
                          </p>
                          <h3 className="font-display text-lg md:text-xl text-[#F5F5F7] font-semibold">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-xs text-[#F5F5F7]/75 tabular-nums">
                            {item.exif}
                          </p>
                        </div>
                        <span className="shrink-0 w-9 h-9 rounded-full border border-[#D4AF37]/50 bg-[#0B0B0D]/60 flex items-center justify-center text-[#D4AF37]">
                          <Maximize2 className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                </button>

                {/* Quiet unboxed metadata line beneath each frame */}
                <div className="mt-3 px-1 flex items-center justify-between gap-3 text-xs text-[#A6A29A]">
                  <span className="text-[#F5F5F7]/90 font-medium truncate">
                    {item.title}
                  </span>
                  <span className="shrink-0 tabular-nums">
                    {item.category} · {item.year}
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
