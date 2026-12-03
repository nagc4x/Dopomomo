import React, { useState } from 'react';
import { Minus, Plus, Sparkles, Tag, Trash2, X } from 'lucide-react';
import { useDopomomo } from '../context/DopomomoContext';
import { getMenuItemById } from '../shared/catalog';
import { AVAILABLE_COUPONS } from '../shared/pricing';
import { FoodVisual, VegBadge } from './FoodVisual';

export function CartDrawer() {
  const {
    cart,
    cartDrawerOpen,
    setCartDrawerOpen,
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
  const [couponBanner, setCouponBanner] = useState<string | null>(null);

  if (!cartDrawerOpen) return null;

  const handleApply = (code: string) => {
    const ok = applyCoupon(code);
    if (ok) {
      setCouponInput('');
      setCouponBanner(`Coupon ${code.toUpperCase()} applied to your order!`);
      setTimeout(() => setCouponBanner(null), 3500);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Your Cart"
    >
      <div
        className="fixed inset-0"
        onClick={() => setCartDrawerOpen(false)}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-md bg-[#F8FAF8] h-full shadow-2xl flex flex-col z-10 border-l border-stone-200">
        <div className="px-5 py-4 bg-white border-b border-stone-200 flex items-center justify-between">
          <div>
            <h2 className="font-display font-bold text-lg text-stone-900">
              Your Cart
            </h2>
            {cartRestaurant && (
              <p className="text-xs text-stone-500">
                From {cartRestaurant.name} · {cartRestaurant.neighborhood}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            aria-label="Close cart"
            className="w-9 h-9 rounded-lg hover:bg-stone-100 inline-flex items-center justify-center text-stone-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 flex items-center justify-center text-[#15803D]">
                <Tag className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-stone-900">
                  Your cart is empty
                </h3>
                <p className="text-sm text-stone-500 mt-1 max-w-xs mx-auto">
                  Add pizzas, burgers, or biryanis from your favorite restaurants to get started.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCartDrawerOpen(false);
                  navigate('/restaurants');
                }}
                className="px-5 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold cursor-pointer"
              >
                Explore Restaurants
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {cart.map((item) => {
                  const itemImage =
                    item.imageUrl ||
                    getMenuItemById(item.restaurantId, item.itemId)?.item.imageUrl;
                  return (
                    <div
                      key={item.cartItemId}
                      className="bg-white rounded-xl border border-stone-200/80 p-3 flex gap-3"
                    >
                      <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-stone-100">
                        <FoodVisual imageUrl={itemImage} alt={item.name} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <VegBadge isVeg={item.isVeg} />
                            <h4 className="text-sm font-semibold text-stone-900 truncate">
                              {item.name}
                            </h4>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeCartItem(item.cartItemId)}
                            aria-label={`Remove ${item.name}`}
                            className="text-stone-400 hover:text-red-600 p-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        {item.selectedCustomizations.length > 0 && (
                          <p className="text-xs text-stone-500 mt-0.5 truncate">
                            {item.selectedCustomizations
                              .map((c) => c.optionLabel)
                              .join(', ')}
                          </p>
                        )}
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-sm font-mono tabular-nums font-semibold text-stone-900">
                            ₹{item.unitPrice * item.quantity}
                          </span>
                          <div className="inline-flex items-center border border-stone-200 rounded-lg bg-stone-50">
                            <button
                              type="button"
                              onClick={() => updateCartItemQty(item.cartItemId, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="w-7 h-7 inline-flex items-center justify-center text-stone-700 hover:text-[#15803D] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2 text-xs font-mono tabular-nums font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartItemQty(item.cartItemId, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="w-7 h-7 inline-flex items-center justify-center text-stone-700 hover:text-[#15803D] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Coupon box */}
              <div className="bg-white rounded-xl border border-stone-200/80 p-3.5 space-y-2.5">
                <p className="text-xs font-semibold text-stone-700">
                  Apply Promo Code
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleApply(couponInput);
                  }}
                  className="flex gap-2"
                >
                  <label htmlFor="drawer-coupon-input" className="sr-only">
                    Promo code
                  </label>
                  <input
                    id="drawer-coupon-input"
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Enter code (e.g. DOPOMO50)"
                    className="flex-1 h-9 px-3 text-sm bg-stone-50 border border-stone-200 rounded-lg uppercase focus:outline-none focus:border-[#15803D]"
                  />
                  <button
                    type="submit"
                    className="px-4 h-9 rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold cursor-pointer"
                  >
                    Apply
                  </button>
                </form>

                {couponError && (
                  <p className="text-xs text-red-600 font-medium">{couponError}</p>
                )}
                {couponBanner && (
                  <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1.5 rounded-lg">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    <span>{couponBanner}</span>
                  </div>
                )}

                {appliedCouponCode ? (
                  <div className="flex items-center justify-between text-xs bg-emerald-50 px-2.5 py-2 rounded-lg text-[#166534]">
                    <span className="font-semibold">
                      Applied: {appliedCouponCode}
                    </span>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="underline font-medium cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {AVAILABLE_COUPONS.slice(0, 4).map((c) => (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => handleApply(c.code)}
                        className="px-2 py-1 text-[11px] font-mono font-semibold bg-stone-100 hover:bg-emerald-50 hover:text-[#15803D] rounded text-stone-700 cursor-pointer"
                      >
                        {c.code}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Bill Summary */}
              <div className="bg-white rounded-xl border border-stone-200/80 p-4 space-y-2 text-sm">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums">₹{cartTotals.subtotal}</span>
                </div>
                {cartTotals.discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-medium">
                    <span>Coupon Discount</span>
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
                <div className="pt-2 border-t border-stone-200 flex justify-between font-bold text-base text-stone-900">
                  <span>To Pay</span>
                  <span className="font-mono tabular-nums">₹{cartTotals.total}</span>
                </div>
              </div>
            </>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-4 bg-white border-t border-stone-200 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setCartDrawerOpen(false);
                navigate('/cart');
              }}
              className="px-4 py-3 rounded-xl border border-stone-200 text-stone-800 text-sm font-semibold hover:bg-stone-50 cursor-pointer"
            >
              View Cart
            </button>
            <button
              type="button"
              onClick={() => {
                setCartDrawerOpen(false);
                navigate('/checkout');
              }}
              className="flex-1 py-3 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold cursor-pointer"
            >
              Checkout · ₹{cartTotals.total}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
