import {Check, Copy, Minus, Plus, Star, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import type {MenuItem, Restaurant} from '../data/foodDiscoveryData';
import {ResilientImage} from './ResilientImage';

export interface BagEntry {
  restaurantId: string;
  restaurantName: string;
  item: MenuItem;
  quantity: number;
}

interface RestaurantModalProps {
  restaurant: Restaurant | null;
  bagItems: BagEntry[];
  onClose: () => void;
  onUpdateQuantity: (restaurant: Restaurant, item: MenuItem, delta: number) => void;
  onOpenBag: () => void;
}

export function RestaurantModal({
  restaurant,
  bagItems,
  onClose,
  onUpdateQuantity,
  onOpenBag,
}: RestaurantModalProps) {
  const [vegOnly, setVegOnly] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    setVegOnly(false);
    setCopiedCode(false);
  }, [restaurant?.id]);

  useEffect(() => {
    if (!restaurant) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [restaurant, onClose]);

  if (!restaurant) return null;

  const filteredMenu = vegOnly
    ? restaurant.menu.filter((item) => item.isVeg)
    : restaurant.menu;

  const restaurantBagItems = bagItems.filter(
    (entry) => entry.restaurantId === restaurant.id,
  );
  const totalBagCount = bagItems.reduce((sum, entry) => sum + entry.quantity, 0);
  const totalBagAmount = bagItems.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0,
  );

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(restaurant.offer.code).catch(() => {});
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-restaurant-title"
    >
      <div
        className="w-full sm:max-w-2xl max-h-[90vh] bg-white rounded-t-3xl sm:rounded-2xl overflow-hidden flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile sheet drag affordance */}
        <div className="sm:hidden pt-2.5 pb-1 flex justify-center bg-white">
          <div className="w-10 h-1.5 rounded-full bg-zinc-300" aria-hidden="true" />
        </div>

        {/* Cover Header */}
        <div className="relative h-48 sm:h-56 bg-zinc-900 shrink-0">
          <ResilientImage
            src={restaurant.image}
            alt={restaurant.name}
            fallbackTitle={restaurant.name}
            className={`w-full h-full object-cover ${
              restaurant.imageFocus ?? 'object-center'
            }`}
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/25"
            aria-hidden="true"
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close restaurant menu"
            className="absolute top-3 right-3 w-11 h-11 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-5 right-5 text-white">
            <div className="flex items-end justify-between gap-4">
              <div className="min-w-0">
                <h2
                  id="modal-restaurant-title"
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight truncate"
                >
                  {restaurant.name}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-200 mt-1 truncate">
                  {restaurant.cuisines.join(' · ')}
                  <span aria-hidden="true"> · </span>
                  {restaurant.address}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-700 text-white text-sm font-semibold tabular-nums">
                  <span>{restaurant.rating.toFixed(1)}</span>
                  <Star className="w-3.5 h-3.5 fill-white" aria-hidden="true" />
                </span>
                <p className="text-[11px] text-zinc-200 mt-1 tabular-nums">
                  {restaurant.reviewCount.toLocaleString('en-IN')} reviews
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Scrollable Menu Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Logistics & Offer Strip */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-zinc-200">
            <div className="text-xs sm:text-sm text-zinc-600 tabular-nums">
              <span className="font-semibold text-zinc-900">
                {restaurant.deliveryRange}
              </span>
              <span aria-hidden="true"> · </span>
              <span>{restaurant.distanceKm.toFixed(1)} km away</span>
              <span aria-hidden="true"> · </span>
              <span>₹{restaurant.costForTwo.toLocaleString('en-IN')} for two</span>
            </div>

            <button
              type="button"
              onClick={handleCopyCode}
              className="flex items-center justify-between sm:justify-start gap-3 px-3.5 py-2.5 min-h-[44px] rounded-xl bg-zinc-50 border border-zinc-200 hover:border-[#E23744]/50 text-left transition-colors cursor-pointer"
            >
              <div>
                <p className="text-xs font-bold text-[#E23744]">
                  {restaurant.offer.headline}
                </p>
                <p className="text-[11px] text-zinc-600">
                  Code <span className="font-semibold text-zinc-900">{restaurant.offer.code}</span>
                  {' · '}Auto-applied in bag
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-700 shrink-0">
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy
                  </>
                )}
              </span>
            </button>
          </div>

          {/* Menu Header & Dietary Filter */}
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-display text-lg font-bold text-zinc-900">
              Recommended Menu ({filteredMenu.length})
            </h3>
            {!restaurant.isPureVeg && (
              <div className="flex items-center gap-1 p-1 bg-zinc-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setVegOnly(false)}
                  className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    !vegOnly
                      ? 'bg-white text-zinc-900 shadow-sm'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  All Dishes
                </button>
                <button
                  type="button"
                  onClick={() => setVegOnly(true)}
                  className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    vegOnly
                      ? 'bg-white text-emerald-800 shadow-sm'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  Veg Only
                </button>
              </div>
            )}
          </div>

          {/* Dish List */}
          <div className="divide-y divide-zinc-100">
            {filteredMenu.map((item) => {
              const entry = restaurantBagItems.find((b) => b.item.id === item.id);
              const quantity = entry?.quantity ?? 0;

              return (
                <div
                  key={item.id}
                  className="py-4 first:pt-0 last:pb-0 flex items-start justify-between gap-4"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      {/* Standard Veg / Non-Veg dietary symbol */}
                      <span
                        className={`w-4 h-4 rounded-sm border flex items-center justify-center shrink-0 ${
                          item.isVeg ? 'border-emerald-700' : 'border-[#E23744]'
                        }`}
                        aria-label={item.isVeg ? 'Vegetarian' : 'Non-vegetarian'}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            item.isVeg ? 'bg-emerald-700' : 'bg-[#E23744]'
                          }`}
                        />
                      </span>
                      {item.isBestseller && (
                        <span className="text-xs font-semibold text-[#E23744]">
                          Bestseller
                        </span>
                      )}
                    </div>
                    <h4 className="font-display text-base font-semibold text-zinc-900 mt-1">
                      {item.name}
                    </h4>
                    <div className="mt-0.5 flex items-center gap-2 text-sm text-zinc-900 font-semibold tabular-nums">
                      <span>₹{item.price}</span>
                      {item.calories && (
                        <>
                          <span className="text-zinc-300" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-xs font-normal text-zinc-500">
                            {item.calories}
                          </span>
                        </>
                      )}
                    </div>
                    <p className="mt-1.5 text-sm text-zinc-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Quantity Control (44px height touch target) */}
                  <div className="shrink-0 pt-2">
                    {quantity === 0 ? (
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(restaurant, item, 1)}
                        className="px-5 py-2 min-h-[44px] rounded-xl border border-[#E23744] text-[#E23744] hover:bg-[#E23744] hover:text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Add +
                      </button>
                    ) : (
                      <div className="inline-flex items-center rounded-xl bg-[#E23744] text-white min-h-[44px] overflow-hidden">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(restaurant, item, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-10 min-h-[44px] flex items-center justify-center hover:bg-[#CB202D] transition-colors cursor-pointer"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center text-sm font-bold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(restaurant, item, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-10 min-h-[44px] flex items-center justify-center hover:bg-[#CB202D] transition-colors cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sticky Bag Footer when items exist */}
        {totalBagCount > 0 && (
          <div className="p-4 sm:px-6 bg-zinc-50 border-t border-zinc-200 flex items-center justify-between gap-4 shrink-0">
            <div>
              <p className="text-sm font-bold text-zinc-900 tabular-nums">
                {totalBagCount} {totalBagCount === 1 ? 'item' : 'items'} · ₹
                {totalBagAmount.toLocaleString('en-IN')}
              </p>
              <p className="text-xs text-zinc-600">
                Promo discounts calculated in bag
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenBag();
              }}
              className="px-5 py-2.5 min-h-[44px] rounded-xl bg-[#E23744] hover:bg-[#CB202D] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              View Order Bag
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
