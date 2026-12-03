import React, { useState } from 'react';
import { ArrowRight, Minus, Plus, Sparkles, Tag, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useDopomomo } from '../context/DopomomoContext';
import { TOTAL_RESTAURANT_COUNT, getMenuItemById } from '../shared/catalog';
import { AVAILABLE_COUPONS } from '../shared/pricing';
import { FoodVisual, VegBadge } from '../components/FoodVisual';

export function CartPage() {
  const {
    cart,
    cartRestaurant,
    cartTotals,
    appliedCouponCode,
    couponError,
    applyCoupon,
    removeCoupon,
    updateCartItemQty,
    removeCartItem,
    navigate,
  } = useDopomomo();

  const [couponInput, setCouponInput] = useState('');
  const [celebratingCode, setCelebratingCode] = useState<string | null>(null);

  const handleApplyCoupon = (code: string) => {
    const ok = applyCoupon(code);
    if (ok) {
      setCouponInput('');
      setCelebratingCode(code.toUpperCase());
      setTimeout(() => setCelebratingCode(null), 3500);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-5">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 flex items-center justify-center text-[#15803D]">
          <Tag className="w-8 h-8" />
        </div>
        <h1 className="font-display font-extrabold text-3xl text-stone-900">
          Your Cart is Empty
        </h1>
        <p className="text-sm text-stone-600">
          Pick a restaurant and add dishes to unlock coupon savings and fast delivery.
        </p>
        <button
          type="button"
          onClick={() => navigate('/restaurants')}
          className="px-6 py-3 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-sm cursor-pointer"
        >
          Browse {TOTAL_RESTAURANT_COUNT} Restaurants
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <h1 className="font-display font-extrabold text-3xl text-stone-900">
          Your Cart
        </h1>
        {cartRestaurant && (
          <p className="text-sm text-stone-500 mt-1">
            Ordering from{' '}
            <button
              type="button"
              onClick={() => navigate(`/restaurant/${cartRestaurant.id}`)}
              className="font-semibold text-[#15803D] hover:underline cursor-pointer"
            >
              {cartRestaurant.name}
            </button>{' '}
            · {cartRestaurant.neighborhood}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Items */}
        <div className="lg:col-span-7 space-y-4">
          {cart.map((item) => {
            const imgUrl =
              item.imageUrl ||
              getMenuItemById(item.restaurantId, item.itemId)?.item.imageUrl;
            return (
              <div
                key={item.cartItemId}
                className="bg-white rounded-2xl border border-stone-200/80 p-4 flex gap-4 items-center"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-stone-100 shrink-0">
                  <FoodVisual imageUrl={imgUrl} alt={item.name} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <VegBadge isVeg={item.isVeg} />
                    <h2 className="font-display font-bold text-base text-stone-900 truncate">
                      {item.name}
                    </h2>
                  </div>
                  {item.selectedCustomizations.length > 0 && (
                    <p className="text-xs text-stone-500 mt-0.5">
                      {item.selectedCustomizations
                        .map((c) => c.optionLabel)
                        .join(' · ')}
                    </p>
                  )}
                  <p className="text-sm font-mono tabular-nums font-bold text-stone-900 mt-1.5">
                    ₹{item.unitPrice} × {item.quantity} = ₹
                    {item.unitPrice * item.quantity}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-2 shrink-0">
                  <div className="inline-flex items-center border border-stone-200 rounded-lg bg-stone-50">
                    <button
                      type="button"
                      onClick={() => updateCartItemQty(item.cartItemId, -1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                      className="w-8 h-8 inline-flex items-center justify-center hover:text-[#15803D] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-2.5 text-sm font-mono tabular-nums font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateCartItemQty(item.cartItemId, 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                      className="w-8 h-8 inline-flex items-center justify-center hover:text-[#15803D] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeCartItem(item.cartItemId)}
                    className="text-xs text-stone-400 hover:text-red-600 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Coupons & Bill */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-2xl border border-stone-200/80 p-5 space-y-4">
            <h2 className="font-display font-bold text-lg text-stone-900">
              Coupons &amp; Discounts
            </h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleApplyCoupon(couponInput);
              }}
              className="flex gap-2"
            >
              <label htmlFor="cart-coupon-input" className="sr-only">
                Coupon code
              </label>
              <input
                id="cart-coupon-input"
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Enter coupon code (DOPOMO50)"
                className="flex-1 h-10 px-3 text-sm bg-stone-50 border border-stone-200 rounded-xl uppercase focus:outline-none focus:border-[#15803D]"
              />
              <button
                type="submit"
                className="px-4 h-10 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold cursor-pointer"
              >
                Apply
              </button>
            </form>

            {couponError && (
              <p className="text-xs text-red-600 font-medium">{couponError}</p>
            )}

            <AnimatePresence>
              {celebratingCode && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    Woohoo! {celebratingCode} applied to your order!
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {appliedCouponCode && (
              <div className="flex items-center justify-between bg-emerald-50 px-3 py-2.5 rounded-xl text-xs">
                <span className="font-semibold text-[#166534]">
                  Active Coupon: <span className="font-mono">{appliedCouponCode}</span>
                </span>
                <button
                  type="button"
                  onClick={removeCoupon}
                  className="text-[#15803D] font-semibold hover:underline cursor-pointer"
                >
                  Remove
                </button>
              </div>
            )}

            <div className="space-y-2 pt-1">
              <p className="text-xs font-semibold text-stone-500">
                Available Coupons
              </p>
              {AVAILABLE_COUPONS.map((c) => (
                <div
                  key={c.code}
                  className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-stone-50 border border-stone-200/60"
                >
                  <div className="min-w-0">
                    <p className="font-mono font-bold text-xs text-stone-900">
                      {c.code}
                    </p>
                    <p className="text-xs text-stone-500 truncate">
                      {c.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleApplyCoupon(c.code)}
                    className="px-2.5 py-1 rounded-lg bg-white border border-stone-200 hover:border-[#15803D] text-xs font-semibold text-[#15803D] shrink-0 cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-stone-200/80 p-5 space-y-3">
            <h2 className="font-display font-bold text-lg text-stone-900">
              Bill Details
            </h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-stone-600">
                <span>Item Subtotal</span>
                <span className="font-mono tabular-nums">₹{cartTotals.subtotal}</span>
              </div>
              {cartTotals.discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Coupon Savings ({cartTotals.appliedCoupon?.code})</span>
                  <span className="font-mono tabular-nums">-₹{cartTotals.discount}</span>
                </div>
              )}
              <div className="flex justify-between text-stone-600">
                <span>Delivery Fee</span>
                <span className="font-mono tabular-nums">
                  {cartTotals.deliveryFee === 0 ? 'FREE' : `₹${cartTotals.deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Platform Fee</span>
                <span className="font-mono tabular-nums">₹{cartTotals.platformFee}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>GST &amp; Taxes (5%)</span>
                <span className="font-mono tabular-nums">₹{cartTotals.taxes}</span>
              </div>
              <div className="pt-3 border-t border-stone-200 flex justify-between font-bold text-lg text-stone-900">
                <span>Grand Total</span>
                <span className="font-mono tabular-nums">₹{cartTotals.total}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/checkout')}
              className="w-full h-12 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
