import React, { useState } from 'react';
import {
  Banknote,
  CreditCard,
  MapPin,
  Plus,
  Smartphone,
  Wallet,
} from 'lucide-react';
import { useDopomomo } from '../context/DopomomoContext';
import { PaymentMethod } from '../shared/types';

export function CheckoutPage() {
  const {
    user,
    cart,
    cartRestaurant,
    cartTotals,
    addAddress,
    placeOrder,
    navigate,
  } = useDopomomo();

  const [selectedAddressId, setSelectedAddressId] = useState(
    user.addresses[0]?.id || ''
  );
  const [showNewAddress, setShowNewAddress] = useState(false);
  const [newAddr, setNewAddr] = useState({
    label: 'Work',
    line1: '',
    landmark: '',
    city: 'Bengaluru',
  });
  const [contactName, setContactName] = useState(user.name);
  const [contactPhone, setContactPhone] = useState(user.phone);
  const [instructions, setInstructions] = useState(
    'Leave at the front door and ring the bell once.'
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('wallet');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display font-bold text-2xl text-stone-900">
          Nothing in your cart to check out
        </h1>
        <button
          type="button"
          onClick={() => navigate('/restaurants')}
          className="px-5 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-sm cursor-pointer"
        >
          Browse Restaurants
        </button>
      </div>
    );
  }

  const activeAddress =
    user.addresses.find((a) => a.id === selectedAddressId) || user.addresses[0];

  const handleSaveNewAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddr.label.trim() || !newAddr.line1.trim()) return;
    await addAddress(newAddr);
    setShowNewAddress(false);
    setNewAddr({ label: '', line1: '', landmark: '', city: 'Bengaluru' });
  };

  const handlePlaceOrder = async () => {
    if (!activeAddress) {
      setError('Please select or add a delivery address.');
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      const order = await placeOrder({
        paymentMethod,
        address: activeAddress,
        deliveryInstructions: instructions,
      });
      navigate(`/order-confirmed/${order.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not place order.');
    } finally {
      setSubmitting(false);
    }
  };

  const paymentOptions: {
    id: PaymentMethod;
    title: string;
    subtitle: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'wallet',
      title: 'DOPOMOMO Wallet',
      subtitle: `Available balance: ₹${user.walletBalance.toLocaleString('en-IN')}`,
      icon: <Wallet className="w-5 h-5 text-[#15803D]" />,
    },
    {
      id: 'upi',
      title: 'UPI Instant Pay',
      subtitle: 'Fast one-tap payment via alex@dopomomo',
      icon: <Smartphone className="w-5 h-5 text-emerald-600" />,
    },
    {
      id: 'card',
      title: 'Saved Card (•••• 4242)',
      subtitle: 'Visa Platinum one-click express checkout',
      icon: <CreditCard className="w-5 h-5 text-sky-600" />,
    },
    {
      id: 'cod',
      title: 'Cash on Delivery',
      subtitle: 'Pay in cash when your order arrives at the door',
      icon: <Banknote className="w-5 h-5 text-emerald-700" />,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <h1 className="font-display font-extrabold text-3xl text-stone-900">
        Order Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          {/* Address Selection */}
          <section className="bg-white rounded-2xl border border-stone-200/80 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-lg text-stone-900">
                1. Delivery Address
              </h2>
              <button
                type="button"
                onClick={() => setShowNewAddress((s) => !s)}
                className="text-xs font-semibold text-[#15803D] inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Address</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {user.addresses.map((addr) => {
                const selected = activeAddress?.id === addr.id;
                return (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => setSelectedAddressId(addr.id)}
                    className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#15803D] bg-emerald-50/50'
                        : 'border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-semibold text-sm text-stone-900">
                      <MapPin className="w-4 h-4 text-[#15803D]" />
                      <span>{addr.label}</span>
                    </div>
                    <p className="text-xs text-stone-600 mt-1">{addr.line1}</p>
                    <p className="text-xs text-stone-400 mt-0.5">
                      {addr.landmark ? `${addr.landmark}, ` : ''}
                      {addr.city}
                    </p>
                  </button>
                );
              })}
            </div>

            {showNewAddress && (
              <form
                onSubmit={handleSaveNewAddress}
                className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-3"
              >
                <p className="text-xs font-semibold text-stone-700">
                  Add New Delivery Destination
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={newAddr.label}
                    onChange={(e) =>
                      setNewAddr((a) => ({ ...a, label: e.target.value }))
                    }
                    placeholder="Label (e.g. Home, Office)"
                    className="h-9 px-3 rounded-lg bg-white border border-stone-200 text-sm"
                  />
                  <input
                    type="text"
                    required
                    value={newAddr.city}
                    onChange={(e) =>
                      setNewAddr((a) => ({ ...a, city: e.target.value }))
                    }
                    placeholder="City"
                    className="h-9 px-3 rounded-lg bg-white border border-stone-200 text-sm"
                  />
                </div>
                <input
                  type="text"
                  required
                  value={newAddr.line1}
                  onChange={(e) =>
                    setNewAddr((a) => ({ ...a, line1: e.target.value }))
                  }
                  placeholder="Street address, apartment or floor"
                  className="w-full h-9 px-3 rounded-lg bg-white border border-stone-200 text-sm"
                />
                <input
                  type="text"
                  value={newAddr.landmark}
                  onChange={(e) =>
                    setNewAddr((a) => ({ ...a, landmark: e.target.value }))
                  }
                  placeholder="Landmark (optional)"
                  className="w-full h-9 px-3 rounded-lg bg-white border border-stone-200 text-sm"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-lg bg-stone-900 text-white text-xs font-semibold cursor-pointer"
                  >
                    Save Address
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowNewAddress(false)}
                    className="px-4 py-1.5 rounded-lg border border-stone-200 bg-white text-xs font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </section>

          {/* Contact & Instructions */}
          <section className="bg-white rounded-2xl border border-stone-200/80 p-5 space-y-4">
            <h2 className="font-display font-bold text-lg text-stone-900">
              2. Contact &amp; Delivery Instructions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-semibold text-stone-600 mb-1"
                >
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl bg-stone-50 border border-stone-200 text-sm"
                />
              </div>
              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-semibold text-stone-600 mb-1"
                >
                  Phone Number
                </label>
                <input
                  id="checkout-phone"
                  type="text"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl bg-stone-50 border border-stone-200 text-sm"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="checkout-instructions"
                className="block text-xs font-semibold text-stone-600 mb-1"
              >
                Delivery Instructions
              </label>
              <input
                id="checkout-instructions"
                type="text"
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                className="w-full h-10 px-3 rounded-xl bg-stone-50 border border-stone-200 text-sm"
              />
            </div>
          </section>

          {/* Payment Methods */}
          <section className="bg-white rounded-2xl border border-stone-200/80 p-5 space-y-3">
            <h2 className="font-display font-bold text-lg text-stone-900">
              3. Payment Method
            </h2>
            <div className="space-y-2.5">
              {paymentOptions.map((opt) => (
                <label
                  key={opt.id}
                  className={`flex items-center gap-3.5 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                    paymentMethod === opt.id
                      ? 'border-[#15803D] bg-emerald-50/40'
                      : 'border-stone-200 hover:bg-stone-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === opt.id}
                    onChange={() => setPaymentMethod(opt.id)}
                    className="accent-[#15803D] w-4 h-4"
                  />
                  <div className="shrink-0">{opt.icon}</div>
                  <div>
                    <p className="text-sm font-semibold text-stone-900">
                      {opt.title}
                    </p>
                    <p className="text-xs text-stone-500">{opt.subtitle}</p>
                  </div>
                </label>
              ))}
            </div>
          </section>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5">
          <div className="bg-white rounded-2xl border border-stone-200/80 p-5 space-y-4 sticky top-24">
            <div>
              <h2 className="font-display font-bold text-lg text-stone-900">
                Order Summary
              </h2>
              {cartRestaurant && (
                <p className="text-xs text-stone-500 mt-0.5">
                  {cartRestaurant.name}
                </p>
              )}
            </div>

            <div className="divide-y divide-stone-100 max-h-56 overflow-y-auto">
              {cart.map((item) => (
                <div
                  key={item.cartItemId}
                  className="py-2.5 flex justify-between text-sm gap-2"
                >
                  <span className="text-stone-700">
                    {item.quantity} × {item.name}
                  </span>
                  <span className="font-mono tabular-nums font-semibold text-stone-900 shrink-0">
                    ₹{item.unitPrice * item.quantity}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-stone-200 space-y-2 text-sm">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">₹{cartTotals.subtotal}</span>
              </div>
              {cartTotals.discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>
                    Coupon ({cartTotals.appliedCoupon?.code})
                  </span>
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
              <div className="pt-2 border-t border-stone-200 flex justify-between font-bold text-lg text-stone-900">
                <span>Total</span>
                <span className="font-mono tabular-nums">₹{cartTotals.total}</span>
              </div>
            </div>

            {error && (
              <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-xl p-3">
                {error}
              </p>
            )}

            <button
              type="button"
              disabled={submitting}
              onClick={handlePlaceOrder}
              className="w-full h-12 rounded-xl bg-[#15803D] hover:bg-[#166534] disabled:opacity-60 text-white font-bold text-sm cursor-pointer transition-colors"
            >
              {submitting
                ? 'Placing Order...'
                : `PLACE ORDER · ₹${cartTotals.total}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
