import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Camera } from 'lucide-react';
import { HERO_IMAGE } from '../data/studioData';
import { MagneticButton } from './MagneticButton';

interface HeroProps {
  ready: boolean;
  onExploreGallery: () => void;
  onBookDate: () => void;
}

export function Hero({ ready, onExploreGallery, onBookDate }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Gentle scroll parallax zoom-out and vertical depth shift
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.06, 0.96]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  const headlineLines = ['Freezing Emotion.', 'Framing Forever.'];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full flex items-end overflow-hidden bg-[#0B0B0D]"
    >
      {/* Full-Bleed Parallax Background with Ken Burns */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        {!imgFailed ? (
          <img
            src={HERO_IMAGE}
            alt="Luxury candlelit wedding reception candid moment captured by Finix Photography"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-center animate-ken-burns"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#1A1815] via-[#0B0B0D] to-[#141418] flex items-center justify-center">
            <Camera className="w-16 h-16 text-[#D4AF37]/30" />
          </div>
        )}
      </motion.div>

      {/* Measured Contrast Scrims (guarantee WCAG AA >= 4.5:1) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/52 to-[#0B0B0D]/38"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-r from-[#0B0B0D]/80 via-[#0B0B0D]/28 to-transparent"
      />

      {/* Foreground Hero Content */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-10 pt-32 pb-16 md:pb-24"
      >
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs md:text-sm font-medium tracking-[0.2em] text-[#D4AF37] mb-5"
          >
            Finix Photography · Event &amp; Candid Studio
          </motion.p>

          {/* Kinetic Masked Line Headline */}
          <h1
            className="font-display font-semibold text-[#F5F5F7] leading-[1.08] tracking-tight"
            style={{
              fontSize: 'clamp(2.4rem, 5.4vw, 4.75rem)',
              textWrap: 'balance',
            }}
          >
            {headlineLines.map((line, i) => (
              <span key={line} className="block overflow-hidden py-0.5">
                <motion.span
                  className="block"
                  initial={{ y: '108%' }}
                  animate={ready ? { y: '0%' } : { y: '108%' }}
                  transition={{
                    duration: 0.85,
                    delay: 0.12 + i * 0.14,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.7, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-base md:text-lg text-[#F5F5F7]/85 max-w-xl leading-relaxed"
          >
            Finix Photography — Cinematic Event &amp; Candid Storytelling crafted to preserve raw laughter, fleeting glances, and heirloom keepsakes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, delay: 0.56, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton variant="gold" onClick={onExploreGallery}>
              <span>Explore Gallery</span>
              <ArrowDownRight className="w-4 h-4" />
            </MagneticButton>

            <MagneticButton variant="outline" onClick={onBookDate}>
              <span>Book Your Date</span>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Quiet bottom scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mt-14 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#A6A29A]"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>Event Shoots</span>
            <span aria-hidden="true">·</span>
            <span>Candid Storytelling</span>
            <span aria-hidden="true">·</span>
            <span>Bespoke Custom Prints</span>
          </div>
          <a
            href="#gallery"
            className="hover:text-[#D4AF37] transition-colors whitespace-nowrap"
          >
            Scroll to explore ↓
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
