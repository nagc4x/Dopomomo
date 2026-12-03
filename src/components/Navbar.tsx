import React, { useEffect, useRef, useState } from 'react';
import {
  Bell,
  ChevronDown,
  MapPin,
  Menu,
  Search,
  ShoppingBag,
  User,
  Wallet,
  X,
} from 'lucide-react';
import { useDopomomo } from '../context/DopomomoContext';
import {
  DELIVERY_LOCATIONS,
  searchCatalog,
} from '../shared/catalog';
import { DopomomoLogo } from './FoodVisual';

export function Navbar() {
  const {
    currentPath,
    navigate,
    user,
    cart,
    setCartDrawerOpen,
    selectedLocation,
    setSelectedLocation,
    recentSearches,
    addRecentSearch,
    notifications,
    unreadNotificationsCount,
    markAllNotificationsRead,
  } = useDopomomo();

  const [locationOpen, setLocationOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const locRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (searchRef.current && !searchRef.current.contains(target)) {
        setSearchFocused(false);
      }
      if (locRef.current && !locRef.current.contains(target)) {
        setLocationOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const suggestions = searchQuery.trim()
    ? searchCatalog(searchQuery)
    : null;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) {
      navigate('/search');
      setSearchFocused(false);
      return;
    }
    addRecentSearch(q);
    setSearchFocused(false);
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8FAF8]/95 backdrop-blur-md border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Brand + Location */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-[#15803D] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="DOPOMOMO Home"
          >
            <DopomomoLogo size={36} />
            <span className="font-display font-extrabold text-xl tracking-tight text-stone-900">
              DOPO<span className="text-[#15803D]">MOMO</span>
            </span>
          </button>

          <div className="relative hidden lg:block" ref={locRef}>
            <button
              type="button"
              onClick={() => setLocationOpen((prev) => !prev)}
              aria-expanded={locationOpen}
              className="flex items-center gap-1.5 text-sm text-stone-600 hover:text-stone-900 py-1.5 px-2.5 rounded-lg hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-[#15803D] shrink-0" />
              <span className="max-w-[165px] truncate font-medium">
                {selectedLocation.label}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-stone-400 shrink-0" />
            </button>

            {locationOpen && (
              <div className="absolute left-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-stone-200 py-2 z-50">
                <p className="px-3 py-1 text-xs font-medium text-stone-400">
                  Delivery Areas
                </p>
                {DELIVERY_LOCATIONS.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => {
                      setSelectedLocation(loc.id);
                      setLocationOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-sm flex items-center justify-between hover:bg-emerald-50 transition-colors cursor-pointer ${
                      loc.id === selectedLocation.id
                        ? 'text-[#15803D] font-semibold'
                        : 'text-stone-700'
                    }`}
                  >
                    <span>{loc.label}</span>
                    {loc.id === selectedLocation.id && (
                      <span className="text-xs">Selected</span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Zone 2: Search + Nav Links */}
        <div className="hidden md:flex items-center gap-6 flex-1 max-w-2xl">
          <div className="relative flex-1" ref={searchRef}>
            <form onSubmit={handleSearchSubmit}>
              <label htmlFor="global-search-input" className="sr-only">
                Search restaurants, dishes, or cuisines
              </label>
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-stone-400 absolute left-3 pointer-events-none" />
                <input
                  id="global-search-input"
                  type="text"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder="Search restaurants, biryani, pizza..."
                  className="w-full h-9 pl-9 pr-3 text-sm bg-white border border-stone-200 rounded-lg text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#15803D]"
                />
              </div>
            </form>

            {searchFocused && (
              <div className="absolute left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-stone-200 p-3 z-50 max-h-80 overflow-y-auto">
                {!searchQuery.trim() ? (
                  <div>
                    {recentSearches.length > 0 && (
                      <div className="mb-3">
                        <p className="text-xs font-medium text-stone-400 mb-1.5 px-1">
                          Recent Searches
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {recentSearches.map((term) => (
                            <button
                              key={term}
                              type="button"
                              onClick={() => {
                                setSearchQuery(term);
                                setSearchFocused(false);
                                navigate(`/search?q=${encodeURIComponent(term)}`);
                              }}
                              className="px-2.5 py-1 text-xs bg-stone-100 hover:bg-emerald-50 hover:text-[#15803D] rounded-md text-stone-700 cursor-pointer"
                            >
                              {term}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    <p className="text-xs font-medium text-stone-400 mb-1.5 px-1">
                      Popular Searches
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {['Steamed Momos', 'Margherita Pizza', 'Chicken Dum Biryani', 'Double Cheese Burger', 'Dosa'].map(
                        (pop) => (
                          <button
                            key={pop}
                            type="button"
                            onClick={() => {
                              addRecentSearch(pop);
                              setSearchQuery(pop);
                              setSearchFocused(false);
                              navigate(`/search?q=${encodeURIComponent(pop)}`);
                            }}
                            className="px-2.5 py-1 text-xs bg-emerald-50/80 hover:bg-emerald-100 rounded-md text-[#166534] font-medium cursor-pointer"
                          >
                            {pop}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                ) : suggestions &&
                  (suggestions.restaurants.length > 0 ||
                    suggestions.dishes.length > 0) ? (
                  <div className="space-y-2">
                    {suggestions.restaurants.slice(0, 3).map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => {
                          addRecentSearch(r.name);
                          setSearchFocused(false);
                          navigate(`/restaurant/${r.id}`);
                        }}
                        className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-stone-50 flex items-center justify-between cursor-pointer"
                      >
                        <div>
                          <p className="text-sm font-semibold text-stone-900">
                            {r.name}
                          </p>
                          <p className="text-xs text-stone-500">
                            {r.cuisineLabel}
                          </p>
                        </div>
                        <span className="text-xs font-medium text-[#15803D]">
                          Restaurant
                        </span>
                      </button>
                    ))}
                    {suggestions.dishes.slice(0, 4).map(({ restaurant, item }) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          addRecentSearch(item.name);
                          setSearchFocused(false);
                          navigate(`/restaurant/${restaurant.id}`);
                        }}
                        className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-stone-50 flex items-center justify-between cursor-pointer"
                      >
                        <div>
                          <p className="text-sm font-medium text-stone-900">
                            {item.name}
                          </p>
                          <p className="text-xs text-stone-500">
                            {restaurant.name}
                          </p>
                        </div>
                        <span className="text-xs font-mono tabular-nums font-semibold text-stone-700">
                          ₹{item.price}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-stone-500 py-2 px-1">
                    No dishes or kitchens found for "{searchQuery}". Try "Pizza" or "Biryani".
                  </p>
                )}
              </div>
            )}
          </div>

          <nav className="flex items-center gap-5 text-sm font-medium text-stone-600 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/restaurants')}
              className={`hover:text-stone-900 whitespace-nowrap shrink-0 cursor-pointer ${
                currentPath.startsWith('/restaurants')
                  ? 'text-[#15803D] font-semibold'
                  : ''
              }`}
            >
              Restaurants
            </button>
            <button
              type="button"
              onClick={() => navigate('/restaurants?offers=1')}
              className="hover:text-stone-900 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Offers
            </button>
            <button
              type="button"
              onClick={() => navigate('/orders')}
              className={`hover:text-stone-900 whitespace-nowrap shrink-0 cursor-pointer ${
                currentPath === '/orders' ? 'text-[#15803D] font-semibold' : ''
              }`}
            >
              Orders
            </button>
          </nav>
        </div>

        {/* Zone 3: Wallet, Notifications, Cart, Account */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => navigate('/wallet')}
            aria-label={`Wallet balance ₹${user.walletBalance.toLocaleString('en-IN')}`}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-[#166534] text-xs font-semibold font-mono tabular-nums whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <Wallet className="w-3.5 h-3.5 text-[#15803D]" />
            <span>₹{user.walletBalance.toLocaleString('en-IN')}</span>
          </button>

          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              aria-label={`Notifications (${unreadNotificationsCount} unread)`}
              aria-expanded={notifOpen}
              className="relative w-10 h-10 inline-flex items-center justify-center rounded-lg hover:bg-stone-100 text-stone-700 transition-colors cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#15803D] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {unreadNotificationsCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-stone-200 p-3 z-50">
                <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                  <span className="text-sm font-semibold text-stone-900">
                    Order Updates
                  </span>
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="text-xs font-medium text-[#15803D] hover:underline cursor-pointer"
                  >
                    Mark all read
                  </button>
                </div>
                <div className="max-h-72 overflow-y-auto divide-y divide-stone-100 mt-1">
                  {notifications.length === 0 ? (
                    <p className="text-xs text-stone-500 py-4 text-center">
                      No notifications yet.
                    </p>
                  ) : (
                    notifications.slice(0, 8).map((n) => (
                      <div
                        key={n.id}
                        className={`py-2.5 text-left ${
                          n.read ? 'opacity-70' : ''
                        }`}
                      >
                        <p className="text-xs font-semibold text-stone-900">
                          {n.title}
                        </p>
                        <p className="text-xs text-stone-600 mt-0.5">
                          {n.message}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setCartDrawerOpen(true)}
            aria-label={`Open cart (${totalItems} items)`}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="tabular-nums">Cart ({totalItems})</span>
          </button>

          {user.isGuest ? (
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-stone-800 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <User className="w-3.5 h-3.5" />
              <span>Sign In</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate('/profile')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-stone-800 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <User className="w-3.5 h-3.5 text-[#15803D]" />
              <span className="max-w-[90px] truncate">{user.name}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-lg hover:bg-stone-100 text-stone-700 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-stone-200 bg-white px-4 py-4 space-y-3">
          <form
            onSubmit={(e) => {
              handleSearchSubmit(e);
              setMobileMenuOpen(false);
            }}
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search restaurants or food..."
              className="w-full h-10 px-3 text-sm bg-stone-50 border border-stone-200 rounded-lg"
            />
          </form>
          <div className="grid grid-cols-2 gap-2 text-sm font-medium">
            <button
              type="button"
              onClick={() => {
                navigate('/restaurants');
                setMobileMenuOpen(false);
              }}
              className="text-left px-3 py-2 rounded-lg bg-stone-50 hover:bg-emerald-50"
            >
              Restaurants
            </button>
            <button
              type="button"
              onClick={() => {
                navigate('/wallet');
                setMobileMenuOpen(false);
              }}
              className="text-left px-3 py-2 rounded-lg bg-stone-50 hover:bg-emerald-50 font-mono tabular-nums"
            >
              Wallet (₹{user.walletBalance.toLocaleString('en-IN')})
            </button>
            <button
              type="button"
              onClick={() => {
                navigate('/orders');
                setMobileMenuOpen(false);
              }}
              className="text-left px-3 py-2 rounded-lg bg-stone-50 hover:bg-emerald-50"
            >
              Order History
            </button>
            <button
              type="button"
              onClick={() => {
                navigate('/achievements');
                setMobileMenuOpen(false);
              }}
              className="text-left px-3 py-2 rounded-lg bg-stone-50 hover:bg-emerald-50"
            >
              Achievements
            </button>
            <button
              type="button"
              onClick={() => {
                navigate('/stats');
                setMobileMenuOpen(false);
              }}
              className="text-left px-3 py-2 rounded-lg bg-stone-50 hover:bg-emerald-50"
            >
              Insights
            </button>
            <button
              type="button"
              onClick={() => {
                navigate('/settings');
                setMobileMenuOpen(false);
              }}
              className="text-left px-3 py-2 rounded-lg bg-stone-50 hover:bg-emerald-50"
            >
              Settings
            </button>
            <button
              type="button"
              onClick={() => {
                navigate(user.isGuest ? '/login' : '/profile');
                setMobileMenuOpen(false);
              }}
              className="text-left px-3 py-2 rounded-lg bg-emerald-50 text-[#15803D] font-semibold col-span-2"
            >
              {user.isGuest ? 'Sign In / Create Account' : `Profile (${user.name})`}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
