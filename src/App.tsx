import {ArrowUpDown, RotateCcw, SlidersHorizontal} from 'lucide-react';
import {useMemo, useState} from 'react';
import {CuisineIcon} from './components/CuisineIcons';
import {Header} from './components/Header';
import {HeroDiscovery} from './components/HeroDiscovery';
import {OrderBagDrawer} from './components/OrderBagDrawer';
import {RestaurantCard} from './components/RestaurantCard';
import {RestaurantModal, type BagEntry} from './components/RestaurantModal';
import {
  CUISINE_CATEGORIES,
  DINING_COLLECTIONS,
  RESTAURANTS,
  type MenuItem,
  type Restaurant,
} from './data/foodDiscoveryData';

type QuickFilter =
  | 'all'
  | 'top-rated'
  | 'fast'
  | 'best-offers'
  | 'pure-veg'
  | 'late-night'
  | 'saved';

type SortOption = 'relevance' | 'rating' | 'delivery' | 'cost-low';

export default function App() {
  const [selectedNeighborhood, setSelectedNeighborhood] =
    useState<string>('All Bengaluru');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState<string>('all');
  const [quickFilter, setQuickFilter] = useState<QuickFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [savedIds, setSavedIds] = useState<string[]>([
    'nizams-copper-handi',
    'forno-di-napoli',
  ]);
  const [activeRestaurant, setActiveRestaurant] = useState<Restaurant | null>(null);
  const [bagItems, setBagItems] = useState<BagEntry[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<
    'discover' | 'cuisines' | 'offers' | 'collections'
  >('discover');

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleUpdateQuantity = (
    restaurant: Restaurant,
    item: MenuItem,
    delta: number,
  ) => {
    setBagItems((prev) => {
      const existingIndex = prev.findIndex(
        (entry) =>
          entry.restaurantId === restaurant.id && entry.item.id === item.id,
      );
      if (existingIndex === -1) {
        if (delta <= 0) return prev;
        return [
          ...prev,
          {
            restaurantId: restaurant.id,
            restaurantName: restaurant.name,
            item,
            quantity: delta,
          },
        ];
      }

      const nextQuantity = prev[existingIndex].quantity + delta;
      if (nextQuantity <= 0) {
        return prev.filter((_, idx) => idx !== existingIndex);
      }
      return prev.map((entry, idx) =>
        idx === existingIndex ? {...entry, quantity: nextQuantity} : entry,
      );
    });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleNavigate = (
    section: 'discover' | 'cuisines' | 'offers' | 'collections',
  ) => {
    setActiveNav(section);
    if (section === 'offers') {
      setQuickFilter('best-offers');
      scrollToSection('restaurants');
      return;
    }
    if (section === 'discover') {
      scrollToSection('top');
      return;
    }
    scrollToSection(section);
  };

  const handleQuickSearch = (term: string) => {
    setSearchQuery(term);
    scrollToSection('restaurants');
  };

  const handleSelectCollection = (
    preset: 'late-night' | 'fast' | 'top-rated' | 'pure-veg',
  ) => {
    setSelectedCuisine('all');
    setQuickFilter(preset);
    scrollToSection('restaurants');
  };

  const handleResetFilters = () => {
    setSelectedNeighborhood('All Bengaluru');
    setSearchQuery('');
    setSelectedCuisine('all');
    setQuickFilter('all');
    setSortBy('relevance');
  };

  const filteredRestaurants = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = RESTAURANTS.filter((restaurant) => {
      if (
        selectedNeighborhood !== 'All Bengaluru' &&
        restaurant.neighborhood !== selectedNeighborhood
      ) {
        return false;
      }

      if (
        selectedCuisine !== 'all' &&
        !restaurant.cuisineKeys.includes(selectedCuisine)
      ) {
        return false;
      }

      if (quickFilter === 'top-rated' && restaurant.rating < 4.7) return false;
      if (quickFilter === 'fast' && restaurant.deliveryMins > 25) return false;
      if (quickFilter === 'best-offers' && restaurant.offer.discountPercent < 30) {
        return false;
      }
      if (quickFilter === 'pure-veg' && !restaurant.isPureVeg) return false;
      if (quickFilter === 'late-night' && !restaurant.isLateNight) return false;
      if (quickFilter === 'saved' && !savedIds.includes(restaurant.id)) {
        return false;
      }

      if (query) {
        const matchesName = restaurant.name.toLowerCase().includes(query);
        const matchesCuisine = restaurant.cuisines.some((c) =>
          c.toLowerCase().includes(query),
        );
        const matchesArea = restaurant.neighborhood.toLowerCase().includes(query);
        const matchesDish = restaurant.menu.some(
          (m) =>
            m.name.toLowerCase().includes(query) ||
            m.description.toLowerCase().includes(query),
        );
        if (!matchesName && !matchesCuisine && !matchesArea && !matchesDish) {
          return false;
        }
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'delivery') return a.deliveryMins - b.deliveryMins;
      if (sortBy === 'cost-low') return a.costForTwo - b.costForTwo;
      return 0;
    });
  }, [
    selectedNeighborhood,
    selectedCuisine,
    quickFilter,
    searchQuery,
    sortBy,
    savedIds,
  ]);

  const totalBagCount = bagItems.reduce((sum, entry) => sum + entry.quantity, 0);
  const hasActiveFilters =
    selectedNeighborhood !== 'All Bengaluru' ||
    selectedCuisine !== 'all' ||
    quickFilter !== 'all' ||
    searchQuery.trim().length > 0;

  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-900">
      <Header
        bagCount={totalBagCount}
        activeNav={activeNav}
        onNavigate={handleNavigate}
        onOpenBag={() => setIsBagOpen(true)}
      />

      <main className="flex-1">
        <HeroDiscovery
          selectedNeighborhood={selectedNeighborhood}
          onSelectNeighborhood={(area) => {
            setSelectedNeighborhood(area);
          }}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onQuickSearch={handleQuickSearch}
        />

        {/* Section 1: Explore by Cuisine */}
        <section
          id="cuisines"
          className="bg-zinc-50/70 border-b border-zinc-200/80 py-10 sm:py-12"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-baseline justify-between gap-4 mb-6">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-900">
                  Explore by Cuisine
                </h2>
                <p className="text-sm text-zinc-600 mt-1">
                  Tap any specialty to filter nearby delivery kitchens
                </p>
              </div>
              {selectedCuisine !== 'all' && (
                <button
                  type="button"
                  onClick={() => setSelectedCuisine('all')}
                  className="text-xs sm:text-sm font-semibold text-[#E23744] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
                >
                  Show all cuisines
                </button>
              )}
            </div>

            <div className="flex lg:grid lg:grid-cols-7 gap-3 overflow-x-auto no-scrollbar pb-2 lg:pb-0 snap-x">
              {CUISINE_CATEGORIES.map((cuisine) => {
                const isActive = selectedCuisine === cuisine.key;
                return (
                  <button
                    key={cuisine.key}
                    type="button"
                    onClick={() => {
                      setSelectedCuisine(cuisine.key);
                      scrollToSection('restaurants');
                    }}
                    className={`snap-start shrink-0 min-w-[132px] lg:min-w-0 p-4 rounded-2xl border text-left transition-all duration-150 cursor-pointer flex flex-col justify-between min-h-[104px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E23744] ${
                      isActive
                        ? 'bg-[#E23744] border-[#E23744] text-white shadow-md shadow-[#E23744]/15'
                        : 'bg-white border-zinc-200 text-zinc-800 hover:border-zinc-300 hover:shadow-sm'
                    }`}
                  >
                    <CuisineIcon
                      cuisineKey={cuisine.key}
                      className={`w-6 h-6 ${
                        isActive ? 'text-white' : 'text-[#E23744]'
                      }`}
                    />
                    <div className="mt-3">
                      <p className="font-display text-sm font-bold leading-snug whitespace-nowrap">
                        {cuisine.label}
                      </p>
                      <p
                        className={`text-xs mt-0.5 tabular-nums ${
                          isActive ? 'text-white/85' : 'text-zinc-500'
                        }`}
                      >
                        {cuisine.kitchenCount}{' '}
                        {cuisine.kitchenCount === 1 ? 'kitchen' : 'kitchens'}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 2: Restaurant Discovery Feed & Live Offers */}
        <section id="restaurants" className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900">
                  {selectedNeighborhood === 'All Bengaluru'
                    ? 'Restaurants & Live Offers'
                    : `Restaurants in ${selectedNeighborhood}`}
                </h2>
                <p className="text-sm text-zinc-600 mt-1 tabular-nums">
                  Showing {filteredRestaurants.length} of {RESTAURANTS.length}{' '}
                  active kitchens
                  {searchQuery.trim() ? ` matching "${searchQuery.trim()}"` : ''}
                </p>
              </div>

              {/* Sort Control */}
              <div className="flex items-center gap-3 self-start lg:self-auto">
                <label
                  htmlFor="sort-restaurants"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 whitespace-nowrap"
                >
                  <ArrowUpDown className="w-3.5 h-3.5" aria-hidden="true" />
                  Sort by
                </label>
                <select
                  id="sort-restaurants"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="min-h-[44px] px-3.5 rounded-xl border border-zinc-200 bg-white text-sm font-medium text-zinc-800 cursor-pointer focus:outline-none focus:border-[#E23744]"
                >
                  <option value="relevance">Relevance</option>
                  <option value="rating">Rating: High to Low</option>
                  <option value="delivery">Delivery Time</option>
                  <option value="cost-low">Cost: Low to High</option>
                </select>
              </div>
            </div>

            {/* Interactive Filter Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-8">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 mr-1 shrink-0">
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                Filters
              </span>
              {(
                [
                  {key: 'all', label: 'All Kitchens'},
                  {key: 'top-rated', label: 'Rating 4.7+'},
                  {key: 'fast', label: 'Under 25 min'},
                  {key: 'best-offers', label: '30%+ Off Deals'},
                  {key: 'pure-veg', label: 'Pure Veg'},
                  {key: 'late-night', label: 'Late Night'},
                  {key: 'saved', label: `Saved (${savedIds.length})`},
                ] as const
              ).map((tab) => {
                const active = quickFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setQuickFilter(tab.key)}
                    className={`px-4 py-2 min-h-[44px] rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                      active
                        ? 'bg-zinc-900 text-white border-zinc-900'
                        : 'bg-zinc-50 text-zinc-700 border-zinc-200 hover:bg-zinc-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-xl text-xs sm:text-sm font-medium text-[#E23744] hover:bg-[#E23744]/5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Reset
                </button>
              )}
            </div>

            {/* Grid or Empty State */}
            {filteredRestaurants.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                {filteredRestaurants.map((restaurant) => (
                  <RestaurantCard
                    key={restaurant.id}
                    restaurant={restaurant}
                    isSaved={savedIds.includes(restaurant.id)}
                    onToggleSave={handleToggleSave}
                    onSelectRestaurant={setActiveRestaurant}
                  />
                ))}
              </div>
            ) : (
              <div className="py-16 px-6 rounded-2xl border border-zinc-200 bg-zinc-50 text-center">
                <h3 className="font-display text-lg font-bold text-zinc-900">
                  No kitchens match your current filters
                </h3>
                <p className="text-sm text-zinc-600 mt-1.5 max-w-md mx-auto">
                  Try widening your neighborhood selection or clearing one of your active dietary or offer filters.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-6 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#E23744] hover:bg-[#CB202D] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Show All Restaurants
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Section 3: Curated Dining Collections */}
        <section
          id="collections"
          className="bg-zinc-50/80 border-t border-zinc-200/80 py-12 sm:py-16"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-8">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900">
                Curated Dining Collections
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 mt-1.5">
                Handpicked lists tailored by delivery speed, late-night hours, and guest ratings
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {DINING_COLLECTIONS.map((collection) => {
                const isSelected = quickFilter === collection.filterPreset;
                return (
                  <button
                    key={collection.id}
                    type="button"
                    onClick={() => handleSelectCollection(collection.filterPreset)}
                    className={`p-6 rounded-2xl border text-left transition-all duration-150 cursor-pointer flex flex-col justify-between min-h-[168px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E23744] ${
                      isSelected
                        ? 'bg-zinc-900 text-white border-zinc-900 shadow-md'
                        : 'bg-white text-zinc-900 border-zinc-200 hover:border-zinc-300 hover:-translate-y-0.5'
                    }`}
                  >
                    <div>
                      <span
                        className={`text-xs font-semibold tabular-nums ${
                          isSelected ? 'text-[#E23744]' : 'text-zinc-400'
                        }`}
                      >
                        {collection.indexLabel}.
                      </span>
                      <h3 className="font-display text-lg font-bold mt-2 tracking-tight">
                        {collection.title}
                      </h3>
                      <p
                        className={`text-sm mt-1.5 leading-relaxed ${
                          isSelected ? 'text-zinc-300' : 'text-zinc-600'
                        }`}
                      >
                        {collection.subtitle}
                      </p>
                    </div>
                    <p
                      className={`text-xs font-semibold mt-5 pt-3 border-t tabular-nums ${
                        isSelected
                          ? 'border-white/15 text-zinc-200'
                          : 'border-zinc-100 text-[#E23744]'
                      }`}
                    >
                      {collection.countLabel}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer (extra bottom padding on mobile so 56px bottom nav never overlaps) */}
      <footer className="bg-white border-t border-zinc-200 pt-10 pb-24 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <span className="font-display text-xl font-extrabold tracking-tight text-zinc-900">
              Craveline
            </span>
            <p className="text-xs text-zinc-500 mt-1">
              Neighborhood food discovery, curated kitchens, and transparent offers.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-600">
            <button
              type="button"
              onClick={() => handleNavigate('discover')}
              className="hover:text-zinc-900 cursor-pointer"
            >
              Discover
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('cuisines')}
              className="hover:text-zinc-900 cursor-pointer"
            >
              Cuisines
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('offers')}
              className="hover:text-zinc-900 cursor-pointer"
            >
              Live Offers
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('collections')}
              className="hover:text-zinc-900 cursor-pointer"
            >
              Collections
            </button>
            <span className="text-zinc-400">© 2026 Craveline</span>
          </div>
        </div>
      </footer>

      {/* Interactive Modals / Drawers (never opened on initial load) */}
      <RestaurantModal
        restaurant={activeRestaurant}
        bagItems={bagItems}
        onClose={() => setActiveRestaurant(null)}
        onUpdateQuantity={handleUpdateQuantity}
        onOpenBag={() => setIsBagOpen(true)}
      />

      <OrderBagDrawer
        isOpen={isBagOpen}
        bagItems={bagItems}
        onClose={() => setIsBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onClearBag={() => setBagItems([])}
      />
    </div>
  );
}
