import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Search, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useDopomomo } from '../context/DopomomoContext';
import { FOOD_CATEGORIES, RESTAURANTS } from '../shared/catalog';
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
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FFF6EE] via-[#FCFAF7] to-[#FFEFE4] border-b border-stone-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-xs sm:text-sm font-semibold text-[#C2410C] tracking-tight">
              An imaginary food delivery experience. No real orders or payments.
            </p>

            <div className="space-y-3">
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl xl:text-[56px] leading-[1.06] tracking-tight text-stone-900 text-balance">
                What are you craving today?
              </h1>
              <p className="text-base sm:text-lg text-stone-600 max-w-xl leading-relaxed">
                Your favorite food is just a few clicks away. What happens after that? Well...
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
                  className="w-full h-12 pl-10 pr-4 bg-white border border-stone-200 rounded-xl text-sm text-stone-900 placeholder:text-stone-400 shadow-sm focus:outline-none focus:border-[#FF4B1F]"
                />
              </div>
              <button
                type="submit"
                className="h-12 px-6 rounded-xl bg-[#FF4B1F] hover:bg-[#E63B11] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 shadow-sm transition-colors cursor-pointer"
              >
                <span>Explore Food</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 sm:gap-6 pt-1 text-xs sm:text-sm text-stone-600 tabular-nums">
              <span>25 Fictional Restaurants</span>
              <span className="hidden sm:inline" aria-hidden="true">·</span>
              <span>200+ Imaginary Dishes</span>
              <span className="hidden sm:inline" aria-hidden="true">·</span>
              <span>5,000 Free Credits</span>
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
                visualKey="photo_hero"
                alt="DOPOMOMO gourmet feast featuring wood-fired pizza, brioche cheeseburger, saffron biryani, and iced tea"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 text-white">
                <p className="font-display font-bold text-lg">
                  Order it. Pay for it. Dream about it.
                </p>
                <p className="text-xs text-stone-200 mt-0.5">
                  Use code <span className="font-mono font-bold text-amber-300">DOPOMO50</span> for 50% off fictional cravings.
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
              11 imaginary categories ready for zero-calorie browsing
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
                  visualKey={cat.visualKey}
                  alt={cat.name}
                  className="group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-3">
                <p className="font-display font-bold text-sm text-stone-900 group-hover:text-[#FF4B1F] transition-colors">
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
              Top Imaginary Kitchens Near You
            </h2>
            <p className="text-sm text-stone-500 mt-1">
              Curated fictional spots delivering peak anticipation
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/restaurants')}
            className="px-4 py-2 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-sm font-semibold text-stone-800 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <span>View all 25 restaurants</span>
            <ArrowRight className="w-4 h-4 text-[#FF4B1F]" />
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
                Simulated Offers & Promo Codes
              </h2>
              <p className="text-sm text-stone-300 mt-1">
                Save fictional DOPOMOMO Credits in your cart before our couriers vanish into another dimension.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/restaurants?offers=1')}
              className="px-4 py-2 rounded-lg bg-[#FF4B1F] hover:bg-[#E63B11] text-white text-sm font-semibold whitespace-nowrap cursor-pointer"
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
                  <p className="font-mono font-bold text-amber-300 text-sm">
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
                  className="text-left text-xs font-semibold text-[#FF8F1F] hover:text-amber-300 inline-flex items-center gap-1 cursor-pointer"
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
