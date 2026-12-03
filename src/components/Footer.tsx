import React from 'react';
import { useDopomomo } from '../context/DopomomoContext';
import { TOTAL_DISH_COUNT, TOTAL_RESTAURANT_COUNT } from '../shared/catalog';
import { DopomomoLogo } from './FoodVisual';

export function Footer() {
  const { navigate } = useDopomomo();

  return (
    <footer className="mt-16 border-t border-stone-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <DopomomoLogo size={32} />
            <span className="font-display font-extrabold text-lg text-stone-900">
              DOPO<span className="text-[#15803D]">MOMO</span>
            </span>
          </div>
          <p className="text-sm font-medium text-stone-700">
            Order it. Pay for it. Savor every bite.
          </p>
          <p className="text-xs text-stone-500 leading-relaxed">
            Discover {TOTAL_RESTAURANT_COUNT} handpicked kitchens, {TOTAL_DISH_COUNT} fresh dishes, instant wallet rewards, and live doorstep tracking across the city.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-3">
            Explore
          </h4>
          <ul className="space-y-2 text-sm text-stone-600">
            <li>
              <button type="button" onClick={() => navigate('/')} className="hover:text-[#15803D] cursor-pointer">
                Homepage
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('/restaurants')} className="hover:text-[#15803D] cursor-pointer">
                All {TOTAL_RESTAURANT_COUNT} Restaurants
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('/search')} className="hover:text-[#15803D] cursor-pointer">
                Search Menus
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('/cart')} className="hover:text-[#15803D] cursor-pointer">
                Your Cart
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-3">
            Rewards & Orders
          </h4>
          <ul className="space-y-2 text-sm text-stone-600">
            <li>
              <button type="button" onClick={() => navigate('/wallet')} className="hover:text-[#15803D] cursor-pointer">
                DOPOMOMO Wallet
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('/achievements')} className="hover:text-[#15803D] cursor-pointer">
                Achievements
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('/stats')} className="hover:text-[#15803D] cursor-pointer">
                Order Insights
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('/orders')} className="hover:text-[#15803D] cursor-pointer">
                Order History
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-3">
            Account
          </h4>
          <ul className="space-y-2 text-sm text-stone-600">
            <li>
              <button type="button" onClick={() => navigate('/profile')} className="hover:text-[#15803D] cursor-pointer">
                User Profile
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('/settings')} className="hover:text-[#15803D] cursor-pointer">
                Audio & Preferences
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('/login')} className="hover:text-[#15803D] cursor-pointer">
                Sign In / Switch Account
              </button>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-stone-100 py-4 px-4 sm:px-6 text-center text-xs text-stone-400">
        DOPOMOMO Food Delivery · Fresh Kitchens & Fast Doorstep Delivery
      </div>
    </footer>
  );
}
