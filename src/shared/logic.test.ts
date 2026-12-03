import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {
  FOOD_CATEGORIES,
  HERO_IMAGE_URL,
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
  STARTING_CREDITS,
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

test('catalog contains 11 categories, 35 restaurants with 15+ dishes each (525+ total), and 100% unique SHA-256 image files', () => {
  assert.equal(FOOD_CATEGORIES.length, 11);
  assert.equal(RESTAURANTS.length, 35);

  const allUrls: string[] = [HERO_IMAGE_URL];

  for (const cat of FOOD_CATEGORIES) {
    assert.ok(cat.imageUrl, `Category ${cat.name} missing imageUrl`);
    allUrls.push(cat.imageUrl);
  }

  let totalDishes = 0;
  for (const r of RESTAURANTS) {
    assert.ok(r.menu.length >= 15, `${r.name} should have at least 15 items, found ${r.menu.length}`);
    assert.ok(r.imageUrl, `${r.name} missing imageUrl`);
    allUrls.push(r.imageUrl);
    for (const item of r.menu) {
      totalDishes += 1;
      assert.ok(item.imageUrl, `${item.name} missing imageUrl`);
      allUrls.push(item.imageUrl);
    }
  }

  assert.ok(totalDishes >= 525, `Expected 525+ dishes, found ${totalDishes}`);
  const uniqueUrls = new Set(allUrls);
  assert.equal(
    uniqueUrls.size,
    allUrls.length,
    `Expected all ${allUrls.length} image URLs to be unique, found ${uniqueUrls.size}`
  );

  const hashes = new Set<string>();
  for (const url of uniqueUrls) {
    const absPath = path.resolve(process.cwd(), url.replace(/^\//, ''));
    assert.ok(fs.existsSync(absPath), `Missing image asset on disk: ${absPath}`);
    const digest = crypto.createHash('sha256').update(fs.readFileSync(absPath)).digest('hex');
    assert.ok(!hashes.has(digest), `Duplicate photo file hash found for ${url}`);
    hashes.add(digest);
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

  const momoSearch = searchCatalog('Momo');
  assert.ok(momoSearch.restaurants.some((r) => r.id === 'himalayan-momo-house'));
  assert.ok(momoSearch.dishes.length >= 15);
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
      imageUrl: '/src/assets/images/dishes/burger-factory-item-1.jpg',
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
      imageUrl: '/src/assets/images/dishes/burger-factory-item-2.jpg',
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
      imageUrl: '/src/assets/images/dishes/burger-factory-item-3.jpg',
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
  assert.equal(dopomo50.discount, 204);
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

test('wallet allowance is strictly 10000 and gamification awards XP without inflating wallet', () => {
  assert.equal(STARTING_CREDITS, 10000);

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
        imageUrl: '/src/assets/images/dishes/midnight-munchies-item-1.jpg',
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
        imageUrl: '/src/assets/images/dishes/midnight-munchies-item-2.jpg',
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
        title: '20% Late-Night Boost',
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
      line1: '108 12th Main Road, Indiranagar',
      landmark: 'Near CMH Metro Station',
      city: 'Bengaluru',
      coords: { x: 460, y: 260 },
    },
    deliveryInstructions: '',
    status: 'completed',
    currentStage: 'delivered',
    createdAt: '2026-12-02T09:00:00Z',
    durationSeconds: 24,
    partnerName: 'Roshan K.',
    twistHeadline: 'Delivered fresh to your doorstep.',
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
  assert.ok(!unlockedIds.includes('pizza_lover'));
  assert.ok(result.xpEarned > 500);
  assert.equal(result.bonusCreditsEarned, 0);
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
