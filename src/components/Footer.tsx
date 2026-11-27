import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { QAFFA_BRAND, RouteId } from '../data/qaffaData';

interface FooterProps {
  activeRoute: RouteId;
  onNavigate: (route: RouteId) => void;
}

export const Footer: React.FC<FooterProps> = ({ activeRoute, onNavigate }) => {
  const isDarkRoute = activeRoute === 'events';

  return (
    <footer
      className={`border-t transition-colors ${
        isDarkRoute
          ? 'bg-[#181A17] border-[#F7F5F0]/10 text-[#F7F5F0]'
          : 'bg-[#545E46] border-[#F7F5F0]/10 text-[#F7F5F0]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#F7F5F0]/15">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#545E46] border border-[#E5B87B]/40 flex items-center justify-center overflow-hidden shrink-0">
                <img
                  src={QAFFA_BRAND.logoSrc}
                  alt="QAFFA monogram"
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 object-contain"
                />
              </div>
              <span className="font-display text-xl font-bold tracking-[0.22em] text-[#E5B87B]">
                QAFFA
              </span>
            </div>
            <p className="mt-4 text-sm text-[#F7F5F0]/80 max-w-sm leading-relaxed">
              {QAFFA_BRAND.tagline}. Serving 100% plant-based espresso, ceremonial matcha,
              and late-night cultural sessions in DHA Phase 8, Lahore.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold text-[#E5B87B] tracking-wide">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm text-[#F7F5F0]/80">
              {(
                [
                  { id: 'home', label: 'Home' },
                  { id: 'menu', label: 'Specialty Menu' },
                  { id: 'events', label: 'Coffee Raves & Baithak' },
                  { id: 'visit', label: 'Visit Us & Directions' },
                ] as { id: RouteId; label: string }[]
              ).map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-[#E5B87B] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Connect */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold text-[#E5B87B] tracking-wide">
              Visit &amp; Connect
            </p>
            <p className="text-sm text-[#F7F5F0]/80 leading-relaxed">
              {QAFFA_BRAND.address}
            </p>
            <p className="text-sm text-[#F7F5F0]/80 tabular-nums">
              {QAFFA_BRAND.hours}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <a
                href={QAFFA_BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#E5B87B] hover:text-[#F0CFA0] transition-colors tabular-nums"
              >
                {QAFFA_BRAND.phoneDisplay}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={QAFFA_BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#F7F5F0]/85 hover:text-[#E5B87B] transition-colors"
              >
                {QAFFA_BRAND.instagramHandle}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={QAFFA_BRAND.ticketwalaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#F7F5F0]/85 hover:text-[#E5B87B] transition-colors"
              >
                Ticketwala
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#F7F5F0]/60">
          <p>© {new Date().getFullYear()} QAFFA Coffee Lahore. All rights reserved.</p>
          <p>
            Maps powered by Google Maps Platform ·{' '}
            <a
              href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#E5B87B]"
            >
              Google Maps Terms
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
