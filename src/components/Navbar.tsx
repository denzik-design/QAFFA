import React, { useState } from 'react';
import { Menu as MenuIcon, ShoppingBag, X } from 'lucide-react';
import { QAFFA_BRAND, RouteId } from '../data/qaffaData';

interface NavbarProps {
  activeRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_ITEMS: { id: RouteId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'events', label: 'Coffee Raves' },
  { id: 'visit', label: 'Visit Us' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeRoute,
  onNavigate,
  bagCount,
  onOpenBag,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isDarkRoute = activeRoute === 'events';

  const handleNavClick = (route: RouteId) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        isDarkRoute
          ? 'bg-[#1E201D]/95 border-[#F7F5F0]/10 text-[#F7F5F0]'
          : 'bg-[#F7F5F0]/95 border-[#1E201D]/10 text-[#1E201D]'
      } backdrop-blur-md`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5B87B] cursor-pointer"
          aria-label="QAFFA Home"
        >
          <span className="w-8 h-8 rounded-full overflow-hidden bg-[#545E46] flex items-center justify-center shrink-0">
            <img
              src={QAFFA_BRAND.logoSrc}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="w-7 h-7 object-contain"
            />
          </span>
          <span
            className={`font-display text-lg font-bold tracking-[0.2em] ${
              isDarkRoute ? 'text-[#E5B87B]' : 'text-[#1E201D]'
            }`}
          >
            QAFFA
          </span>
        </button>

        {/* Zone 2: 4 clean single-line text links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5B87B] ${
                  isDarkRoute
                    ? isActive
                      ? 'text-[#E5B87B]'
                      : 'text-[#F7F5F0]/75 hover:text-[#F7F5F0]'
                    : isActive
                      ? 'text-[#545E46] font-semibold'
                      : 'text-[#1E201D]/70 hover:text-[#1E201D]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] transition-opacity duration-150 ${
                    isDarkRoute ? 'bg-[#E5B87B]' : 'bg-[#545E46]'
                  } ${isActive ? 'opacity-100' : 'opacity-0'}`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B87B] ${
              isDarkRoute
                ? 'bg-[#E5B87B] text-[#1E201D] hover:bg-[#F0CFA0]'
                : 'bg-[#545E46] text-[#F7F5F0] hover:bg-[#434C37]'
            }`}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" strokeWidth={1.8} />
            <span className="tabular-nums">
              {bagCount > 0 ? `Order (${bagCount})` : 'Order WhatsApp'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md transition-colors cursor-pointer ${
              isDarkRoute
                ? 'text-[#F7F5F0] hover:bg-[#F7F5F0]/10'
                : 'text-[#1E201D] hover:bg-[#1E201D]/5'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className={`md:hidden border-t px-5 py-4 space-y-1 ${
            isDarkRoute
              ? 'bg-[#1E201D] border-[#F7F5F0]/10'
              : 'bg-[#F7F5F0] border-[#1E201D]/10'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium transition-colors cursor-pointer ${
                  isDarkRoute
                    ? isActive
                      ? 'bg-[#262925] text-[#E5B87B]'
                      : 'text-[#F7F5F0]/80 hover:bg-[#262925]'
                    : isActive
                      ? 'bg-[#545E46]/10 text-[#545E46] font-semibold'
                      : 'text-[#1E201D]/80 hover:bg-[#1E201D]/5'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
};
