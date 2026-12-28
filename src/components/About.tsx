import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useScroll,
  useTransform,
} from 'framer-motion';
import { Instagram, MessageCircle, Phone, User } from 'lucide-react';
import { AKISH_PORTRAIT, STUDIO_CONTACT } from '../data/studioData';
import { MagneticButton } from './MagneticButton';

function AnimatedCounter({
  target,
  suffix = '',
  label,
}: {
  target: number;
  suffix?: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const startTime = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return (
    <div ref={ref} className="pt-5 border-t border-white/10">
      <p className="font-display text-3xl sm:text-4xl font-semibold text-[#D4AF37] tabular-nums">
        {count}
        {suffix}
      </p>
      <p className="mt-1.5 text-xs sm:text-sm text-[#A6A29A]">{label}</p>
    </div>
  );
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  const directWhatsAppUrl = `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hi Akish, I discovered Finix Photography and would love to inquire about a shoot.'
  )}`;

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#141418] py-24 md:py-32 px-6 md:px-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
        {/* Left: Asymmetric Portrait with Parallax & Subtle Champagne Border */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <motion.div
            style={{ y: portraitY }}
            className="relative w-full max-w-md lg:max-w-none mx-auto"
          >
            {/* Soft champagne ambient halo behind frame */}
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-[#D4AF37]/25 via-transparent to-[#D4AF37]/10 blur-2xl opacity-60 pointer-events-none"
            />
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-[#0B0B0D] shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
              {!imgFailed ? (
                <img
                  src={AKISH_PORTRAIT}
                  alt="Akish, Lead Photographer at Finix Photography"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-[#0B0B0D]">
                  <User className="w-12 h-12 text-[#D4AF37]/40" />
                  <span className="font-display text-sm text-[#F5F5F7]/70">
                    Akish — Finix Photography
                  </span>
                </div>
              )}

              {/* Subtle bottom scrim caption */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0B0D]/90 via-[#0B0B0D]/35 to-transparent p-6">
                <p className="font-display text-xl text-[#F5F5F7] font-semibold">
                  {STUDIO_CONTACT.leadName}
                </p>
                <p className="text-xs text-[#D4AF37] tracking-[0.12em] mt-0.5">
                  Lead Photographer · Founder
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right: Editorial Bio, Animated Stat Counters, Direct Actions */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col justify-center"
        >
          <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF37] mb-3">
            About the Photographer
          </p>

          <h2
            className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#F5F5F7] leading-[1.12]"
            style={{ textWrap: 'balance' }}
          >
            Chasing Honest Moments Before They Fade
          </h2>

          <p className="mt-5 text-sm text-[#F5F5F7]/75 tracking-wide">
            Akish · 2+ Years Experience · Event Shoots &amp; Candid Photography
          </p>

          <div className="mt-6 space-y-4 text-sm sm:text-base text-[#A6A29A] leading-relaxed max-w-2xl">
            <p>
              I am <span className="text-[#F5F5F7] font-medium">Akish</span>, the visual storyteller behind Finix Photography. For over two years, my focus has stayed remarkably simple: blend quietly into the rhythm of a celebration and preserve raw, unscripted emotion exactly as it unfolded.
            </p>
            <p>
              Rather than forcing stiff poses, I wait for the quiet glance across a crowded hall, the sudden burst of laughter, and the fleeting golden light that turns a single second into a memory your family will return to for decades.
            </p>
          </div>

          {/* Animated Stat Counters */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            <AnimatedCounter target={2} suffix="+" label="Years Experience" />
            <AnimatedCounter target={100} suffix="%" label="Candid Focus" />
            <div className="pt-5 border-t border-white/10">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#D4AF37] leading-tight">
                Custom Prints
              </p>
              <p className="mt-2 text-xs sm:text-sm text-[#A6A29A]">
                Frames, mugs, pillows &amp; acrylic available
              </p>
            </div>
          </div>

          {/* Direct Action Links */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton
              variant="gold"
              href={STUDIO_CONTACT.photographerInstagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram className="w-4 h-4" />
              <span>{STUDIO_CONTACT.photographerInstagramHandle}</span>
            </MagneticButton>

            <MagneticButton
              variant="outline"
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Akish</span>
            </MagneticButton>

            <a
              href={STUDIO_CONTACT.phoneHref}
              className="inline-flex items-center gap-2 text-sm text-[#F5F5F7]/85 hover:text-[#D4AF37] transition-colors px-2 py-2.5 tabular-nums whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#D4AF37]" />
              <span>{STUDIO_CONTACT.phoneDisplay}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
