import React, { useState } from 'react';
import { Award, CheckCircle2, History, RotateCcw, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useDopomomo } from '../context/DopomomoContext';

function DeliveredSeal({ active }: { active: boolean }) {
  return (
    <div className="relative w-44 h-40 mx-auto select-none flex items-center justify-center">
      <svg viewBox="0 0 180 160" className="w-full h-full" aria-hidden="true">
        <ellipse cx="90" cy="142" rx="58" ry="10" fill="rgba(21,128,61,0.12)" />
        {/* Thermal delivery bag */}
        <rect
          x="44"
          y="46"
          width="92"
          height="84"
          rx="14"
          fill="#DCFCE7"
          stroke="#15803D"
          strokeWidth="3"
        />
        {/* Bag top flap */}
        <path
          d="M44 62 Q90 76 136 62 L136 48 Q136 40 128 40 L52 40 Q44 40 44 48 Z"
          fill="#15803D"
        />
        {/* Handle */}
        <path
          d="M72 40 C72 24 108 24 108 40"
          fill="none"
          stroke="#14532D"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Center checkmark crest */}
        <circle cx="90" cy="96" r="22" fill="#15803D" />
        <path
          d="M80 96 L87 103 L101 89"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {active && (
          <g>
            <circle cx="32" cy="44" r="3.5" fill="#16A34A" />
            <circle cx="148" cy="40" r="4" fill="#22C55E" />
            <circle cx="152" cy="88" r="2.5" fill="#15803D" />
            <circle cx="28" cy="84" r="2.5" fill="#15803D" />
          </g>
        )}
      </svg>
    </div>
  );
}

export function DeliveryCompletionPage({ orderId }: { orderId: string }) {
  const { getOrderById, navigate } = useDopomomo();
  const order = getOrderById(orderId);
  const [sealActive, setSealActive] = useState(true);

  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display font-bold text-2xl">Delivery record not found</h1>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="px-5 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold cursor-pointer"
        >
          Browse Restaurants
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white rounded-3xl border border-stone-200/80 shadow-xl p-6 sm:p-10 text-center space-y-6"
      >
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <button
            type="button"
            onClick={() => setSealActive((b) => !b)}
            aria-label="Toggle delivery celebration emblem"
            className="cursor-pointer focus:outline-none"
          >
            <DeliveredSeal active={sealActive} />
          </button>
        </motion.div>

        <div className="space-y-2">
          <p className="text-xs font-mono font-bold tracking-wider text-[#15803D] inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            <span>DELIVERY COMPLETED</span>
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-stone-900 text-balance">
            Order Delivered!
          </h1>
          <p className="text-sm text-stone-600 max-w-md mx-auto">
            Your order from {order.restaurantName} arrived fresh via {order.partnerName}. Enjoy your meal!
          </p>
        </div>

        {/* Receipt Summary */}
        <div className="bg-[#F8FAF8] rounded-2xl border border-stone-200/80 p-5 text-left space-y-3">
          <div className="flex items-center justify-between text-xs text-stone-500 border-b border-stone-200 pb-2">
            <span className="font-mono font-semibold text-stone-800">
              Order ID: {order.id}
            </span>
            <span className="font-mono tabular-nums">
              Delivery time: {order.durationSeconds}s
            </span>
          </div>

          <div className="space-y-1.5 text-sm">
            {order.items.map((item) => (
              <div key={item.cartItemId} className="flex justify-between text-stone-700">
                <span>
                  {item.quantity} × {item.name}
                </span>
                <span className="font-mono tabular-nums">
                  ₹{item.unitPrice * item.quantity}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-stone-200 flex items-center justify-between font-bold text-base text-stone-900">
            <span>Amount Paid</span>
            <span className="font-mono tabular-nums text-[#15803D]">
              ₹{order.totals.total}
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => navigate('/restaurants')}
            className="flex-1 h-12 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>ORDER AGAIN</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/achievements')}
            className="h-12 px-5 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-stone-800 font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Award className="w-4 h-4 text-[#15803D]" />
            <span>Achievements</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/orders')}
            className="h-12 px-5 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-stone-800 font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <History className="w-4 h-4 text-stone-600" />
            <span>Orders</span>
          </button>
        </div>

        <p className="text-xs text-stone-400 inline-flex items-center gap-1 justify-center">
          <Sparkles className="w-3.5 h-3.5 text-[#15803D]" />
          <span>Delivered fresh and sealed with DOPOMOMO Care.</span>
        </p>
      </motion.div>
    </div>
  );
}
