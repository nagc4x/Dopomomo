import React, { useState } from 'react';
import { Gift, RefreshCw, TrendingDown, TrendingUp, Wallet } from 'lucide-react';
import { useDopomomo } from '../context/DopomomoContext';

export function WalletPage() {
  const { user, claimDailyBonus, resetWallet } = useDopomomo();
  const [bonusMessage, setBonusMessage] = useState<string | null>(null);

  const handleDailyBonus = async () => {
    const res = await claimDailyBonus();
    setBonusMessage(res.message);
    setTimeout(() => setBonusMessage(null), 3500);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div>
        <h1 className="font-display font-extrabold text-3xl text-stone-900">
          DOPOMOMO Wallet
        </h1>
        <p className="text-sm text-stone-500 mt-1">
          100% fictional game credits. Never sold for real money, endlessly replenishable.
        </p>
      </div>

      {/* Balance Hero Card */}
      <div className="bg-stone-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-300">
            <Wallet className="w-4 h-4" />
            <span>DOPOMOMO CREDITS BALANCE</span>
          </div>
          <p className="font-mono tabular-nums font-extrabold text-4xl sm:text-5xl">
            ₹{user.walletBalance.toLocaleString('en-IN')}
          </p>
          <p className="text-xs text-stone-400">
            Fictional credits spent to date: ₹
            {user.stats.totalCreditsSpent.toLocaleString('en-IN')} · Simulated orders:{' '}
            {user.stats.totalOrdersPlaced}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleDailyBonus}
            className="px-5 py-3 rounded-xl bg-[#FF4B1F] hover:bg-[#E63B11] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
          >
            <Gift className="w-4 h-4" />
            <span>Claim Daily Bonus (+500 CR)</span>
          </button>
          <button
            type="button"
            onClick={resetWallet}
            className="px-5 py-3 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-700 text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Reset to 5,000 CR</span>
          </button>
        </div>
      </div>

      {bonusMessage && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold">
          {bonusMessage}
        </div>
      )}

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-stone-200/80 p-5">
          <p className="text-xs text-stone-500">Total Credits Spent</p>
          <p className="font-mono tabular-nums font-bold text-2xl text-stone-900 mt-1">
            ₹{user.stats.totalCreditsSpent.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-stone-200/80 p-5">
          <p className="text-xs text-stone-500">Total Simulated Orders</p>
          <p className="font-mono tabular-nums font-bold text-2xl text-stone-900 mt-1">
            {user.stats.totalOrdersPlaced}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-stone-200/80 p-5">
          <p className="text-xs text-stone-500">Achievements Unlocked</p>
          <p className="font-mono tabular-nums font-bold text-2xl text-stone-900 mt-1">
            {user.unlockedAchievements.length} / 9
          </p>
        </div>
      </div>

      {/* Transaction Ledger */}
      <div className="bg-white rounded-2xl border border-stone-200/80 p-6 space-y-4">
        <h2 className="font-display font-bold text-xl text-stone-900">
          Transaction History
        </h2>
        {user.transactions.length === 0 ? (
          <p className="text-sm text-stone-500">No wallet transactions yet.</p>
        ) : (
          <div className="divide-y divide-stone-100">
            {user.transactions.map((tx) => (
              <div
                key={tx.id}
                className="py-3.5 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                      tx.type === 'credit'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-orange-50 text-[#FF4B1F]'
                    }`}
                  >
                    {tx.type === 'credit' ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-stone-900 truncate">
                      {tx.description}
                    </p>
                    <p className="text-xs text-stone-400">
                      {new Date(tx.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
                <span
                  className={`font-mono tabular-nums font-bold text-sm shrink-0 ${
                    tx.type === 'credit' ? 'text-emerald-700' : 'text-stone-900'
                  }`}
                >
                  {tx.type === 'credit' ? '+' : '-'}₹{tx.amount}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
