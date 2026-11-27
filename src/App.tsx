/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { BrandLoader } from './components/BrandLoader';
import { EventsView } from './components/EventsView';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { MenuView } from './components/MenuView';
import { Navbar } from './components/Navbar';
import { VisitView } from './components/VisitView';
import {
  OrderBagItem,
  WhatsAppOrderDrawer,
} from './components/WhatsAppOrderDrawer';
import { MenuItem, MilkOption, RouteId } from './data/qaffaData';

const VALID_ROUTES: RouteId[] = ['home', 'menu', 'events', 'visit'];

function getRouteFromHash(): RouteId {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  return (VALID_ROUTES as string[]).includes(raw) ? (raw as RouteId) : 'home';
}

export default function App() {
  const [showLoader, setShowLoader] = useState(true);
  const [activeRoute, setActiveRoute] = useState<RouteId>(getRouteFromHash);
  const [bagItems, setBagItems] = useState<OrderBagItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  // Sync route with browser hash navigation
  useEffect(() => {
    const onHashChange = () => {
      setActiveRoute(getRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Listen for Google Maps Platform Demo Key quota events
  useEffect(() => {
    const handleQuotaExceeded = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () =>
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const handleNavigate = useCallback((route: RouteId) => {
    setActiveRoute(route);
    if (typeof window !== 'undefined') {
      const targetHash = route === 'home' ? '' : `#${route}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash || window.location.pathname);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleAddToOrder = useCallback((item: MenuItem, milk?: MilkOption) => {
    const key = `${item.id}::${milk || 'none'}`;
    setBagItems((prev) => {
      const existing = prev.find((entry) => entry.key === key);
      if (existing) {
        return prev.map((entry) =>
          entry.key === key ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { key, item, milk, quantity: 1 }];
    });
  }, []);

  const handleUpdateQuantity = useCallback((key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((entry) =>
          entry.key === key
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const handleClearBag = useCallback(() => {
    setBagItems([]);
  }, []);

  const totalBagCount = bagItems.reduce((sum, entry) => sum + entry.quantity, 0);

  return (
    <div
      className={`min-h-screen flex flex-col ${
        activeRoute === 'events'
          ? 'bg-[#1E201D] text-[#F7F5F0]'
          : 'bg-[#F7F5F0] text-[#1E201D]'
      }`}
    >
      {showLoader && <BrandLoader onComplete={() => setShowLoader(false)} />}

      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        bagCount={totalBagCount}
        onOpenBag={() => setBagOpen(true)}
      />

      <main className="flex-1">
        {activeRoute === 'home' && <HomeView onNavigate={handleNavigate} />}
        {activeRoute === 'menu' && <MenuView onAddToOrder={handleAddToOrder} />}
        {activeRoute === 'events' && <EventsView />}
        {activeRoute === 'visit' && <VisitView />}
      </main>

      <Footer activeRoute={activeRoute} onNavigate={handleNavigate} />

      <WhatsAppOrderDrawer
        isOpen={bagOpen}
        onClose={() => setBagOpen(false)}
        onOpen={() => setBagOpen(true)}
        items={bagItems}
        onUpdateQuantity={handleUpdateQuantity}
        onClearBag={handleClearBag}
        isDarkTheme={activeRoute === 'events'}
      />
    </div>
  );
}
