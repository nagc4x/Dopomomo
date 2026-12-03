import React from 'react';
import { Star } from 'lucide-react';
import { Restaurant } from '../shared/types';
import { FoodVisual } from './FoodVisual';

export function RestaurantCard({
  restaurant,
  onSelect,
}: {
  restaurant: Restaurant;
  onSelect: (id: string) => void;
}) {
  return (
    <article className="group bg-white rounded-2xl border border-stone-200/80 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md flex flex-col">
      <button
        type="button"
        onClick={() => onSelect(restaurant.id)}
        className="text-left w-full flex flex-col flex-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF4B1F]"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
          <FoodVisual
            visualKey={restaurant.visualKey}
            alt={restaurant.name}
            className="transition-transform duration-300 group-hover:scale-[1.03]"
          />
          {restaurant.discountBadge && (
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent pt-8 pb-3 px-4 flex items-end justify-between">
              <span className="text-white font-display font-bold text-sm tracking-tight">
                {restaurant.discountBadge}
              </span>
              {restaurant.isPureVeg && (
                <span className="text-xs font-medium text-emerald-200">
                  Pure Veg
                </span>
              )}
            </div>
          )}
          {!restaurant.discountBadge && restaurant.isPureVeg && (
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent pt-6 pb-2.5 px-4">
              <span className="text-xs font-medium text-emerald-200">
                Pure Veg Kitchen
              </span>
            </div>
          )}
        </div>

        <div className="p-4 flex-1 flex flex-col justify-between gap-2">
          <div>
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display font-bold text-base text-stone-900 leading-snug group-hover:text-[#FF4B1F] transition-colors">
                {restaurant.name}
              </h3>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-stone-900 font-mono tabular-nums shrink-0 pt-0.5">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                {restaurant.rating.toFixed(1)}
              </span>
            </div>
            <p className="text-xs text-stone-500 mt-1 truncate">
              {restaurant.cuisineLabel}
            </p>
          </div>

          <div className="pt-2 border-t border-stone-100 flex items-center gap-2 text-xs text-stone-600 tabular-nums">
            <span>{restaurant.deliveryTimeMinutes} mins</span>
            <span aria-hidden="true">·</span>
            <span>₹{restaurant.priceForTwo} for two</span>
            <span aria-hidden="true">·</span>
            <span>
              {restaurant.deliveryFee === 0
                ? 'Free delivery'
                : `₹${restaurant.deliveryFee} delivery`}
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}
