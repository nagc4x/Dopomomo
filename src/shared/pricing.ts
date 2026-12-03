import { CartItem, CartTotals, CouponDefinition, MenuItem } from './types';

export const PLATFORM_FEE = 5;
export const TAX_RATE = 0.05;

export const AVAILABLE_COUPONS: CouponDefinition[] = [
  {
    code: 'DOPOMO50',
    title: '50% Off Imaginary Feasts',
    description: 'Save 50% up to ₹300 on any fictional order above ₹199.',
    type: 'percent',
    value: 50,
    maxDiscount: 300,
    minOrder: 199,
  },
  {
    code: 'FIRSTORDER',
    title: '30% Welcome Illusion',
    description: 'Enjoy 30% off up to ₹200 on your dream cravings above ₹149.',
    type: 'percent',
    value: 30,
    maxDiscount: 200,
    minOrder: 149,
  },
  {
    code: 'FREEDELIVERY',
    title: 'Zero Imaginary Delivery Fee',
    description: 'Removes simulated delivery charges on orders above ₹99.',
    type: 'free_delivery',
    value: 100,
    minOrder: 99,
  },
  {
    code: 'MIDNIGHT20',
    title: '20% Midnight Craving Boost',
    description: 'Flat 20% off up to ₹180 for late-night daydreamers.',
    type: 'percent',
    value: 20,
    maxDiscount: 180,
    minOrder: 149,
  },
  {
    code: 'DREAM100',
    title: 'Flat ₹100 Off',
    description: 'Instant ₹100 off fictional credits on orders ₹299+.',
    type: 'flat',
    value: 100,
    minOrder: 299,
  },
];

export function calculateItemUnitPrice(
  item: Pick<MenuItem, 'price'>,
  selectedCustomizations: { priceDelta: number }[]
): number {
  const extra = selectedCustomizations.reduce((sum, c) => sum + c.priceDelta, 0);
  return Math.max(0, item.price + extra);
}

export function validateCoupon(
  codeInput: string,
  subtotal: number
): { valid: boolean; coupon: CouponDefinition | null; reason?: string } {
  const normalized = codeInput.trim().toUpperCase();
  if (!normalized) {
    return { valid: false, coupon: null, reason: 'Please enter a coupon code.' };
  }

  const found = AVAILABLE_COUPONS.find((c) => c.code === normalized);
  if (!found) {
    return {
      valid: false,
      coupon: null,
      reason: `Coupon "${normalized}" does not exist in this dimension.`,
    };
  }

  if (subtotal < found.minOrder) {
    return {
      valid: false,
      coupon: null,
      reason: `Add ₹${found.minOrder - subtotal} more to unlock ${found.code}.`,
    };
  }

  return { valid: true, coupon: found };
}

export function calculateCartTotals(
  items: CartItem[],
  baseDeliveryFee: number,
  couponCode?: string | null
): CartTotals {
  if (items.length === 0) {
    return {
      subtotal: 0,
      discount: 0,
      deliveryFee: 0,
      platformFee: 0,
      taxes: 0,
      total: 0,
      appliedCoupon: null,
    };
  }

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  let appliedCoupon: CouponDefinition | null = null;
  let discount = 0;
  let deliveryFee = Math.max(0, baseDeliveryFee);

  if (couponCode) {
    const check = validateCoupon(couponCode, subtotal);
    if (check.valid && check.coupon) {
      appliedCoupon = check.coupon;
      if (appliedCoupon.type === 'percent') {
        const raw = Math.round((subtotal * appliedCoupon.value) / 100);
        discount = appliedCoupon.maxDiscount
          ? Math.min(raw, appliedCoupon.maxDiscount)
          : raw;
      } else if (appliedCoupon.type === 'flat') {
        discount = Math.min(subtotal, appliedCoupon.value);
      } else if (appliedCoupon.type === 'free_delivery') {
        deliveryFee = 0;
      }
    }
  }

  const discountedSubtotal = Math.max(0, subtotal - discount);
  const taxes = Math.round(discountedSubtotal * TAX_RATE);
  const platformFee = PLATFORM_FEE;
  const total = Math.max(0, discountedSubtotal + deliveryFee + platformFee + taxes);

  return {
    subtotal,
    discount,
    deliveryFee,
    platformFee,
    taxes,
    total,
    appliedCoupon,
  };
}
