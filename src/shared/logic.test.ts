import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FOOD_CATEGORIES,
  RESTAURANTS,
  filterAndSortRestaurants,
  searchCatalog,
} from './catalog';
import {
  calculateCartTotals,
  calculateItemUnitPrice,
  validateCoupon,
} from './pricing';
import {
  createInitialStats,
  evaluateOrderGamification,
  getPlayerLevel,
} from './gamification';
import {
  buildSimulatedRoute,
  getStageForProgress,
  interpolateRoutePoint,
} from './tracking';
import { CartItem, OrderRecord } from './types';

test('catalog contains 11 categories and 25 restaurants with 8+ dishes each', () => {
  assert.equal(FOOD_CATEGORIES.length, 11);
  assert.equal(RESTAURANTS.length, 25);
  for (const r of RESTAURANTS) {
    assert.ok(r.menu.length >= 8, `${r.name} should have at least 8 items`);
  }
});

test('filterAndSortRestaurants filters pure veg and sorts by rating', () => {
  const pureVeg = filterAndSortRestaurants(
    RESTAURANTS,
    {
      minRating: 4.5,
      maxDeliveryTime: null,
      priceBucket: 'all',
      pureVegOnly: true,
      offersOnly: false,
      cuisine: 'All',
    },
    'rating'
  );
  assert.ok(pureVeg.length >= 4);
  for (let i = 0; i < pureVeg.length; i++) {
    assert.equal(pureVeg[i].isPureVeg, true);
    assert.ok(pureVeg[i].rating >= 4.5);
    if (i > 0) {
      assert.ok(pureVeg[i - 1].rating >= pureVeg[i].rating);
    }
  }
});

test('searchCatalog finds restaurants, dishes, and categories', () => {
  const res = searchCatalog('Margherita');
  assert.ok(res.dishes.some((d) => d.item.name.includes('Margherita')));

  const pizzaSearch = searchCatalog('Pizza District');
  assert.ok(pizzaSearch.restaurants.some((r) => r.name === 'Pizza District'));
  assert.ok(pizzaSearch.categories.some((c) => c.name === 'Pizza'));
});

test('calculateCartTotals matches accurate INR math and coupons', () => {
  const sampleItems: CartItem[] = [
    {
      cartItemId: '1',
      restaurantId: 'burger-factory',
      restaurantName: 'The Burger Factory',
      itemId: 'i1',
      name: 'Double Cheese Burger',
      basePrice: 179,
      unitPrice: 179,
      quantity: 1,
      isVeg: false,
      category: 'Burgers',
      visualKey: 'photo_burger',
      selectedCustomizations: [],
    },
    {
      cartItemId: '2',
      restaurantId: 'burger-factory',
      restaurantName: 'The Burger Factory',
      itemId: 'i2',
      name: 'French Fries',
      basePrice: 99,
      unitPrice: 99,
      quantity: 1,
      isVeg: true,
      category: 'Fast Food',
      visualKey: 'art_fries',
      selectedCustomizations: [],
    },
    {
      cartItemId: '3',
      restaurantId: 'burger-factory',
      restaurantName: 'The Burger Factory',
      itemId: 'i3',
      name: 'Chocolate Shake',
      basePrice: 129,
      unitPrice: 129,
      quantity: 1,
      isVeg: true,
      category: 'Beverages',
      visualKey: 'art_milkshake',
      selectedCustomizations: [],
    },
  ];

  const noCoupon = calculateCartTotals(sampleItems, 30);
  assert.equal(noCoupon.subtotal, 407);
  assert.equal(noCoupon.deliveryFee, 30);
  assert.equal(noCoupon.platformFee, 5);
  assert.equal(noCoupon.taxes, 20);
  assert.equal(noCoupon.total, 462);

  const dopomo50 = calculateCartTotals(sampleItems, 30, 'DOPOMO50');
  assert.equal(dopomo50.discount, 204); // 50% of 407 rounded
  assert.equal(dopomo50.taxes, Math.round((407 - 204) * 0.05));
  assert.equal(dopomo50.appliedCoupon?.code, 'DOPOMO50');

  const freeDel = calculateCartTotals(sampleItems, 30, 'FREEDELIVERY');
  assert.equal(freeDel.deliveryFee, 0);
  assert.equal(freeDel.discount, 0);
});

test('customization pricing and coupon validation handle edge cases', () => {
  const unit = calculateItemUnitPrice({ price: 199 }, [
    { priceDelta: 79 },
    { priceDelta: 49 },
  ]);
  assert.equal(unit, 327);

  assert.equal(validateCoupon('INVALID99', 500).valid, false);
  assert.equal(validateCoupon('DOPOMO50', 100).valid, false);
  assert.equal(validateCoupon('dopomo50', 300).valid, true);
});

test('gamification unlocks achievements, awards XP and bonus credits', () => {
  const stats = createInitialStats();
  const sampleOrder: OrderRecord = {
    id: 'DPM-100001',
    restaurantId: 'midnight-munchies',
    restaurantName: 'Midnight Munchies',
    items: [
      {
        cartItemId: 'c1',
        restaurantId: 'midnight-munchies',
        restaurantName: 'Midnight Munchies',
        itemId: 'm1',
        name: '2 AM Double Smash Burger',
        basePrice: 199,
        unitPrice: 199,
        quantity: 3,
        isVeg: false,
        category: 'Burgers',
        visualKey: 'photo_burger',
        selectedCustomizations: [],
      },
      {
        cartItemId: 'c2',
        restaurantId: 'midnight-munchies',
        restaurantName: 'Midnight Munchies',
        itemId: 'm2',
        name: 'Midnight Cheese Burst Pizza',
        basePrice: 299,
        unitPrice: 299,
        quantity: 2,
        isVeg: true,
        category: 'Pizza',
        visualKey: 'photo_pizza',
        selectedCustomizations: [],
      },
    ],
    totals: {
      subtotal: 1195,
      discount: 180,
      deliveryFee: 25,
      platformFee: 5,
      taxes: 51,
      total: 1096,
      appliedCoupon: {
        code: 'MIDNIGHT20',
        title: '20% Midnight Craving Boost',
        description: '',
        type: 'percent',
        value: 20,
        maxDiscount: 180,
        minOrder: 149,
      },
    },
    paymentMethod: 'wallet',
    address: {
      id: 'addr-1',
      label: 'Home',
      line1: '42 Cloud Lane',
      landmark: 'Near Illusion Park',
      city: 'Bengaluru',
      coords: { x: 460, y: 260 },
    },
    deliveryInstructions: '',
    status: 'completed',
    currentStage: 'delivered',
    createdAt: '2026-12-02T09:00:00Z',
    durationSeconds: 24,
    partnerName: 'Roshan K.',
    twistHeadline: 'Your order has achieved enlightenment.',
  };

  const result = evaluateOrderGamification(
    stats,
    [],
    sampleOrder,
    '2026-12-02T09:01:00Z'
  );
  const unlockedIds = result.newlyUnlocked.map((a) => a.id);
  assert.ok(unlockedIds.includes('first_order'));
  assert.ok(unlockedIds.includes('burger_addict'));
  assert.ok(unlockedIds.includes('midnight_craver'));
  assert.ok(unlockedIds.includes('coupon_hunter'));
  assert.ok(unlockedIds.includes('big_spender'));
  assert.ok(!unlockedIds.includes('pizza_lover')); // only 2 pizzas
  assert.ok(result.xpEarned > 500);
  assert.ok(getPlayerLevel(result.nextStats.xp).level >= 3);
});

test('simulated tracking interpolates route smoothly and hits all stages', () => {
  const route = buildSimulatedRoute({ x: 100, y: 100 }, { x: 460, y: 260 });
  const start = interpolateRoutePoint(route, 0);
  const end = interpolateRoutePoint(route, 1);
  assert.deepEqual(start, { x: 100, y: 100 });
  assert.deepEqual(end, { x: 460, y: 260 });

  assert.equal(getStageForProgress(0).id, 'confirmed');
  assert.equal(getStageForProgress(0.5).id, 'assigned');
  assert.equal(getStageForProgress(0.85).id, 'on_the_way');
  assert.equal(getStageForProgress(1).id, 'delivered');
});
