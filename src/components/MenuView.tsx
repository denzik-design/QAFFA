import React, { useMemo, useState } from 'react';
import { Check, Plus, Search, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
  MILK_OPTIONS,
  MilkOption,
  QAFFA_BRAND,
} from '../data/qaffaData';
import { ResilientImage } from './ResilientImage';

interface MenuViewProps {
  onAddToOrder: (item: MenuItem, selectedMilk?: MilkOption) => void;
}

type CategoryFilter = 'All' | MenuCategory;
type MilkFilter = 'All' | MilkOption;

export const MenuView: React.FC<MenuViewProps> = ({ onAddToOrder }) => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [milkFilter, setMilkFilter] = useState<MilkFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMilks, setSelectedMilks] = useState<Record<string, MilkOption>>({});
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' || item.category === activeCategory;
      const matchesMilk =
        milkFilter === 'All' ||
        !item.availableMilks ||
        item.availableMilks.includes(milkFilter);
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCategory && matchesMilk && matchesQuery;
    });
  }, [activeCategory, milkFilter, searchQuery]);

  const handleSelectMilk = (itemId: string, milk: MilkOption) => {
    setSelectedMilks((prev) => ({ ...prev, [itemId]: milk }));
  };

  const handleAdd = (item: MenuItem) => {
    const chosenMilk = item.availableMilks
      ? selectedMilks[item.id] ||
        (milkFilter !== 'All' && item.availableMilks.includes(milkFilter)
          ? milkFilter
          : item.defaultMilk)
      : undefined;

    onAddToOrder(item, chosenMilk);
    setJustAddedId(item.id);
    window.setTimeout(() => {
      setJustAddedId((current) => (current === item.id ? null : current));
    }, 1100);
  };

  return (
    <div className="bg-[#F7F5F0] text-[#1E201D] min-h-screen">
      {/* Menu Header Banner */}
      <section className="bg-[#545E46] text-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <p className="text-xs sm:text-sm text-[#E5B87B] font-medium tracking-wide">
            Official QAFFA Bar Menu <span aria-hidden="true">·</span> {MENU_ITEMS.length} Drinks · All Prices in PKR
          </p>
          <div className="mt-3 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#F7F5F0] max-w-2xl">
              Coffee, Signature Lattes &amp; Chillers
            </h1>
            <p className="text-sm sm:text-base text-[#F7F5F0]/80 max-w-md leading-relaxed">
              Customize every espresso, signature latte, ice blended drink, and hot
              chocolate with Oat, Almond, Soy, or Coconut milk—freshly prepared at DHA
              Phase 8 Commercial Broadway.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Category, Search & Milk Filter Toolbar */}
      <section className="sticky top-16 z-30 bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#1E201D]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 space-y-3">
          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 -mx-1 px-1"
          >
            {(['All', ...MENU_CATEGORIES] as CategoryFilter[]).map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#545E46] ${
                    isActive
                      ? 'bg-[#545E46] text-[#F7F5F0]'
                      : 'bg-transparent text-[#1E201D]/70 hover:text-[#1E201D] hover:bg-[#1E201D]/6'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search Input + Plant Milk Filter Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative w-full sm:max-w-xs">
              <Search className="w-4 h-4 text-[#1E201D]/45 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Qaffa menu..."
                aria-label="Search Qaffa menu"
                className="w-full pl-9 pr-8 py-2 text-sm rounded-md bg-white border border-[#1E201D]/15 text-[#1E201D] placeholder:text-[#1E201D]/45 focus:outline-none focus:border-[#545E46]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#1E201D]/45 hover:text-[#1E201D] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0 overflow-x-auto">
              <span className="text-xs font-medium text-[#1E201D]/60 whitespace-nowrap shrink-0">
                Milk Base:
              </span>
              <div
                role="group"
                aria-label="Filter by plant milk alternative"
                className="flex items-center gap-1 p-1 bg-[#EDE9E0] rounded-lg shrink-0"
              >
                {(['All', ...MILK_OPTIONS] as MilkFilter[]).map((milk) => {
                  const isSelected = milkFilter === milk;
                  return (
                    <button
                      key={milk}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setMilkFilter(milk)}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                        isSelected
                          ? 'bg-[#1E201D] text-[#E5B87B]'
                          : 'text-[#1E201D]/75 hover:text-[#1E201D]'
                      }`}
                    >
                      {milk}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <div className="flex items-center justify-between pb-6 border-b border-[#1E201D]/10">
          <p className="text-sm text-[#1E201D]/70 tabular-nums">
            Showing {filteredItems.length}{' '}
            {filteredItems.length === 1 ? 'item' : 'items'}
            {activeCategory !== 'All' ? ` · ${activeCategory}` : ''}
            {milkFilter !== 'All' ? ` · Compatible with ${milkFilter} Milk` : ''}
          </p>
          <a
            href={QAFFA_BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-block text-xs font-semibold text-[#545E46] hover:text-[#1E201D] transition-colors"
          >
            Direct Delivery WhatsApp: {QAFFA_BRAND.phoneLocal}
          </a>
        </div>

        {filteredItems.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-display text-xl font-semibold text-[#1E201D]">
              No menu items match “{searchQuery}”
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
                setMilkFilter('All');
              }}
              className="mt-4 px-4 py-2 rounded-md bg-[#545E46] text-[#F7F5F0] text-sm font-semibold hover:bg-[#434C37] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredItems.map((item) => {
              const activeMilk = item.availableMilks
                ? selectedMilks[item.id] ||
                  (milkFilter !== 'All' && item.availableMilks.includes(milkFilter)
                    ? milkFilter
                    : item.defaultMilk)
                : undefined;
              const isAdded = justAddedId === item.id;

              return (
                <article
                  key={item.id}
                  className="group bg-white rounded-xl border border-[#1E201D]/8 overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div>
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#EDE9E0]">
                      <ResilientImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="p-6">
                      <div className="flex items-center justify-between gap-3 text-xs text-[#545E46]">
                        <span>
                          {item.category}
                          {item.isHouseFavorite ? ' · Popular' : ''}
                        </span>
                        <span className="font-semibold text-[#1E201D] text-sm tabular-nums whitespace-nowrap shrink-0">
                          Rs. {item.pricePkr.toLocaleString('en-PK')}
                        </span>
                      </div>

                      <h2 className="mt-2 font-display text-lg sm:text-xl font-semibold text-[#1E201D]">
                        {item.name}
                      </h2>

                      <p className="mt-2 text-sm text-[#1E201D]/72 leading-relaxed">
                        {item.description}
                      </p>

                      <p className="mt-3 text-xs text-[#1E201D]/55">
                        {item.notes}
                      </p>
                    </div>
                  </div>

                  {/* Interactive Milk Selector & Add to WhatsApp Order */}
                  <div className="px-6 pb-6 pt-4 border-t border-[#1E201D]/8 space-y-4">
                    {item.availableMilks && item.availableMilks.length > 0 && (
                      <div>
                        <span className="block text-[11px] font-medium text-[#1E201D]/60 mb-2">
                          Select Plant Milk
                        </span>
                        <div
                          role="group"
                          aria-label={`Plant milk options for ${item.name}`}
                          className="flex flex-wrap gap-1.5"
                        >
                          {item.availableMilks.map((milk) => {
                            const chosen = activeMilk === milk;
                            return (
                              <button
                                key={milk}
                                type="button"
                                aria-pressed={chosen}
                                onClick={() => handleSelectMilk(item.id, milk)}
                                className={`px-2.5 py-1 text-xs font-medium rounded border transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                                  chosen
                                    ? 'bg-[#545E46] text-[#F7F5F0] border-[#545E46]'
                                    : 'bg-[#F7F5F0] text-[#1E201D]/75 border-[#1E201D]/15 hover:border-[#545E46]'
                                }`}
                              >
                                {milk}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => handleAdd(item)}
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-sm font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#545E46] ${
                        isAdded
                          ? 'bg-[#545E46] text-[#E5B87B]'
                          : 'bg-[#1E201D] text-[#F7F5F0] hover:bg-[#545E46]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          Added to Order
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" />
                          Add{activeMilk ? ` (${activeMilk})` : ''}
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
