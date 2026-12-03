import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Search, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useDopomomo } from '../context/DopomomoContext';
import {
  FOOD_CATEGORIES,
  HERO_IMAGE_URL,
  RESTAURANTS,
  TOTAL_DISH_COUNT,
  TOTAL_RESTAURANT_COUNT,
} from '../shared/catalog';
import { AVAILABLE_COUPONS } from '../shared/pricing';
import { FoodVisual } from '../components/FoodVisual';
import { RestaurantCard } from '../components/RestaurantCard';

export function HomePage() {
  const { navigate, addRecentSearch } = useDopomomo();
  const [heroSearch, setHeroSearch] = useState('');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const featuredRestaurants = [...RESTAURANTS]
    .sort((a, b) => b.popularityScore - a.popularityScore)
    .slice(0, 9);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = heroSearch.trim();
    if (!q) {
      navigate('/restaurants');
      return;
    }
    addRecentSearch(q);
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  const scrollCategories = (dir: -1 | 1) => {
    const el = document.getElementById('category-scroll-track');
    if (el) {
      el.scrollBy({ left: dir * 320, behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-14 pb-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#ECFDF5] via-[#F8FAF8] to-[#E6F7EE] border-b border-stone-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-xs sm:text-sm font-semibold text-[#15803D] tracking-tight">
              Fresh from Bengaluru&apos;s favorite kitchens, delivered hot to your door.
            </p>

            <div className="space-y-3">
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl xl:text-[56px] leading-[1.06] tracking-tight text-stone-900 text-balance">
                What are you craving today?
              </h1>
              <p className="text-base sm:text-lg text-stone-600 max-w-xl leading-relaxed">
                Handpicked neighborhood restaurants, freshly prepared dishes, and lightning-fast doorstep delivery.
              </p>
            </div>

            <form
              onSubmit={handleHeroSearch}
              className="flex flex-col sm:flex-row gap-2.5 max-w-xl"
            >
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <label htmlFor="hero-search-input" className="sr-only">
                  Search restaurants and dishes
                </label>
                <input
                  id="hero-search-input"
                  type="text"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder="Search biryani, margherita, burger..."
                  className="w-full h-12 pl-10 pr-4 bg-white border border-stone-200 rounded-xl text-sm text-stone-900 placeholder:text-stone-400 shadow-sm focus:outline-none focus:border-[#15803D]"
                />
              </div>
              <button
                type="submit"
                className="h-12 px-6 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 shadow-sm transition-colors cursor-pointer"
              >
                <span>Explore Food</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 sm:gap-6 pt-1 text-xs sm:text-sm text-stone-600 tabular-nums">
              <span>{TOTAL_RESTAURANT_COUNT} Top Restaurants</span>
              <span className="hidden sm:inline" aria-hidden="true">·</span>
              <span>{TOTAL_DISH_COUNT} Fresh Dishes</span>
              <span className="hidden sm:inline" aria-hidden="true">·</span>
              <span>₹10,000 Wallet Balance</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="relative h-64 sm:h-80 lg:h-full min-h-[320px] rounded-2xl overflow-hidden shadow-lg border border-stone-200/80"
            >
              <FoodVisual
                imageUrl={HERO_IMAGE_URL}
                alt="DOPOMOMO curated dining table featuring wood-fired pizza, burger, saffron biryani, and dessert"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 text-white">
                <p className="font-display font-bold text-lg">
                  Hot, Fresh &amp; Delivered Fast.
                </p>
                <p className="text-xs text-stone-200 mt-0.5">
                  Use code <span className="font-mono font-bold text-emerald-300">DOPOMO50</span> for 50% off your order.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Food Categories Horizontal Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-2xl text-stone-900">
              Browse by Craving
            </h2>
            <p className="text-sm text-stone-500 mt-0.5">
              11 signature cuisines and comfort categories ready to order
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollCategories(-1)}
              aria-label="Scroll categories left"
              className="w-9 h-9 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 inline-flex items-center justify-center text-stone-700 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollCategories(1)}
              aria-label="Scroll categories right"
              className="w-9 h-9 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 inline-flex items-center justify-center text-stone-700 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          id="category-scroll-track"
          className="flex gap-4 overflow-x-auto no-scrollbar pb-2"
        >
          {FOOD_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() =>
                navigate(`/restaurants?cuisine=${encodeURIComponent(cat.name)}`)
              }
              className="group w-40 sm:w-44 shrink-0 bg-white rounded-2xl border border-stone-200/80 overflow-hidden text-left hover:-translate-y-0.5 hover:shadow-md transition-all cursor-pointer"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-stone-100">
                <FoodVisual
                  imageUrl={cat.imageUrl}
                  alt={cat.name}
                  className="group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-3">
                <p className="font-display font-bold text-sm text-stone-900 group-hover:text-[#15803D] transition-colors">
                  {cat.name}
                </p>
                <p className="text-xs text-stone-500 truncate mt-0.5">
                  {cat.tagline}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Restaurants Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-stone-900">
              Top Kitchens Near You
            </h2>
            <p className="text-sm text-stone-500 mt-1">
              Most-loved neighborhood spots delivering right now
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/restaurants')}
            className="px-4 py-2 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-sm font-semibold text-stone-800 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <span>View all {TOTAL_RESTAURANT_COUNT} restaurants</span>
            <ArrowRight className="w-4 h-4 text-[#15803D]" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredRestaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
              onSelect={(id) => navigate(`/restaurant/${id}`)}
            />
          ))}
        </div>
      </section>

      {/* Promo Coupons Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-stone-900 text-white rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display font-bold text-2xl">
                Featured Offers &amp; Promo Codes
              </h2>
              <p className="text-sm text-stone-300 mt-1">
                Apply exclusive promo codes at checkout to save instantly on your favorite meals.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/restaurants?offers=1')}
              className="px-4 py-2 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold whitespace-nowrap cursor-pointer"
            >
              Browse Offer Restaurants
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {AVAILABLE_COUPONS.slice(0, 4).map((coupon) => (
              <div
                key={coupon.code}
                className="bg-stone-800/90 border border-stone-700 rounded-xl p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <p className="font-mono font-bold text-emerald-300 text-sm">
                    {coupon.code}
                  </p>
                  <p className="font-semibold text-sm text-white mt-1">
                    {coupon.title}
                  </p>
                  <p className="text-xs text-stone-300 mt-1">
                    {coupon.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(coupon.code).catch(() => {});
                    setCopiedCode(coupon.code);
                    setTimeout(() => setCopiedCode(null), 2000);
                  }}
                  className="text-left text-xs font-semibold text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>
                    {copiedCode === coupon.code ? 'Copied code!' : 'Copy promo code'}
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
