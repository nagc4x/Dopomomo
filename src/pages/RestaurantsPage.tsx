import React, { useEffect, useMemo, useState } from 'react';
import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import { useDopomomo } from '../context/DopomomoContext';
import {
  FOOD_CATEGORIES,
  RESTAURANTS,
  filterAndSortRestaurants,
} from '../shared/catalog';
import {
  FoodCategoryName,
  RestaurantFilters,
  RestaurantSort,
} from '../shared/types';
import { RestaurantCard } from '../components/RestaurantCard';

const DEFAULT_FILTERS: RestaurantFilters = {
  minRating: null,
  maxDeliveryTime: null,
  priceBucket: 'all',
  pureVegOnly: false,
  offersOnly: false,
  cuisine: 'All',
};

export function RestaurantsPage() {
  const { navigate, currentPath } = useDopomomo();
  const [filters, setFilters] = useState<RestaurantFilters>(DEFAULT_FILTERS);
  const [sort, setSort] = useState<RestaurantSort>('recommended');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const cuisineParam = params.get('cuisine') as FoodCategoryName | null;
    const offersParam = params.get('offers') === '1';

    setFilters((prev) => ({
      ...prev,
      cuisine:
        cuisineParam && FOOD_CATEGORIES.some((c) => c.name === cuisineParam)
          ? cuisineParam
          : 'All',
      offersOnly: offersParam,
    }));
  }, [currentPath]);

  const results = useMemo(
    () => filterAndSortRestaurants(RESTAURANTS, filters, sort),
    [filters, sort]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display font-extrabold text-3xl text-stone-900">
            All Restaurants ({results.length})
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            Browse all {RESTAURANTS.length} local kitchens, filter by craving, and sort by delivery speed.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="sort-select" className="text-xs font-semibold text-stone-500">
            Sort by
          </label>
          <select
            id="sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value as RestaurantSort)}
            className="h-9 px-3 rounded-lg bg-white border border-stone-200 text-sm font-medium text-stone-800 focus:outline-none focus:border-[#15803D]"
          >
            <option value="recommended">Recommended (Popularity)</option>
            <option value="rating">Highest Rating</option>
            <option value="delivery_time">Fastest Delivery Time</option>
            <option value="price_low">Price: Low to High</option>
            <option value="price_high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl border border-stone-200/80 p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 mr-1">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filters:
          </span>

          <button
            type="button"
            onClick={() =>
              setFilters((f) => ({
                ...f,
                minRating: f.minRating === 4.5 ? null : 4.5,
              }))
            }
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              filters.minRating === 4.5
                ? 'bg-stone-900 text-white border-stone-900'
                : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
            }`}
          >
            Rating 4.5+
          </button>

          <button
            type="button"
            onClick={() =>
              setFilters((f) => ({
                ...f,
                maxDeliveryTime: f.maxDeliveryTime === 25 ? null : 25,
              }))
            }
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              filters.maxDeliveryTime === 25
                ? 'bg-stone-900 text-white border-stone-900'
                : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
            }`}
          >
            Under 25 mins
          </button>

          <button
            type="button"
            onClick={() =>
              setFilters((f) => ({ ...f, pureVegOnly: !f.pureVegOnly }))
            }
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              filters.pureVegOnly
                ? 'bg-emerald-700 text-white border-emerald-700'
                : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
            }`}
          >
            Pure Veg
          </button>

          <button
            type="button"
            onClick={() =>
              setFilters((f) => ({ ...f, offersOnly: !f.offersOnly }))
            }
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              filters.offersOnly
                ? 'bg-[#15803D] text-white border-[#15803D]'
                : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
            }`}
          >
            Offers Only
          </button>

          <select
            aria-label="Filter by price range"
            value={filters.priceBucket}
            onChange={(e) =>
              setFilters((f) => ({
                ...f,
                priceBucket: e.target.value as RestaurantFilters['priceBucket'],
              }))
            }
            className="h-8 px-2.5 rounded-lg bg-stone-50 border border-stone-200 text-xs font-semibold text-stone-700"
          >
            <option value="all">All Prices</option>
            <option value="budget">Budget (≤ ₹350 for two)</option>
            <option value="mid">Mid-Range (₹351 – ₹600)</option>
            <option value="premium">Premium (₹600+)</option>
          </select>

          <select
            aria-label="Filter by cuisine"
            value={filters.cuisine}
            onChange={(e) =>
              setFilters((f) => ({
                ...f,
                cuisine: e.target.value as FoodCategoryName | 'All',
              }))
            }
            className="h-8 px-2.5 rounded-lg bg-stone-50 border border-stone-200 text-xs font-semibold text-stone-700"
          >
            <option value="All">All Cuisines</option>
            {FOOD_CATEGORIES.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              setFilters(DEFAULT_FILTERS);
              setSort('recommended');
            }}
            className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-stone-500 hover:text-[#15803D] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Results Grid */}
      {results.length === 0 ? (
        <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center space-y-3">
          <h2 className="font-display font-bold text-xl text-stone-900">
            No restaurants match those filters
          </h2>
          <p className="text-sm text-stone-500">
            Try relaxing your rating or price filter to see more nearby kitchens.
          </p>
          <button
            type="button"
            onClick={() => setFilters(DEFAULT_FILTERS)}
            className="px-4 py-2 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((r) => (
            <RestaurantCard
              key={r.id}
              restaurant={r}
              onSelect={(id) => navigate(`/restaurant/${id}`)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
