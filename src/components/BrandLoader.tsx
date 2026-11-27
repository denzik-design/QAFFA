import React, { useEffect, useState } from 'react';
import { QAFFA_BRAND } from '../data/qaffaData';

interface BrandLoaderProps {
  onComplete: () => void;
}

export const BrandLoader: React.FC<BrandLoaderProps> = ({ onComplete }) => {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const holdMs = prefersReduced ? 280 : 1050;
    const fadeMs = prefersReduced ? 150 : 380;

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, holdMs);

    const finishTimer = window.setTimeout(() => {
      onComplete();
    }, holdMs + fadeMs);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(finishTimer);
    };
  }, [onComplete]);

  return (
    <div
      role="status"
      aria-label="Loading QAFFA"
      onClick={() => {
        setExiting(true);
        window.setTimeout(onComplete, 200);
      }}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#545E46] transition-opacity duration-350 ease-out cursor-pointer ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center justify-center px-6">
        {/* Attached QAFFA gold/sand monogram on matching #545E46 deep olive backdrop */}
        <div className="relative w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center overflow-hidden">
          <img
            src={QAFFA_BRAND.logoSrc}
            alt="QAFFA monogram"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain animate-qaffa-reveal select-none"
          />
        </div>

        <div className="mt-5 flex flex-col items-center text-center">
          <span className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.26em] text-[#E5B87B] pl-[0.26em]">
            QAFFA
          </span>
          <div className="mt-3 h-px w-20 bg-[#E5B87B]/55 animate-qaffa-line" />
          <p className="mt-3 text-xs tracking-[0.16em] text-[#F7F5F0]/80">
            DHA Phase 8 · Lahore
          </p>
        </div>
      </div>
    </div>
  );
};
