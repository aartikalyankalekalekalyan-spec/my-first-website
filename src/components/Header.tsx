import {Compass, Percent, ShoppingBag, UtensilsCrossed} from 'lucide-react';

interface HeaderProps {
  bagCount: number;
  activeNav: 'discover' | 'cuisines' | 'offers' | 'collections';
  onNavigate: (section: 'discover' | 'cuisines' | 'offers' | 'collections') => void;
  onOpenBag: () => void;
}

export function Header({bagCount, activeNav, onNavigate, onOpenBag}: HeaderProps) {
  return (
    <>
      <header className="relative md:sticky md:top-0 z-30 bg-white/95 backdrop-blur-md border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('discover');
            }}
            className="font-display text-2xl font-extrabold tracking-tight text-zinc-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E23744] rounded"
          >
            Craveline
          </a>

          {/* Zone 2: 4 clean single-line text navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
          >
            <button
              type="button"
              onClick={() => onNavigate('discover')}
              className={`py-2 transition-colors whitespace-nowrap shrink-0 hover:text-zinc-900 hover:underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E23744] rounded ${
                activeNav === 'discover' ? 'text-zinc-900 font-semibold' : ''
              }`}
            >
              Discover
            </button>
            <button
              type="button"
              onClick={() => onNavigate('cuisines')}
              className={`py-2 transition-colors whitespace-nowrap shrink-0 hover:text-zinc-900 hover:underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E23744] rounded ${
                activeNav === 'cuisines' ? 'text-zinc-900 font-semibold' : ''
              }`}
            >
              Cuisines
            </button>
            <button
              type="button"
              onClick={() => onNavigate('offers')}
              className={`py-2 transition-colors whitespace-nowrap shrink-0 hover:text-zinc-900 hover:underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E23744] rounded ${
                activeNav === 'offers' ? 'text-zinc-900 font-semibold' : ''
              }`}
            >
              Offers
            </button>
            <button
              type="button"
              onClick={() => onNavigate('collections')}
              className={`py-2 transition-colors whitespace-nowrap shrink-0 hover:text-zinc-900 hover:underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E23744] rounded ${
                activeNav === 'collections' ? 'text-zinc-900 font-semibold' : ''
              }`}
            >
              Collections
            </button>
          </nav>

          {/* Zone 3: Single primary action button */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenBag}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#E23744] hover:bg-[#CB202D] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E23744] focus-visible:ring-offset-2"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">
                {bagCount > 0 ? `Order Bag (${bagCount})` : 'Order Bag'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fixed Thumb-Zone Navigation (56px height = <9% mobile viewport) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-white/95 backdrop-blur-md border-t border-zinc-200 grid grid-cols-4 items-center px-2"
      >
        <button
          type="button"
          onClick={() => onNavigate('discover')}
          className={`flex flex-col items-center justify-center min-h-[44px] transition-colors cursor-pointer ${
            activeNav === 'discover' ? 'text-[#E23744]' : 'text-zinc-600'
          }`}
        >
          <Compass className="w-5 h-5" aria-hidden="true" />
          <span className="text-[11px] font-medium mt-0.5 leading-none">Discover</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('cuisines')}
          className={`flex flex-col items-center justify-center min-h-[44px] transition-colors cursor-pointer ${
            activeNav === 'cuisines' ? 'text-[#E23744]' : 'text-zinc-600'
          }`}
        >
          <UtensilsCrossed className="w-5 h-5" aria-hidden="true" />
          <span className="text-[11px] font-medium mt-0.5 leading-none">Cuisines</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('offers')}
          className={`flex flex-col items-center justify-center min-h-[44px] transition-colors cursor-pointer ${
            activeNav === 'offers' ? 'text-[#E23744]' : 'text-zinc-600'
          }`}
        >
          <Percent className="w-5 h-5" aria-hidden="true" />
          <span className="text-[11px] font-medium mt-0.5 leading-none">Offers</span>
        </button>
        <button
          type="button"
          onClick={onOpenBag}
          className="flex flex-col items-center justify-center min-h-[44px] text-zinc-700 hover:text-[#E23744] transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-1">
            <ShoppingBag className="w-5 h-5" aria-hidden="true" />
            {bagCount > 0 && (
              <span className="text-[11px] font-bold text-[#E23744] tabular-nums">
                {bagCount}
              </span>
            )}
          </div>
          <span className="text-[11px] font-medium mt-0.5 leading-none flex items-center gap-0.5">
            {bagCount > 0 ? 'Bag' : 'Order'}
          </span>
        </button>
      </nav>
    </>
  );
}
