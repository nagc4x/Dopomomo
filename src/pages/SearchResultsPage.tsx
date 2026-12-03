import React, { useEffect, useMemo, useState } from 'react';
import { Search, Trash2 } from 'lucide-react';
import { useDopomomo } from '../context/DopomomoContext';
import {
  TOTAL_DISH_COUNT,
  TOTAL_RESTAURANT_COUNT,
  searchCatalog,
} from '../shared/catalog';
import { FoodVisual, VegBadge } from '../components/FoodVisual';
import { RestaurantCard } from '../components/RestaurantCard';

export function SearchResultsPage() {
  const {
    currentPath,
    navigate,
    recentSearches,
    addRecentSearch,
    clearRecentSearches,
    setActiveFoodModal,
  } = useDopomomo();

  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'restaurants' | 'dishes'>('all');
  const [vegOnly, setVegOnly] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const q = new URLSearchParams(window.location.search).get('q') || '';
    setQuery(q);
  }, [currentPath]);

  const results = useMemo(() => {
    const raw = searchCatalog(query);
    return {
      restaurants: vegOnly
        ? raw.restaurants.filter((r) => r.isPureVeg)
        : raw.restaurants,
      dishes: vegOnly ? raw.dishes.filter((d) => d.item.isVeg) : raw.dishes,
      categories: raw.categories,
    };
  }, [query, vegOnly]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      addRecentSearch(query.trim());
    }
  };

  const hasAnyResults =
    results.restaurants.length > 0 || results.dishes.length > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="bg-white rounded-2xl border border-stone-200/80 p-5 space-y-4">
        <form onSubmit={handleSubmit} className="flex gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <label htmlFor="page-search-input" className="sr-only">
              Search DOPOMOMO
            </label>
            <input
              id="page-search-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search restaurants, dishes, cuisines..."
              className="w-full h-11 pl-10 pr-4 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#15803D]"
            />
          </div>
          <button
            type="submit"
            className="px-5 h-11 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold cursor-pointer"
          >
            Search
          </button>
        </form>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-lg">
            {(['all', 'restaurants', 'dishes'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md capitalize cursor-pointer ${
                  activeTab === tab
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setVegOnly((v) => !v)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              vegOnly
                ? 'bg-emerald-700 text-white border-emerald-700'
                : 'bg-white text-stone-700 border-stone-200'
            }`}
          >
            Veg Only
          </button>
        </div>

        {recentSearches.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs text-stone-400">Recent:</span>
            {recentSearches.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="px-2.5 py-1 rounded-md bg-stone-100 hover:bg-emerald-50 text-xs text-stone-700 cursor-pointer"
              >
                {term}
              </button>
            ))}
            <button
              type="button"
              onClick={clearRecentSearches}
              aria-label="Clear recent searches"
              className="text-xs text-stone-400 hover:text-red-600 inline-flex items-center gap-1 ml-1 cursor-pointer"
            >
              <Trash2 className="w-3 h-3" />
              <span>Clear</span>
            </button>
          </div>
        )}
      </div>

      {!query.trim() ? (
        <div className="bg-white rounded-2xl border border-stone-200/80 p-10 text-center space-y-3">
          <h2 className="font-display font-bold text-xl text-stone-900">
            What are you in the mood to eat?
          </h2>
          <p className="text-sm text-stone-500">
            Search across all {TOTAL_RESTAURANT_COUNT} restaurants and {TOTAL_DISH_COUNT} dishes above, or try one of these popular picks:
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {['Steamed Momos', 'Margherita', 'Biryani', 'Burger', 'Ramen', 'Dosa'].map(
              (term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="px-3.5 py-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-[#166534] text-xs font-semibold cursor-pointer"
                >
                  {term}
                </button>
              )
            )}
          </div>
        </div>
      ) : !hasAnyResults ? (
        <div className="bg-white rounded-2xl border border-stone-200/80 p-12 text-center space-y-3">
          <h2 className="font-display font-bold text-2xl text-stone-900">
            No dishes or kitchens found for &ldquo;{query}&rdquo;
          </h2>
          <p className="text-sm text-stone-500 max-w-md mx-auto">
            We couldn&apos;t find a match for that search. Try searching for Pizza, Burgers, Biryani, or Dosa.
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="px-4 py-2 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold cursor-pointer"
          >
            Clear Search
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {(activeTab === 'all' || activeTab === 'restaurants') &&
            results.restaurants.length > 0 && (
              <section className="space-y-4">
                <h2 className="font-display font-bold text-xl text-stone-900">
                  Matching Restaurants ({results.restaurants.length})
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {results.restaurants.map((r) => (
                    <RestaurantCard
                      key={r.id}
                      restaurant={r}
                      onSelect={(id) => navigate(`/restaurant/${id}`)}
                    />
                  ))}
                </div>
              </section>
            )}

          {(activeTab === 'all' || activeTab === 'dishes') &&
            results.dishes.length > 0 && (
              <section className="space-y-4">
                <h2 className="font-display font-bold text-xl text-stone-900">
                  Matching Dishes ({results.dishes.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {results.dishes.map(({ restaurant, item }) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-2xl border border-stone-200/80 p-4 flex gap-4 justify-between"
                    >
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center gap-2">
                          <VegBadge isVeg={item.isVeg} />
                          <span className="text-xs text-stone-500 truncate">
                            {restaurant.name}
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-base text-stone-900">
                          {item.name}
                        </h3>
                        <p className="text-xs text-stone-500 line-clamp-2">
                          {item.description}
                        </p>
                        <p className="text-sm font-mono tabular-nums font-bold text-stone-900 pt-1">
                          ₹{item.price}
                        </p>
                      </div>
                      <div className="w-28 shrink-0 flex flex-col items-center justify-between gap-2">
                        <div className="w-28 h-20 rounded-xl overflow-hidden bg-stone-100">
                          <FoodVisual imageUrl={item.imageUrl} alt={item.name} />
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveFoodModal({ restaurant, item })}
                          className="w-full h-8 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold cursor-pointer"
                        >
                          Customize &amp; Add
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
        </div>
      )}
    </div>
  );
}
