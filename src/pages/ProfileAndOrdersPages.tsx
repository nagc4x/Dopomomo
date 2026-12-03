import React, { useEffect, useState } from 'react';
import {
  Award,
  BarChart3,
  Clock,
  LogOut,
  MapPin,
  Plus,
  Settings,
  Trash2,
  Wallet,
} from 'lucide-react';
import { useDopomomo } from '../context/DopomomoContext';
import { FOOD_CATEGORIES } from '../shared/catalog';
import { getPlayerLevel } from '../shared/gamification';
import { FoodCategoryName } from '../shared/types';

export function ProfilePage() {
  const {
    user,
    updateProfile,
    addAddress,
    deleteAddress,
    logout,
    navigate,
  } = useDopomomo();

  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [favoriteCuisine, setFavoriteCuisine] = useState<FoodCategoryName>(
    user.favoriteCuisine
  );
  const [savedBanner, setSavedBanner] = useState(false);

  useEffect(() => {
    setName(user.name);
    setPhone(user.phone);
    setFavoriteCuisine(user.favoriteCuisine);
  }, [user.id, user.name, user.phone, user.favoriteCuisine]);

  const [showAddrForm, setShowAddrForm] = useState(false);
  const [addrForm, setAddrForm] = useState({
    label: '',
    line1: '',
    landmark: '',
    city: 'Bengaluru',
  });

  const level = getPlayerLevel(user.stats.xp);
  const xpProgress = level.nextLevelXp
    ? Math.min(
        100,
        Math.round(
          ((user.stats.xp - level.minXp) / (level.nextLevelXp - level.minXp)) *
            100
        )
      )
    : 100;

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile({ name, phone, favoriteCuisine });
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2500);
  };

  const handleAddAddr = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!addrForm.label.trim() || !addrForm.line1.trim()) return;
    await addAddress(addrForm);
    setAddrForm({ label: '', line1: '', landmark: '', city: 'Bengaluru' });
    setShowAddrForm(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Top Member Card */}
      <div className="bg-white rounded-2xl border border-stone-200/80 p-6 flex flex-wrap items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="text-xs font-mono font-semibold text-[#15803D]">
            TIER {level.level} · {level.title.toUpperCase()}
          </p>
          <h1 className="font-display font-extrabold text-3xl text-stone-900">
            {user.name}
          </h1>
          <p className="text-sm text-stone-500">
            {user.isGuest ? 'Guest Profile (Saved Locally)' : user.email}
          </p>
          <div className="pt-2 w-64 max-w-full space-y-1">
            <div className="h-2 rounded-full bg-stone-100 overflow-hidden">
              <div
                className="h-full bg-[#15803D] rounded-full transition-all"
                style={{ width: `${xpProgress}%` }}
              />
            </div>
            <p className="text-xs font-mono tabular-nums text-stone-500">
              {user.stats.xp} XP
              {level.nextLevelXp ? ` / ${level.nextLevelXp} XP` : ' (MAX TIER)'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => navigate('/wallet')}
            className="px-4 py-2 rounded-xl bg-emerald-50 text-[#166534] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Wallet className="w-4 h-4" />
            <span>Wallet</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/achievements')}
            className="px-4 py-2 rounded-xl bg-stone-100 text-stone-800 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Award className="w-4 h-4 text-[#15803D]" />
            <span>Achievements</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/stats')}
            className="px-4 py-2 rounded-xl bg-stone-100 text-stone-800 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <BarChart3 className="w-4 h-4 text-[#15803D]" />
            <span>Insights</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/settings')}
            className="px-4 py-2 rounded-xl bg-stone-100 text-stone-800 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </button>
          {user.isGuest ? (
            <button
              type="button"
              onClick={() => navigate('/signup')}
              className="px-4 py-2 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold cursor-pointer"
            >
              Sign Up to Save
            </button>
          ) : (
            <button
              type="button"
              onClick={async () => {
                await logout();
                navigate('/');
              }}
              className="px-4 py-2 rounded-xl border border-stone-200 hover:bg-red-50 hover:text-red-700 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Edit Profile */}
        <form
          onSubmit={handleSaveProfile}
          className="bg-white rounded-2xl border border-stone-200/80 p-6 space-y-4"
        >
          <h2 className="font-display font-bold text-xl text-stone-900">
            Edit Profile
          </h2>
          <div>
            <label
              htmlFor="profile-name"
              className="block text-xs font-semibold text-stone-600 mb-1"
            >
              Display Name
            </label>
            <input
              id="profile-name"
              type="text"
              required
              minLength={2}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:border-[#15803D]"
            />
          </div>
          <div>
            <label
              htmlFor="profile-phone"
              className="block text-xs font-semibold text-stone-600 mb-1"
            >
              Phone Number
            </label>
            <input
              id="profile-phone"
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:border-[#15803D]"
            />
          </div>
          <div>
            <label
              htmlFor="profile-cuisine"
              className="block text-xs font-semibold text-stone-600 mb-1"
            >
              Favorite Cuisine
            </label>
            <select
              id="profile-cuisine"
              value={favoriteCuisine}
              onChange={(e) =>
                setFavoriteCuisine(e.target.value as FoodCategoryName)
              }
              className="w-full h-10 px-3 rounded-xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:border-[#15803D]"
            >
              {FOOD_CATEGORIES.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          {savedBanner && (
            <p className="text-xs font-semibold text-emerald-700">
              Profile changes saved!
            </p>
          )}
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold cursor-pointer"
          >
            Save Profile
          </button>
        </form>

        {/* Saved Addresses */}
        <div className="bg-white rounded-2xl border border-stone-200/80 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-xl text-stone-900">
              Saved Addresses
            </h2>
            <button
              type="button"
              onClick={() => setShowAddrForm((s) => !s)}
              className="text-xs font-semibold text-[#15803D] inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </div>

          {showAddrForm && (
            <form
              onSubmit={handleAddAddr}
              className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 space-y-2.5"
            >
              <input
                type="text"
                required
                placeholder="Label (e.g. Home, Office)"
                value={addrForm.label}
                onChange={(e) =>
                  setAddrForm((a) => ({ ...a, label: e.target.value }))
                }
                className="w-full h-9 px-3 rounded-lg bg-white border border-stone-200 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Street line"
                value={addrForm.line1}
                onChange={(e) =>
                  setAddrForm((a) => ({ ...a, line1: e.target.value }))
                }
                className="w-full h-9 px-3 rounded-lg bg-white border border-stone-200 text-sm"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Landmark"
                  value={addrForm.landmark}
                  onChange={(e) =>
                    setAddrForm((a) => ({ ...a, landmark: e.target.value }))
                  }
                  className="h-9 px-3 rounded-lg bg-white border border-stone-200 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="City"
                  value={addrForm.city}
                  onChange={(e) =>
                    setAddrForm((a) => ({ ...a, city: e.target.value }))
                  }
                  className="h-9 px-3 rounded-lg bg-white border border-stone-200 text-sm"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-stone-900 text-white text-xs font-semibold cursor-pointer"
              >
                Save Address
              </button>
            </form>
          )}

          <div className="space-y-3">
            {user.addresses.map((addr) => (
              <div
                key={addr.id}
                className="p-3.5 rounded-xl border border-stone-200/80 flex items-start justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-stone-900">
                    <MapPin className="w-4 h-4 text-[#15803D]" />
                    <span>{addr.label}</span>
                  </div>
                  <p className="text-xs text-stone-600 mt-0.5">{addr.line1}</p>
                  <p className="text-xs text-stone-400">
                    {addr.landmark ? `${addr.landmark}, ` : ''}
                    {addr.city}
                  </p>
                </div>
                {user.addresses.length > 1 && (
                  <button
                    type="button"
                    onClick={() => deleteAddress(addr.id)}
                    aria-label={`Delete ${addr.label}`}
                    className="text-stone-400 hover:text-red-600 p-1 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function OrderHistoryPage() {
  const { user, navigate } = useDopomomo();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-extrabold text-3xl text-stone-900">
            Order History
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            View past orders, receipts, and active deliveries.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/restaurants')}
          className="px-4 py-2 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold cursor-pointer"
        >
          Order Again
        </button>
      </div>

      {user.orders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-stone-200/80 p-12 text-center space-y-3">
          <Clock className="w-8 h-8 text-stone-400 mx-auto" />
          <h2 className="font-display font-bold text-xl text-stone-900">
            No orders yet
          </h2>
          <p className="text-sm text-stone-500">
            Place your first order to track live delivery, earn XP, and unlock rewards.
          </p>
          <button
            type="button"
            onClick={() => navigate('/restaurants')}
            className="px-5 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold cursor-pointer"
          >
            Browse Restaurants
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {user.orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl border border-stone-200/80 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono font-bold text-stone-900">
                    {order.id}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-stone-500">
                    {new Date(order.createdAt).toLocaleString()}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#15803D]">
                    {order.status === 'completed' ? 'Delivered' : 'In Transit'}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-stone-900">
                  {order.restaurantName}
                </h3>
                <p className="text-xs text-stone-600">
                  {order.items
                    .map((i) => `${i.quantity} × ${i.name}`)
                    .join(', ')}
                </p>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0">
                <span className="font-mono tabular-nums font-bold text-base text-stone-900">
                  ₹{order.totals.total}
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        order.status === 'completed'
                          ? `/delivered/${order.id}`
                          : `/track/${order.id}`
                      )
                    }
                    className="px-3.5 py-1.5 rounded-lg bg-stone-900 text-white text-xs font-semibold cursor-pointer"
                  >
                    {order.status === 'completed' ? 'View Receipt' : 'Track Live'}
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate(`/restaurant/${order.restaurantId}`)}
                    className="px-3.5 py-1.5 rounded-lg border border-stone-200 hover:bg-stone-50 text-xs font-semibold text-stone-800 cursor-pointer"
                  >
                    Visit Menu
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
