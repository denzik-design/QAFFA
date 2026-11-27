import React from 'react';
import { ArrowRight, ArrowUpRight, Star } from 'lucide-react';
import {
  INSTAGRAM_FEED,
  QAFFA_BRAND,
  QAFFA_IMAGES,
  RouteId,
} from '../data/qaffaData';
import { ResilientImage } from './ResilientImage';

interface HomeViewProps {
  onNavigate: (route: RouteId) => void;
}

const BRAND_PILLARS = [
  {
    index: '01',
    title: '100% Plant-Based Coffee Bar',
    detail:
      'Every espresso, cold brew, and ceremonial Uji matcha is crafted exclusively with barista-grade Oat, Almond, Soy, and Coconut milks—zero dairy, zero compromise on crema or texture.',
    meta: 'Oat · Almond · Soy · Coconut',
  },
  {
    index: '02',
    title: 'Late-Night Lahore Hours',
    detail:
      'Built for morning focus sessions and midnight conversations alike. Our travertine bar on DHA Phase 8 Commercial Broadway pours continuously from 10:00 AM until 2:00 AM daily.',
    meta: 'Daily · 10:00 AM – 2:00 AM',
  },
  {
    index: '03',
    title: 'Live DJ & Baithak Sessions',
    detail:
      'When the sun drops, QAFFA shifts gears—hosting Lahore’s viral alcohol-free Coffee Raves, vinyl listening nights, and acoustic QAFFA Baithak gatherings.',
    meta: 'Ticketed on Ticketwala · Community First',
  },
];

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#F7F5F0] text-[#1E201D]">
      {/* 1. Full-Bleed Architectural Hero */}
      <section className="relative min-h-[82vh] flex items-end bg-[#2E3526] overflow-hidden">
        <ResilientImage
          src={QAFFA_IMAGES.heroInterior}
          alt="QAFFA sunlit olive plaster and travertine specialty coffee bar in DHA Phase 8, Lahore"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Measured contrast scrim for guaranteed WCAG AA legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1E201D]/90 via-[#1E201D]/45 to-[#2E3526]/35"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-24 pb-16 sm:pb-20">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#545E46] border border-[#E5B87B]/40 flex items-center justify-center overflow-hidden shrink-0">
                <img
                  src={QAFFA_BRAND.logoSrc}
                  alt="QAFFA emblem"
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 object-contain"
                />
              </div>
              <p className="text-xs sm:text-sm text-[#F7F5F0]/85 tracking-wide">
                DHA Phase 8, Lahore <span aria-hidden="true">·</span> Daily 10:00 AM – 2:00 AM
              </p>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#F7F5F0] leading-[1.06]">
              Plant-Based Specialty Coffee &amp; Culture
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#F7F5F0]/85 max-w-xl leading-relaxed">
              A calm olive-and-travertine espresso bar by day, transforming into Lahore’s
              late-night home for Coffee Raves and acoustic Baithak sessions after dark.
            </p>

            {/* Dual CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-[#E5B87B] text-[#1E201D] font-semibold text-sm sm:text-base whitespace-nowrap shrink-0 hover:bg-[#F0CFA0] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B87B]"
              >
                Explore Menu
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('events')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-[#1E201D]/65 text-[#F7F5F0] border border-[#F7F5F0]/25 font-medium text-sm sm:text-base whitespace-nowrap shrink-0 hover:bg-[#1E201D] hover:border-[#E5B87B]/60 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B87B]"
              >
                Upcoming Coffee Raves
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Brand Pillars — Hairline 3-Column Editorial Strip */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#1E201D]/12">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#545E46]">
              The QAFFA Experience
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#1E201D]">
              Crafted for daylight focus and midnight rhythm.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#1E201D]/70 max-w-md">
            153/3 Broadway Road, Commercial Broadway — designed around single-origin
            espresso, plant-forward craft, and community culture.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#1E201D]/12 pt-10">
          {BRAND_PILLARS.map((pillar) => (
            <div
              key={pillar.index}
              className="py-8 md:py-0 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between"
            >
              <div>
                <span className="font-display text-sm font-semibold text-[#545E46] tabular-nums">
                  {pillar.index}.
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-[#1E201D]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] text-[#1E201D]/72 leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
              <p className="mt-6 text-xs font-medium text-[#545E46] tabular-nums">
                {pillar.meta}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Dual-Personality Split Showcase: Daytime Bar vs. Coffee Rave */}
      <section className="bg-[#545E46] text-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
            {/* Daytime Craft Panel */}
            <article className="bg-[#F7F5F0] text-[#1E201D] rounded-xl overflow-hidden flex flex-col justify-between">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <ResilientImage
                  src="/assets/menu/pistachio-latte.jpg"
                  alt="QAFFA signature Pistachio Latte and iced specialty pours"
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                />
              </div>
              <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#545E46]">
                    Daytime Bar <span aria-hidden="true">·</span> 10:00 AM Onwards
                  </p>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#1E201D]">
                    Signature Plant-Based Pours
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#1E201D]/75 leading-relaxed">
                    From our Pistachio Latte and Spanish Latte Ice Coffee to Butter Nut
                    Lattes, Ice Blended Chillers, and Velvet Hot Chocolates—crafted with
                    Oat, Almond, Soy, or Coconut milk.
                  </p>
                </div>
                <div className="mt-7 pt-5 border-t border-[#1E201D]/10 flex items-center justify-between">
                  <span className="text-xs text-[#1E201D]/65 tabular-nums">
                    Starting from Rs. 595
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('menu')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#545E46] hover:text-[#1E201D] transition-colors cursor-pointer"
                  >
                    Browse Full Menu
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>

            {/* After-Dark Coffee Rave Panel */}
            <article className="bg-[#1E201D] text-[#F7F5F0] rounded-xl overflow-hidden flex flex-col justify-between border border-[#F7F5F0]/10">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <ResilientImage
                  src={QAFFA_IMAGES.coffeeRave}
                  alt="Late-night Coffee Rave DJ performing behind the stone espresso counter at QAFFA"
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                />
              </div>
              <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#E5B87B]">
                    After Dark <span aria-hidden="true">·</span> 9:00 PM – 2:00 AM
                  </p>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#F7F5F0]">
                    Coffee Raves &amp; QAFFA Baithak
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#F7F5F0]/75 leading-relaxed">
                    Underground afro-house, melodic grooves, and intimate acoustic
                    Baithaks—fueled by 18-hour cold brew tonics and specialty espresso under
                    warm tungsten lights.
                  </p>
                </div>
                <div className="mt-7 pt-5 border-t border-[#F7F5F0]/10 flex items-center justify-between">
                  <span className="text-xs text-[#F7F5F0]/65">
                    Tickets via Ticketwala
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('events')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E5B87B] hover:text-[#F0CFA0] transition-colors cursor-pointer"
                  >
                    View Lineup &amp; Tickets
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Social Proof Strip: 4.8★ Google Rating & @coffee_qaffa Instagram Preview */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#1E201D]/12">
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#545E46] font-medium">
              <span className="inline-flex items-center gap-1 text-[#1E201D] font-semibold tabular-nums">
                <Star className="w-4 h-4 fill-[#E5B87B] text-[#E5B87B]" />
                {QAFFA_BRAND.googleRating} Google Rating
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{QAFFA_BRAND.googleReviewCount} Verified Lahore Reviews</span>
              <span aria-hidden="true">·</span>
              <span>{QAFFA_BRAND.instagramHandle}</span>
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#1E201D]">
              From our bar on Commercial Broadway.
            </h2>
          </div>

          <a
            href={QAFFA_BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#545E46] hover:text-[#1E201D] transition-colors whitespace-nowrap shrink-0"
          >
            Follow {QAFFA_BRAND.instagramHandle}
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Instagram Preview Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INSTAGRAM_FEED.map((post) => (
            <a
              key={post.id}
              href={QAFFA_BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col bg-white rounded-lg overflow-hidden border border-[#1E201D]/8 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EDE9E0]">
                <ResilientImage
                  src={post.image}
                  alt={post.caption}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <p className="text-xs text-[#545E46] font-medium">
                  {post.tag} <span aria-hidden="true">·</span> {post.date}
                </p>
                <p className="mt-2 text-sm text-[#1E201D]/85 leading-snug">
                  {post.caption}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* Attributable Community Reviews Row */}
        <div className="mt-14 pt-10 border-t border-[#1E201D]/12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <p className="text-sm sm:text-[15px] text-[#1E201D]/85 leading-relaxed">
              “Finally a specialty bar in DHA Phase 8 that nails barista oat micro-foam.
              Their Iced Spanish Oat Latte and cardamom croissant are unmatched in Lahore.”
            </p>
            <p className="mt-4 text-xs text-[#545E46] font-medium">
              Amina Tariq <span aria-hidden="true">·</span> Architect, DHA Phase 8
            </p>
          </div>
          <div>
            <p className="text-sm sm:text-[15px] text-[#1E201D]/85 leading-relaxed">
              “Came for a late-night espresso at 11 PM and stayed through the entire QAFFA
              Baithak. Incredible acoustics, warm crowd, and zero-dairy ceremonial matcha.”
            </p>
            <p className="mt-4 text-xs text-[#545E46] font-medium">
              Hamza Sheikh <span aria-hidden="true">·</span> Creative Director, Gulberg
            </p>
          </div>
          <div>
            <p className="text-sm sm:text-[15px] text-[#1E201D]/85 leading-relaxed">
              “The Strawberry Matcha layers are legit Uji ceremonial grade—not sweet syrup.
              Being open until 2 AM makes this our regular weekend hangout.”
            </p>
            <p className="mt-4 text-xs text-[#545E46] font-medium">
              Zoya Mansoor <span aria-hidden="true">·</span> Product Designer, Lahore
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
