import { MARQUEE_ITEMS } from '../data/studioData';

export function MarqueeTicker() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Studio services ticker"
      className="marquee-wrapper relative overflow-hidden bg-[#141418] border-y border-[#D4AF37]/20 py-4 md:py-5 select-none"
    >
      <div className="animate-marquee items-center">
        {[0, 1].map((dupIdx) => (
          <div
            key={dupIdx}
            aria-hidden={dupIdx === 1}
            className="flex items-center shrink-0"
          >
            {repeated.map((item, idx) => (
              <div key={`${dupIdx}-${idx}`} className="flex items-center shrink-0">
                <span className="font-display text-xs sm:text-sm md:text-base tracking-[0.22em] text-[#F5F5F7]/85 px-5 sm:px-7 whitespace-nowrap">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="text-[#D4AF37] text-xs leading-none"
                >
                  •
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
