import {Bookmark, ChevronRight, Star} from 'lucide-react';
import type {Restaurant} from '../data/foodDiscoveryData';
import {ResilientImage} from './ResilientImage';

interface RestaurantCardProps {
  restaurant: Restaurant;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onSelectRestaurant: (restaurant: Restaurant) => void;
}

export function RestaurantCard({
  restaurant,
  isSaved,
  onToggleSave,
  onSelectRestaurant,
}: RestaurantCardProps) {
  return (
    <article className="group bg-white rounded-2xl border border-zinc-200/90 overflow-hidden transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-zinc-900/5 flex flex-col">
      {/* Visual Area (65%+ dominance) */}
      <div className="relative aspect-[4/3] bg-zinc-900 overflow-hidden">
        <button
          type="button"
          onClick={() => onSelectRestaurant(restaurant)}
          className="w-full h-full block text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E23744]"
          aria-label={`Open menu and offers for ${restaurant.name}`}
        >
          <ResilientImage
            src={restaurant.image}
            alt={`${restaurant.name} signature dish`}
            fallbackTitle={restaurant.name}
            className={`w-full h-full object-cover ${
              restaurant.imageFocus ?? 'object-center'
            } transition-transform duration-300 group-hover:scale-[1.03]`}
          />
          {/* Measured dark gradient scrim for offer legibility */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-3 left-4 right-4 text-white">
            <p className="font-display text-base font-bold tracking-tight leading-snug">
              {restaurant.offer.headline}
            </p>
            <p className="text-xs text-zinc-200 mt-0.5 truncate">
              {restaurant.offer.subtext}
            </p>
          </div>
        </button>

        {/* Save / Bookmark Toggle (44x44px minimum touch target) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(restaurant.id);
          }}
          aria-pressed={isSaved}
          aria-label={
            isSaved ? `Remove ${restaurant.name} from saved` : `Save ${restaurant.name}`
          }
          className="absolute top-2.5 right-2.5 w-11 h-11 rounded-full bg-black/45 backdrop-blur-sm hover:bg-black/65 flex items-center justify-center text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <Bookmark
            className={`w-4 h-4 ${isSaved ? 'fill-[#E23744] text-[#E23744]' : 'text-white'}`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Card Body */}
      <button
        type="button"
        onClick={() => onSelectRestaurant(restaurant)}
        className="p-4 sm:p-5 text-left flex-1 flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E23744]"
      >
        <div>
          {/* Title + Rating */}
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-lg font-bold text-zinc-900 tracking-tight leading-snug truncate">
              {restaurant.name}
            </h3>
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-700 text-white text-xs font-semibold tabular-nums shrink-0"
              aria-label={`Rated ${restaurant.rating} out of 5`}
            >
              <span>{restaurant.rating.toFixed(1)}</span>
              <Star className="w-3 h-3 fill-white" aria-hidden="true" />
            </span>
          </div>

          {/* Unboxed Cuisines + Cost for Two */}
          <div className="mt-1.5 flex items-baseline justify-between gap-3 text-sm text-zinc-600">
            <p className="truncate">{restaurant.cuisines.join(' · ')}</p>
            <span className="shrink-0 font-medium text-zinc-700 tabular-nums">
              ₹{restaurant.costForTwo.toLocaleString('en-IN')} for two
            </span>
          </div>

          {/* Unboxed ETA + Distance + Neighborhood */}
          <p className="mt-1 text-xs text-zinc-500 tabular-nums">
            {restaurant.deliveryRange}
            <span aria-hidden="true"> · </span>
            {restaurant.distanceKm.toFixed(1)} km
            <span aria-hidden="true"> · </span>
            {restaurant.neighborhood}
          </p>
        </div>

        {/* Hairline Footer */}
        <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center justify-between gap-3 text-xs">
          <span className="text-zinc-500 truncate tabular-nums">
            {restaurant.isPureVeg ? 'Pure Veg' : `${restaurant.reviewCount.toLocaleString('en-IN')} ratings`}
            <span aria-hidden="true"> · </span>
            {restaurant.openUntil}
          </span>
          <span className="inline-flex items-center gap-0.5 font-semibold text-[#E23744] group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0">
            View menu
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
        </div>
      </button>
    </article>
  );
}
