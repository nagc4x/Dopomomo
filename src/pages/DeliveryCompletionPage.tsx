import React, { useState } from 'react';
import { Award, History, RotateCcw, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useDopomomo } from '../context/DopomomoContext';

function AnimatedEmptyBox({ opened }: { opened: boolean }) {
  return (
    <div className="relative w-48 h-44 mx-auto select-none">
      <svg viewBox="0 0 200 180" className="w-full h-full" aria-hidden="true">
        {/* Shadow */}
        <ellipse cx="100" cy="158" rx="68" ry="12" fill="rgba(24,20,17,0.1)" />

        {/* Floating sparkles / comical moth when opened */}
        {opened && (
          <g>
            <circle cx="72" cy="48" r="3" fill="#FF8F1F" />
            <circle cx="132" cy="40" r="4" fill="#FF4B1F" />
            <circle cx="100" cy="28" r="2.5" fill="#FBBF24" />
            <path
              d="M95 56 Q100 46 105 56 Q112 52 108 62 Q100 66 92 62 Q88 52 95 56 Z"
              fill="#78716C"
            />
          </g>
        )}

        {/* Open flaps */}
        <polygon
          points="48,78 24,56 76,48 100,70"
          fill="#FDBA74"
          stroke="#C2410C"
          strokeWidth="2"
        />
        <polygon
          points="152,78 176,56 124,48 100,70"
          fill="#FB923C"
          stroke="#C2410C"
          strokeWidth="2"
        />

        {/* Box inside void */}
        <polygon points="48,78 100,66 152,78 100,92" fill="#431407" />

        {/* Box front left & right walls */}
        <polygon
          points="48,78 100,92 100,152 48,136"
          fill="#FED7AA"
          stroke="#C2410C"
          strokeWidth="2"
        />
        <polygon
          points="152,78 100,92 100,152 152,136"
          fill="#FDBA74"
          stroke="#C2410C"
          strokeWidth="2"
        />

        {/* Label on box */}
        <polygon points="62,102 90,110 90,126 62,118" fill="#FFFFFF" />
        <text
          x="76"
          y="116"
          textAnchor="middle"
          fill="#FF4B1F"
          fontSize="7"
          fontWeight="800"
          transform="rotate(14 76 116)"
        >
          0% FOOD
        </text>
      </svg>
    </div>
  );
}

export function DeliveryCompletionPage({ orderId }: { orderId: string }) {
  const { getOrderById, navigate } = useDopomomo();
  const order = getOrderById(orderId);
  const [boxTapped, setBoxTapped] = useState(true);

  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display font-bold text-2xl">Delivery record not found</h1>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="px-5 py-2.5 rounded-xl bg-[#FF4B1F] text-white text-sm font-semibold cursor-pointer"
        >
          Play Again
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
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <button
            type="button"
            onClick={() => setBoxTapped((b) => !b)}
            aria-label="Inspect empty delivery box"
            className="cursor-pointer focus:outline-none"
          >
            <AnimatedEmptyBox opened={boxTapped} />
          </button>
        </motion.div>

        <div className="space-y-2">
          <p className="text-xs font-mono font-bold tracking-wider text-[#FF4B1F]">
            DELIVERY COMPLETED
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-stone-900 text-balance">
            Congratulations! You successfully received absolutely nothing.
          </h1>
          <p className="text-sm text-stone-600 max-w-md mx-auto">
            {order.partnerName} safely evaporated your imaginary order into the culinary ether.
          </p>
        </div>

        {/* Receipt Summary */}
        <div className="bg-[#FCFAF7] rounded-2xl border border-stone-200/80 p-5 text-left space-y-3">
          <div className="flex items-center justify-between text-xs text-stone-500 border-b border-stone-200 pb-2">
            <span className="font-mono font-semibold text-stone-800">
              Order ID: {order.id}
            </span>
            <span className="font-mono tabular-nums">
              Duration: {order.durationSeconds}s simulated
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
            <span>Credits Spent</span>
            <span className="font-mono tabular-nums text-[#FF4B1F]">
              ₹{order.totals.total} DOPOMOMO Credits
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => navigate('/restaurants')}
            className="flex-1 h-12 rounded-xl bg-[#FF4B1F] hover:bg-[#E63B11] text-white font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>PLAY AGAIN</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/achievements')}
            className="h-12 px-5 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-stone-800 font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Award className="w-4 h-4 text-amber-500" />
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
          <Sparkles className="w-3.5 h-3.5" />
          <span>Zero real calories gained. Maximum dopamine achieved.</span>
        </p>
      </motion.div>
    </div>
  );
}
