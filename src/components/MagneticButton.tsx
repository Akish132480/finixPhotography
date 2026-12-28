import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  variant?: 'gold' | 'outline';
  className?: string;
  type?: 'button' | 'submit';
  cursor?: 'explore' | 'view';
  disabled?: boolean;
}

export function MagneticButton({
  children,
  onClick,
  href,
  target,
  rel,
  variant = 'gold',
  className = '',
  type = 'button',
  cursor = 'explore',
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * 0.22, y: dy * 0.28 });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setOffset({ x: 0, y: 0 });
  };

  const baseStyles =
    variant === 'gold'
      ? 'bg-[#D4AF37] text-[#0B0B0D] border border-[#D4AF37] hover:shadow-[0_12px_32px_rgba(212,175,55,0.28)]'
      : 'bg-transparent text-[#F5F5F7] border border-white/25 hover:border-[#D4AF37]';

  const fillColor = variant === 'gold' ? 'bg-[#F5F5F7]' : 'bg-[#D4AF37]';
  const textHover =
    variant === 'gold'
      ? hovered
        ? 'text-[#0B0B0D]'
        : 'text-[#0B0B0D]'
      : hovered
        ? 'text-[#0B0B0D]'
        : 'text-[#F5F5F7]';

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className={`absolute inset-0 rounded-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] origin-bottom ${fillColor} ${
          hovered ? 'scale-y-100' : 'scale-y-0'
        }`}
      />
      <span
        className={`relative z-10 inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors duration-200 ${textHover}`}
      >
        {children}
      </span>
    </>
  );

  const sharedClass = `relative overflow-hidden inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-[border-color,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0 min-h-[44px] ${baseStyles} ${className}`;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 280, damping: 20, mass: 0.5 }}
      className="inline-flex"
      data-cursor={cursor}
    >
      {href ? (
        <a href={href} target={target} rel={rel} onClick={onClick} className={sharedClass}>
          {innerContent}
        </a>
      ) : (
        <button type={type} onClick={onClick} disabled={disabled} className={sharedClass}>
          {innerContent}
        </button>
      )}
    </motion.div>
  );
}
