import { useState } from 'react';
import { FRAME_PRODUCT_IMAGE } from '../data/studioData';

interface PrintMockupProps {
  type: 'frame' | 'mug' | 'pillow' | 'acrylic';
  image: string;
  title: string;
}

export function PrintMockup({ type, image, title }: PrintMockupProps) {
  const [frameFailed, setFrameFailed] = useState(false);

  if (type === 'frame') {
    return (
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#0F0F13]">
        {!frameFailed ? (
          <img
            src={FRAME_PRODUCT_IMAGE}
            alt="Luxury custom matte black and dark walnut photo frames by Finix Photography"
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setFrameFailed(true)}
            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1B1915] to-[#0B0B0D]">
            <span className="font-display text-sm text-[#D4AF37]">{title}</span>
          </div>
        )}
      </div>
    );
  }

  if (type === 'mug') {
    return (
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-[radial-gradient(circle_at_50%_38%,#24211c_0%,#111114_58%,#09090b_100%)] flex items-center justify-center">
        {/* Studio Surface Plinth Shadow */}
        <div
          aria-hidden="true"
          className="absolute bottom-[14%] w-[58%] h-5 rounded-full bg-black/75 blur-md"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-[24%] bg-gradient-to-t from-[#08080a] via-[#131317] to-transparent border-t border-white/[0.04]"
        />

        {/* 3D Ceramic Mug Mockup */}
        <div className="relative flex items-center justify-center -translate-x-2 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.03]">
          {/* Mug Handle */}
          <div
            aria-hidden="true"
            className="absolute -right-8 top-6 w-12 h-24 rounded-r-[28px] border-[10px] border-l-0 border-[#e9e6df] shadow-[inset_-4px_0_8px_rgba(0,0,0,0.35),8px_12px_18px_rgba(0,0,0,0.5)]"
            style={{
              background:
                'linear-gradient(135deg, transparent 50%, rgba(0,0,0,0.2) 100%)',
            }}
          />

          {/* Ceramic Cylinder Body */}
          <div className="relative w-40 h-44 sm:w-44 sm:h-48 rounded-b-[20px] rounded-t-[6px] overflow-hidden bg-[#f2f0eb] shadow-[0_24px_42px_rgba(0,0,0,0.7)] border-t-2 border-white/80">
            {/* Printed Wrap Photo */}
            <div className="absolute inset-x-0 top-5 bottom-5 overflow-hidden">
              <img
                src={image}
                alt="Custom printed ceramic mug sample"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover object-top scale-110"
              />
            </div>

            {/* Cylindrical Lighting & Specular Gloss Overlay */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(90deg, rgba(10,10,12,0.52) 0%, rgba(255,255,255,0.28) 24%, rgba(255,255,255,0.03) 44%, rgba(10,10,12,0.18) 78%, rgba(10,10,12,0.62) 100%)',
              }}
            />

            {/* Rim interior depth */}
            <div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 h-2.5 bg-gradient-to-b from-[#d8d4cb] to-transparent"
            />
            {/* Bottom subtle gold studio accent line */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 inset-x-0 h-[1px] bg-[#D4AF37]/45"
            />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'pillow') {
    return (
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-[radial-gradient(circle_at_50%_42%,#242019_0%,#111115_60%,#09090b_100%)] flex items-center justify-center">
        {/* Soft studio drop shadow */}
        <div
          aria-hidden="true"
          className="absolute bottom-[13%] w-[52%] h-6 rounded-full bg-black/80 blur-xl"
        />

        {/* Plush Square Cushion */}
        <div className="relative w-44 h-44 sm:w-48 sm:h-48 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.03]">
          {/* Outer piped fabric rim */}
          <div
            className="relative w-full h-full overflow-hidden shadow-[0_26px_45px_rgba(0,0,0,0.72)] border border-[#D4AF37]/25"
            style={{
              borderRadius: '22% 24% 22% 24% / 24% 22% 24% 22%',
            }}
          >
            <img
              src={image}
              alt="Custom printed plush photo cushion sample"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover object-center scale-105"
            />

            {/* Soft Pillow Puff Shading */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 38% 32%, rgba(255,248,230,0.16) 0%, rgba(0,0,0,0.02) 48%, rgba(8,8,10,0.68) 100%)',
              }}
            />
            {/* Subtle woven fabric linen texture lines */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.14] pointer-events-none"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(0deg, rgba(255,255,255,0.22) 0px, rgba(255,255,255,0.22) 1px, transparent 1px, transparent 3px), repeating-linear-gradient(90deg, rgba(255,255,255,0.18) 0px, rgba(255,255,255,0.18) 1px, transparent 1px, transparent 3px)',
              }}
            />
            {/* Stitched inset seam */}
            <div
              aria-hidden="true"
              className="absolute inset-2 border border-dashed border-white/25 pointer-events-none"
              style={{
                borderRadius: '20% 22% 20% 22% / 22% 20% 22% 20%',
              }}
            />
          </div>
        </div>
      </div>
    );
  }

  // Acrylic Glass Printing
  return (
    <div className="relative w-full aspect-[4/3] overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#232229_0%,#121216_58%,#09090b_100%)] flex items-center justify-center">
      {/* Subtle architectural gallery wall line */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[22%] h-px bg-white/[0.04]"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[11%] w-[64%] h-7 rounded-full bg-black/85 blur-xl"
      />

      {/* Frameless Floating Optical Acrylic Slab */}
      <div className="relative w-[68%] aspect-[4/3] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.03]">
        {/* Deep wall float shadow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-3 translate-y-4 rounded-md bg-black/80 blur-md"
        />

        {/* Thick beveled acrylic glass edge */}
        <div className="relative w-full h-full rounded-md p-[5px] bg-gradient-to-br from-white/55 via-[#D4AF37]/30 to-white/15 shadow-[0_18px_40px_rgba(0,0,0,0.75)]">
          <div className="relative w-full h-full rounded-[3px] overflow-hidden bg-[#0B0B0D]">
            <img
              src={image}
              alt="Frameless floating acrylic glass print sample"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover contrast-105 saturate-110"
            />
            {/* Diagonal optical glass reflection */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(125deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.06) 24%, transparent 26%, transparent 62%, rgba(255,255,255,0.12) 78%, transparent 80%)',
              }}
            />
          </div>

          {/* 4 Brushed Stainless Standoff Wall Mounts */}
          {[
            'top-2 left-2',
            'top-2 right-2',
            'bottom-2 left-2',
            'bottom-2 right-2',
          ].map((pos) => (
            <span
              key={pos}
              aria-hidden="true"
              className={`absolute ${pos} w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#F5F5F7] via-[#b8b5ad] to-[#4a4842] shadow-[0_2px_4px_rgba(0,0,0,0.85)] border border-white/40`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
