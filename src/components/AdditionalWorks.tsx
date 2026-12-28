import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PRINT_SERVICES, type PrintService } from '../data/studioData';
import { PrintMockup } from './PrintMockups';

interface TiltCardProps {
  service: PrintService;
  index: number;
  onEnquire: (serviceOption: string) => void;
}

function TiltServiceCard({ service, index, onEnquire }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - py) * 9,
      rotateY: (px - 0.5) * 9,
    });
    setGlare({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setGlare((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ perspective: 1100 }}
      className="h-full"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transformStyle: 'preserve-3d',
          transition: glare.active
            ? 'transform 0.12s ease-out'
            : 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="group relative h-full flex flex-col overflow-hidden rounded-2xl bg-[#141418] border border-white/10 hover:border-[#D4AF37]/45 transition-colors duration-300 shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
      >
        {/* Soft glossy glare following cursor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          style={{
            opacity: glare.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${glare.x}% ${glare.y}%, rgba(255, 245, 210, 0.12), transparent 55%)`,
          }}
        />

        {/* Visual Showcase */}
        <div className="relative overflow-hidden border-b border-white/8">
          <PrintMockup
            type={service.mockupType}
            image={service.image}
            title={service.title}
          />
        </div>

        {/* Content Body */}
        <div className="relative z-10 flex-1 flex flex-col p-6 md:p-7">
          <p className="text-xs text-[#D4AF37] tracking-[0.12em]">
            {service.tagline}
          </p>
          <h3 className="mt-2 font-display text-xl md:text-2xl font-semibold text-[#F5F5F7]">
            {service.title}
          </h3>
          <p className="mt-3 text-sm text-[#A6A29A] leading-relaxed flex-1">
            {service.description}
          </p>

          <p className="mt-5 pt-4 border-t border-white/8 text-xs text-[#F5F5F7]/70">
            {service.finishLine}
          </p>
          <p className="mt-1 text-xs text-[#A6A29A] tabular-nums">
            Sizes: {service.sizes}
          </p>

          <button
            type="button"
            onClick={() => onEnquire(service.serviceOption)}
            data-cursor="explore"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#D4AF37] hover:text-[#F5F5F7] transition-colors self-start group/btn focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
          >
            <span>Enquire This Service</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

interface AdditionalWorksProps {
  onEnquireService: (serviceOption: string) => void;
}

export function AdditionalWorks({ onEnquireService }: AdditionalWorksProps) {
  return (
    <section
      id="additional-works"
      className="relative bg-[#0B0B0D] py-24 md:py-32 px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-14"
        >
          <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF37] mb-3">
            Custom Printing Studio
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#F5F5F7] leading-[1.12]"
            style={{ textWrap: 'balance' }}
          >
            Turn Digital Frames Into Tangible Keepsakes
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#A6A29A] leading-relaxed">
            Beyond the shutter, Finix Photography crafts archival wall frames and personalized photo gifts ready for gifting or displaying at home.
          </p>
        </motion.div>

        {/* 2x2 Responsive 3D Tilt Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PRINT_SERVICES.map((service, idx) => (
            <TiltServiceCard
              key={service.id}
              service={service}
              index={idx}
              onEnquire={onEnquireService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
