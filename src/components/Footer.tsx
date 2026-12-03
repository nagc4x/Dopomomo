import React from 'react';
import { useDopomomo } from '../context/DopomomoContext';
import { DopomomoLogo } from './FoodVisual';

export function Footer() {
  const { navigate } = useDopomomo();

  return (
    <footer className="mt-16 border-t border-stone-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <DopomomoLogo size={28} />
            <span className="font-display font-extrabold text-lg text-stone-900">
              DOPOMOMO
            </span>
          </div>
          <p className="text-sm font-medium text-stone-700">
            Order it. Pay for it. Dream about it.
          </p>
          <p className="text-xs text-stone-500 leading-relaxed">
            An imaginary food delivery simulation game. No actual food orders are placed, no real money is charged, and zero calories are consumed.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-3">
            Explore
          </h4>
          <ul className="space-y-2 text-sm text-stone-600">
            <li>
              <button type="button" onClick={() => navigate('/')} className="hover:text-[#FF4B1F] cursor-pointer">
                Homepage
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('/restaurants')} className="hover:text-[#FF4B1F] cursor-pointer">
                All 25 Restaurants
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('/search')} className="hover:text-[#FF4B1F] cursor-pointer">
                Search Menus
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('/cart')} className="hover:text-[#FF4B1F] cursor-pointer">
                Your Cart
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-3">
            Game Hub
          </h4>
          <ul className="space-y-2 text-sm text-stone-600">
            <li>
              <button type="button" onClick={() => navigate('/wallet')} className="hover:text-[#FF4B1F] cursor-pointer">
                DOPOMOMO Wallet
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('/achievements')} className="hover:text-[#FF4B1F] cursor-pointer">
                Achievements
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('/stats')} className="hover:text-[#FF4B1F] cursor-pointer">
                Player Statistics
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('/orders')} className="hover:text-[#FF4B1F] cursor-pointer">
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
              <button type="button" onClick={() => navigate('/profile')} className="hover:text-[#FF4B1F] cursor-pointer">
                User Profile
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('/settings')} className="hover:text-[#FF4B1F] cursor-pointer">
                Audio & Settings
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('/login')} className="hover:text-[#FF4B1F] cursor-pointer">
                Sign In / Switch Account
              </button>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-stone-100 py-4 px-4 sm:px-6 text-center text-xs text-stone-400">
        DOPOMOMO Fictional Delivery Simulation · 100% Imaginary Cuisine & Credits
      </div>
    </footer>
  );
}
