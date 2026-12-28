import { Instagram, Phone } from 'lucide-react';
import { NAV_LINKS, STUDIO_CONTACT } from '../data/studioData';

export function Footer() {
  return (
    <footer className="bg-[#0B0B0D] border-t border-white/10 pt-20 pb-10 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.14em] text-[#F5F5F7] hover:text-[#D4AF37] transition-colors inline-block"
            >
              {STUDIO_CONTACT.brand}
            </a>
            <p className="mt-4 text-sm text-[#A6A29A] max-w-sm leading-relaxed">
              Cinematic event shoots, candid photography, and bespoke custom photo prints crafted with intention by Akish.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <p className="text-xs font-medium tracking-[0.16em] text-[#D4AF37] mb-5">
              Navigate
            </p>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="nav-link-underline text-base text-[#F5F5F7]/85 hover:text-[#D4AF37] transition-colors inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Direct Hub */}
          <div className="md:col-span-4">
            <p className="text-xs font-medium tracking-[0.16em] text-[#D4AF37] mb-5">
              Connect
            </p>
            <ul className="space-y-4">
              <li>
                <a
                  href={STUDIO_CONTACT.phoneHref}
                  className="nav-link-underline inline-flex items-center gap-2.5 text-base sm:text-lg text-[#F5F5F7] hover:text-[#D4AF37] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>{STUDIO_CONTACT.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={STUDIO_CONTACT.studioInstagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link-underline inline-flex items-center gap-2.5 text-base text-[#F5F5F7]/85 hover:text-[#D4AF37] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>Studio: {STUDIO_CONTACT.studioInstagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={STUDIO_CONTACT.photographerInstagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link-underline inline-flex items-center gap-2.5 text-base text-[#F5F5F7]/85 hover:text-[#D4AF37] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>Akish: {STUDIO_CONTACT.photographerInstagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Clean Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A6A29A]">
          <p>© 2026 Finix Photography. Crafted with passion.</p>
          <p>Event Shoots · Candid Photography · Custom Prints</p>
        </div>
      </div>
    </footer>
  );
}
