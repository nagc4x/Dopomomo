import React from 'react';
import { Award, CheckCircle2, Lock, RotateCcw, Volume2 } from 'lucide-react';
import { useDopomomo } from '../context/DopomomoContext';
import {
  ACHIEVEMENTS,
  PLAYER_LEVELS,
  getAchievementProgress,
  getPlayerLevel,
} from '../shared/gamification';
import { soundEngine } from '../utils/sound';

export function AchievementsPage() {
  const { user } = useDopomomo();
  const unlockedMap = new Map(
    user.unlockedAchievements.map((u) => [u.id, u.unlockedAt])
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display font-extrabold text-3xl text-stone-900">
            Achievements
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            Unlock badges by ordering fictional feasts, hunting coupons, and receiving nothing.
          </p>
        </div>
        <p className="font-mono tabular-nums text-sm font-bold text-[#FF4B1F]">
          {user.unlockedAchievements.length} / {ACHIEVEMENTS.length} Unlocked
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {ACHIEVEMENTS.map((ach) => {
          const unlockedAt = unlockedMap.get(ach.id);
          const isUnlocked = Boolean(unlockedAt);
          const progress = getAchievementProgress(
            ach.id,
            user.stats,
            user.unlockedAchievements.length
          );
          const pct = isUnlocked
            ? 100
            : Math.min(100, Math.round((progress / ach.target) * 100));

          return (
            <div
              key={ach.id}
              className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 ${
                isUnlocked
                  ? 'bg-white border-amber-300 shadow-sm'
                  : 'bg-stone-50/80 border-stone-200/80'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isUnlocked
                        ? 'bg-amber-100 text-amber-600'
                        : 'bg-stone-200 text-stone-500'
                    }`}
                  >
                    {isUnlocked ? (
                      <Award className="w-5 h-5" />
                    ) : (
                      <Lock className="w-4 h-4" />
                    )}
                  </span>
                  <span className="font-mono text-xs font-semibold text-stone-500">
                    +{ach.xpReward} XP · +₹{ach.creditReward} CR
                  </span>
                </div>
                <h2 className="font-display font-bold text-lg text-stone-900">
                  {ach.title}
                </h2>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {ach.description}
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="h-2 rounded-full bg-stone-200 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      isUnlocked ? 'bg-emerald-600' : 'bg-[#FF4B1F]'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-stone-500 font-mono tabular-nums">
                  <span>
                    {isUnlocked ? 'Completed' : `${Math.min(progress, ach.target)} / ${ach.target}`}
                  </span>
                  {isUnlocked && (
                    <span className="text-emerald-700 inline-flex items-center gap-1 font-sans font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Unlocked
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function StatisticsPage() {
  const { user } = useDopomomo();
  const { stats } = user;
  const level = getPlayerLevel(stats.xp);

  const favoriteRestaurant =
    Object.values(stats.restaurantCounts).sort((a, b) => b.count - a.count)[0]
      ?.name || 'None yet';

  const favoriteCuisine =
    Object.entries(stats.cuisineCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ||
    user.favoriteCuisine;

  const mostOrderedFood =
    Object.values(stats.itemCounts).sort((a, b) => b.count - a.count)[0]?.name ||
    'None yet';

  const statCards = [
    { label: 'Total Orders Placed', value: String(stats.totalOrdersPlaced) },
    {
      label: 'Total Fictional Credits Spent',
      value: `₹${stats.totalCreditsSpent.toLocaleString('en-IN')}`,
    },
    { label: 'Favorite Restaurant', value: favoriteRestaurant },
    { label: 'Favorite Cuisine', value: favoriteCuisine },
    { label: 'Most Ordered Food', value: mostOrderedFood },
    {
      label: 'Time Spent Waiting (Simulated)',
      value: `${stats.totalWaitSeconds} secs`,
    },
    {
      label: 'Orders That Delivered Nothing',
      value: String(stats.totalOrdersDeliveredNothing),
    },
    { label: 'Current Player Level', value: `Lv ${level.level} · ${level.title}` },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div>
        <h1 className="font-display font-extrabold text-3xl text-stone-900">
          Player Statistics
        </h1>
        <p className="text-sm text-stone-500 mt-1">
          Quantifying your imaginary culinary career.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-2xl border border-stone-200/80 p-5 space-y-1.5"
          >
            <p className="text-xs font-medium text-stone-500">{card.label}</p>
            <p className="font-display font-bold text-xl text-stone-900 tabular-nums">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      {/* Level Progression Roadmap */}
      <div className="bg-white rounded-2xl border border-stone-200/80 p-6 space-y-4">
        <h2 className="font-display font-bold text-xl text-stone-900">
          DOPOMOMO Level Progression ({stats.xp} XP)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {PLAYER_LEVELS.map((lvl) => {
            const reached = stats.xp >= lvl.minXp;
            return (
              <div
                key={lvl.level}
                className={`p-4 rounded-xl border ${
                  reached
                    ? 'border-[#FF4B1F] bg-orange-50/40'
                    : 'border-stone-200 bg-stone-50'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-[#FF4B1F]">
                    LEVEL {lvl.level}
                  </span>
                  <span className="text-stone-500">{lvl.minXp} XP</span>
                </div>
                <p className="font-display font-bold text-base text-stone-900 mt-1">
                  {lvl.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function SettingsPage() {
  const {
    soundSettings,
    updateSoundSettings,
    resetGuestData,
    user,
  } = useDopomomo();

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <h1 className="font-display font-extrabold text-3xl text-stone-900">
          Simulation Settings
        </h1>
        <p className="text-sm text-stone-500 mt-1">
          Tune sound effects, cheerful background music, and delivery tracking speed.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-stone-200/80 p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-sm text-stone-900">
              Sound Effects
            </p>
            <p className="text-xs text-stone-500">
              Clicks, cart chimes, coupon sparkles, and empty-box reveals
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              updateSoundSettings({ soundEnabled: !soundSettings.soundEnabled })
            }
            aria-pressed={soundSettings.soundEnabled}
            className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              soundSettings.soundEnabled
                ? 'bg-[#FF4B1F] text-white'
                : 'bg-stone-100 text-stone-600'
            }`}
          >
            {soundSettings.soundEnabled ? 'Sound ON' : 'Sound OFF'}
          </button>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-stone-100">
          <div>
            <p className="font-semibold text-sm text-stone-900">
              Background Music
            </p>
            <p className="text-xs text-stone-500">
              Gentle cheerful marimba loop while browsing menus
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              updateSoundSettings({ musicEnabled: !soundSettings.musicEnabled })
            }
            aria-pressed={soundSettings.musicEnabled}
            className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              soundSettings.musicEnabled
                ? 'bg-[#FF4B1F] text-white'
                : 'bg-stone-100 text-stone-600'
            }`}
          >
            {soundSettings.musicEnabled ? 'Music ON' : 'Music OFF'}
          </button>
        </div>

        <div className="pt-4 border-t border-stone-100 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <label htmlFor="volume-slider" className="font-semibold text-stone-900">
              Master Volume
            </label>
            <span className="font-mono tabular-nums text-xs text-stone-600">
              {Math.round(soundSettings.volume * 100)}%
            </span>
          </div>
          <input
            id="volume-slider"
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={soundSettings.volume}
            onChange={(e) =>
              updateSoundSettings({ volume: Number(e.target.value) })
            }
            className="w-full accent-[#FF4B1F]"
          />
          <button
            type="button"
            onClick={() => soundEngine.play('coupon')}
            className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-stone-200 hover:bg-stone-50 text-xs font-semibold text-stone-800 cursor-pointer"
          >
            <Volume2 className="w-4 h-4 text-[#FF4B1F]" />
            <span>Test Sound Effect</span>
          </button>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-stone-100">
          <div>
            <p className="font-semibold text-sm text-stone-900">
              Default Delivery Tracking Speed
            </p>
            <p className="text-xs text-stone-500">
              Choose 1x for full suspense or 2x for brisk detours
            </p>
          </div>
          <div className="flex gap-1 bg-stone-100 p-1 rounded-xl">
            {([1, 2] as const).map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => updateSoundSettings({ trackingSpeed: spd })}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold cursor-pointer ${
                  soundSettings.trackingSpeed === spd
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
        </div>

        {user.isGuest && (
          <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
            <div>
              <p className="font-semibold text-sm text-stone-900">
                Reset Guest Game Session
              </p>
              <p className="text-xs text-stone-500">
                Clears guest cart, orders, stats, and resets credits to 5,000
              </p>
            </div>
            <button
              type="button"
              onClick={resetGuestData}
              className="px-4 py-2 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Guest Data</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
