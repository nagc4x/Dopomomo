import React, { useEffect } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useDopomomo } from '../context/DopomomoContext';

export function OrderConfirmationPage({ orderId }: { orderId: string }) {
  const { getOrderById, navigate } = useDopomomo();
  const order = getOrderById(orderId);

  useEffect(() => {
    if (!order) return;
    const timer = window.setTimeout(() => {
      navigate(`/track/${order.id}`);
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [order, navigate]);

  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display font-bold text-2xl">Order not found</h1>
        <button
          type="button"
          onClick={() => navigate('/orders')}
          className="px-5 py-2.5 rounded-xl bg-[#FF4B1F] text-white text-sm font-semibold cursor-pointer"
        >
          View Orders
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-14">
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="bg-white rounded-3xl border border-stone-200/80 shadow-lg p-8 text-center space-y-6"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
          className="w-20 h-20 mx-auto rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600"
        >
          <CheckCircle2 className="w-11 h-11" />
        </motion.div>

        <div className="space-y-2">
          <p className="text-xs font-mono font-semibold text-[#FF4B1F]">
            ORDER ID: {order.id}
          </p>
          <h1 className="font-display font-extrabold text-3xl text-stone-900">
            Imaginary Order Confirmed!
          </h1>
          <p className="text-sm text-stone-600">
            {order.restaurantName} has received your dream request for{' '}
            <span className="font-semibold text-stone-900">
              {(() => {
                const count = order.items.reduce((s, i) => s + i.quantity, 0);
                return `${count} ${count === 1 ? 'item' : 'items'}`;
              })()}
            </span>{' '}
            (₹{order.totals.total} fictional credits).
          </p>
        </div>

        <div className="bg-stone-50 rounded-2xl p-4 text-left text-xs text-stone-600 space-y-1.5 border border-stone-200/60">
          <p>
            <span className="font-semibold text-stone-900">Delivering to:</span>{' '}
            {order.address.label} — {order.address.line1}
          </p>
          <p>
            <span className="font-semibold text-stone-900">Payment:</span>{' '}
            {order.paymentMethod.toUpperCase()} (100% simulated)
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate(`/track/${order.id}`)}
          className="w-full h-12 rounded-xl bg-[#FF4B1F] hover:bg-[#E63B11] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Track Simulated Delivery</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <p className="text-xs text-stone-400">
          Launching live tracking automatically in a moment...
        </p>
      </motion.div>
    </div>
  );
}
