import React, { useMemo, useState } from 'react';
import { ArrowLeft, Clock, Search, ShoppingBag, Star } from 'lucide-react';
import { useDopomomo } from '../context/DopomomoContext';
import { getRestaurantById } from '../shared/catalog';
import { FoodVisual, VegBadge } from '../components/FoodVisual';

export function RestaurantDetailPage({ restaurantId }: { restaurantId: string }) {
  const {
    navigate,
    cart,
    cartTotals,
    addToCart,
    setActiveFoodModal,
    setCartDrawerOpen,
  } = useDopomomo();

  const restaurant = getRestaurantById(restaurantId);
  const [menuSearch, setMenuSearch] = useState('');
  const [vegOnly, setVegOnly] = useState(false);

  const filteredMenu = useMemo(() => {
    if (!restaurant) return [];
    const q = menuSearch.trim().toLowerCase();
    return restaurant.menu.filter((item) => {
      if (vegOnly && !item.isVeg) return false;
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [restaurant, menuSearch, vegOnly]);

  if (!restaurant) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display font-bold text-2xl">Restaurant not found</h1>
        <button
          type="button"
          onClick={() => navigate('/restaurants')}
          className="px-4 py-2 rounded-lg bg-[#FF4B1F] text-white text-sm font-semibold cursor-pointer"
        >
          Back to Restaurants
        </button>
      </div>
    );
  }

  const getCartQuantityForItem = (itemId: string) =>
    cart
      .filter((c) => c.restaurantId === restaurant.id && c.itemId === itemId)
      .reduce((sum, c) => sum + c.quantity, 0);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <button
        type="button"
        onClick={() => navigate('/restaurants')}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-600 hover:text-stone-900 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>All Restaurants</span>
      </button>

      {/* Restaurant Hero Card */}
      <div className="bg-white rounded-2xl border border-stone-200/80 overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch shadow-sm">
        <div className="md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[240px] bg-stone-100">
          <FoodVisual visualKey={restaurant.visualKey} alt={restaurant.name} />
        </div>
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
              <span>{restaurant.neighborhood}</span>
              <span aria-hidden="true">·</span>
              <span>{restaurant.cuisineLabel}</span>
              {restaurant.isPureVeg && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-emerald-700">Pure Veg</span>
                </>
              )}
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-stone-900">
              {restaurant.name}
            </h1>
            <p className="text-sm text-stone-600">{restaurant.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-3 border-t border-stone-100 text-sm">
            <span className="inline-flex items-center gap-1.5 font-bold text-stone-900 font-mono tabular-nums">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              {restaurant.rating.toFixed(1)} ({restaurant.ratingCount.toLocaleString('en-IN')}+)
            </span>
            <span className="inline-flex items-center gap-1.5 text-stone-700 tabular-nums">
              <Clock className="w-4 h-4 text-[#FF4B1F]" />
              {restaurant.deliveryTimeMinutes} mins
            </span>
            <span className="text-stone-700 tabular-nums">
              ₹{restaurant.priceForTwo} for two
            </span>
            <span className="text-stone-700 tabular-nums">
              {restaurant.deliveryFee === 0
                ? 'Free delivery'
                : `₹${restaurant.deliveryFee} delivery fee`}
            </span>
          </div>

          {restaurant.discountBadge && (
            <div className="bg-orange-50 border border-orange-200/70 rounded-xl px-4 py-2.5 text-xs font-semibold text-[#C2410C]">
              Featured Offer: {restaurant.discountBadge} · Stackable with DOPOMO50 in Cart
            </div>
          )}
        </div>
      </div>

      {/* Menu Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-display font-bold text-2xl text-stone-900">
          Menu ({filteredMenu.length} dishes)
        </h2>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={menuSearch}
              onChange={(e) => setMenuSearch(e.target.value)}
              placeholder="Search in menu..."
              className="h-9 pl-9 pr-3 text-sm bg-white border border-stone-200 rounded-lg focus:outline-none focus:border-[#FF4B1F]"
            />
          </div>
          {!restaurant.isPureVeg && (
            <button
              type="button"
              onClick={() => setVegOnly((v) => !v)}
              className={`px-3 h-9 rounded-lg text-xs font-semibold border cursor-pointer ${
                vegOnly
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : 'bg-white text-stone-700 border-stone-200'
              }`}
            >
              Veg Only
            </button>
          )}
        </div>
      </div>

      {/* Menu Items List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredMenu.map((item) => {
          const qtyInCart = getCartQuantityForItem(item.id);
          return (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-stone-200/80 p-4 flex gap-4 justify-between hover:shadow-sm transition-shadow"
            >
              <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <VegBadge isVeg={item.isVeg} />
                    {item.isBestseller && (
                      <span className="text-xs font-semibold text-[#FF4B1F]">
                        Bestseller
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveFoodModal({ restaurant, item })}
                    className="text-left mt-1 font-display font-bold text-base text-stone-900 hover:text-[#FF4B1F] transition-colors cursor-pointer"
                  >
                    {item.name}
                  </button>
                  <p className="text-sm font-mono tabular-nums font-bold text-stone-900 mt-1">
                    ₹{item.price}
                  </p>
                  <p className="text-xs text-stone-500 mt-1.5 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveFoodModal({ restaurant, item })}
                    className="text-xs font-medium text-stone-500 hover:text-stone-900 underline cursor-pointer"
                  >
                    Customize
                  </button>
                </div>
              </div>

              <div className="w-32 shrink-0 flex flex-col items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setActiveFoodModal({ restaurant, item })}
                  className="w-32 h-24 rounded-xl overflow-hidden bg-stone-100 cursor-pointer"
                >
                  <FoodVisual visualKey={item.visualKey} alt={item.name} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const res = addToCart(restaurant, item, [], 1, false);
                    if (res.status === 'conflict') {
                      setActiveFoodModal({ restaurant, item });
                    }
                  }}
                  aria-label={`Add ${item.name} to cart`}
                  className="w-full h-9 rounded-lg border border-[#FF4B1F] bg-orange-50 hover:bg-[#FF4B1F] hover:text-white text-[#FF4B1F] text-xs font-bold transition-colors cursor-pointer"
                >
                  {qtyInCart > 0 ? `ADD (${qtyInCart})` : 'ADD +'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Floating Cart Summary Bar */}
      {cart.length > 0 && (
        <div className="sticky bottom-4 z-30">
          <div className="bg-stone-900 text-white rounded-2xl px-5 py-3.5 shadow-xl flex items-center justify-between gap-4">
            <div className="text-sm">
              <span className="font-bold tabular-nums">
                {cart.reduce((s, c) => s + c.quantity, 0)} items
              </span>
              <span className="mx-2 text-stone-400">·</span>
              <span className="font-mono tabular-nums font-bold text-amber-300">
                ₹{cartTotals.total}
              </span>
              <span className="hidden sm:inline text-stone-300 ml-2 text-xs">
                (incl. taxes & fees)
              </span>
            </div>
            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              className="px-4 py-2 rounded-lg bg-[#FF4B1F] hover:bg-[#E63B11] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>View Cart</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
