import React, { useState } from 'react';
import { RefreshCw, TrendingDown, TrendingUp, Wallet } from 'lucide-react';
import { useDopomomo } from '../context/DopomomoContext';

export function WalletPage() {
  const { user, resetWallet } = useDopomomo();
  const [resetMessage, setResetMessage] = useState<string | null>(null);

  const handleResetWallet = async () => {
    await resetWallet();
    setResetMessage('Wallet balance reset to ₹10,000.');
    setTimeout(() => setResetMessage(null), 3500);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div>
        <h1 className="font-display font-extrabold text-3xl text-stone-900">
          DOPOMOMO Wallet
        </h1>
        <p className="text-sm text-stone-500 mt-1">
          Your ₹10,000 dining allowance for fast one-tap checkout across all kitchens.
        </p>
      </div>

      {/* Balance Hero Card */}
      <div className="bg-stone-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-300">
            <Wallet className="w-4 h-4" />
            <span>AVAILABLE WALLET BALANCE</span>
          </div>
          <p className="font-mono tabular-nums font-extrabold text-4xl sm:text-5xl">
            ₹{user.walletBalance.toLocaleString('en-IN')}
          </p>
          <p className="text-xs text-stone-400">
            Total spent to date: ₹
            {user.stats.totalCreditsSpent.toLocaleString('en-IN')} · Completed orders:{' '}
            {user.stats.totalOrdersPlaced}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleResetWallet}
            className="px-5 py-3 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Reset Wallet to ₹10,000</span>
          </button>
        </div>
      </div>

      {resetMessage && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold">
          {resetMessage}
        </div>
      )}

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-stone-200/80 p-5">
          <p className="text-xs text-stone-500">Total Amount Spent</p>
          <p className="font-mono tabular-nums font-bold text-2xl text-stone-900 mt-1">
            ₹{user.stats.totalCreditsSpent.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-stone-200/80 p-5">
          <p className="text-xs text-stone-500">Total Orders Placed</p>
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
                        : 'bg-stone-100 text-stone-700'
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
