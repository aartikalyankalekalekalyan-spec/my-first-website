import {ChevronDown, MapPin, Search, X} from 'lucide-react';
import {HERO_BANNER_IMAGE, NEIGHBORHOODS} from '../data/foodDiscoveryData';
import {ResilientImage} from './ResilientImage';

interface HeroDiscoveryProps {
  selectedNeighborhood: string;
  onSelectNeighborhood: (neighborhood: string) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onQuickSearch: (term: string) => void;
}

const TRENDING_TERMS = [
  'Butter Chicken',
  'Burrata Pizza',
  'Tonkotsu Ramen',
  'Tiramisu',
];

export function HeroDiscovery({
  selectedNeighborhood,
  onSelectNeighborhood,
  searchQuery,
  onSearchChange,
  onQuickSearch,
}: HeroDiscoveryProps) {
  return (
    <section id="top" className="relative bg-zinc-950">
      {/* Full-bleed Culinary Banner with Measured Scrim */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={HERO_BANNER_IMAGE}
            alt="Artisanal dining spread featuring saffron biryani, wood-fired pizza, and charcoal skewers"
            fallbackTitle="Craveline Culinary Table"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/65 to-black/50"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-zinc-200 mb-3 tracking-wide">
              Bengaluru Dining &amp; Express Delivery
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-extrabold tracking-tight text-white leading-[1.08] [text-wrap:balance]">
              Discover the finest kitchens across your neighborhood
            </h1>
            <p className="mt-4 text-base sm:text-lg text-zinc-200 max-w-2xl leading-relaxed">
              Explore chef-driven menus, verified diner ratings, and direct kitchen offers ready for hot doorstep dispatch.
            </p>
          </div>

          {/* Unified Location + Search Bar */}
          <div className="mt-8 max-w-3xl bg-white rounded-2xl p-2 shadow-xl shadow-black/25 border border-white/10">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-0">
              {/* Neighborhood Selector */}
              <div className="relative flex items-center sm:w-56 shrink-0 border-b sm:border-b-0 sm:border-r border-zinc-200 pb-2 sm:pb-0 sm:pr-2">
                <MapPin
                  className="w-4 h-4 text-[#E23744] ml-3 shrink-0 pointer-events-none"
                  aria-hidden="true"
                />
                <label htmlFor="neighborhood-select" className="sr-only">
                  Select neighborhood
                </label>
                <select
                  id="neighborhood-select"
                  value={selectedNeighborhood}
                  onChange={(e) => onSelectNeighborhood(e.target.value)}
                  className="w-full min-h-[44px] pl-2 pr-8 bg-transparent text-sm font-semibold text-zinc-900 appearance-none cursor-pointer focus:outline-none"
                >
                  {NEIGHBORHOODS.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="w-4 h-4 text-zinc-500 absolute right-3 pointer-events-none"
                  aria-hidden="true"
                />
              </div>

              {/* Search Input */}
              <div className="relative flex-1 flex items-center">
                <Search
                  className="w-4 h-4 text-zinc-400 ml-3 shrink-0 pointer-events-none"
                  aria-hidden="true"
                />
                <label htmlFor="restaurant-search" className="sr-only">
                  Search for restaurants, cuisines, or dishes
                </label>
                <input
                  id="restaurant-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search for biryani, burrata pizza, ramen, or kitchen..."
                  className="w-full min-h-[44px] pl-2.5 pr-10 bg-transparent text-sm text-zinc-900 placeholder:text-zinc-500 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Clear search"
                    className="absolute right-1 min-w-[40px] min-h-[40px] flex items-center justify-center text-zinc-400 hover:text-zinc-700 cursor-pointer rounded-lg"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Quick-pick search triggers */}
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-zinc-300">
            <span className="text-zinc-400">Popular searches:</span>
            {TRENDING_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => onQuickSearch(term)}
                className="text-zinc-200 hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 4-Column Quantitative Proof Strip */}
      <div className="bg-zinc-900 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/10">
            <div className="lg:pr-6">
              <p className="font-display text-xl sm:text-2xl font-bold text-white tabular-nums">
                6 Kitchens
              </p>
              <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                Curated neighborhood partners
              </p>
            </div>
            <div className="lg:px-6">
              <p className="font-display text-xl sm:text-2xl font-bold text-white tabular-nums">
                4.7 Avg Rating
              </p>
              <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                Across 10,970+ verified orders
              </p>
            </div>
            <div className="lg:px-6">
              <p className="font-display text-xl sm:text-2xl font-bold text-white tabular-nums">
                24 min
              </p>
              <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                Median kitchen dispatch time
              </p>
            </div>
            <div className="lg:pl-6">
              <p className="font-display text-xl sm:text-2xl font-bold text-white tabular-nums">
                Up to 60% Off
              </p>
              <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                Live promo codes applied at checkout
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
