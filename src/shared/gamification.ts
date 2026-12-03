import {
  AchievementDefinition,
  OrderRecord,
  PlayerLevel,
  UnlockedAchievement,
  UserStats,
} from './types';

export const STARTING_CREDITS = 5000;
export const DAILY_BONUS_CREDITS = 500;

export const PLAYER_LEVELS: PlayerLevel[] = [
  { level: 1, title: 'Hungry Beginner', minXp: 0, nextLevelXp: 150 },
  { level: 2, title: 'Casual Craver', minXp: 150, nextLevelXp: 400 },
  { level: 3, title: 'Food Explorer', minXp: 400, nextLevelXp: 800 },
  { level: 4, title: 'Midnight Muncher', minXp: 800, nextLevelXp: 1500 },
  { level: 5, title: 'Dopomomo Addict', minXp: 1500, nextLevelXp: 2500 },
  { level: 6, title: 'Ultimate Food Dreamer', minXp: 2500, nextLevelXp: null },
];

export const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: 'first_order',
    title: 'First Order',
    description: 'Placed your very first imaginary food order.',
    xpReward: 100,
    creditReward: 250,
    target: 1,
  },
  {
    id: 'burger_addict',
    title: 'Burger Addict',
    description: 'Ordered 3 or more burger creations.',
    xpReward: 150,
    creditReward: 300,
    target: 3,
  },
  {
    id: 'pizza_lover',
    title: 'Pizza Lover',
    description: 'Ordered 3 or more wood-fired pizzas.',
    xpReward: 150,
    creditReward: 300,
    target: 3,
  },
  {
    id: 'midnight_craver',
    title: 'Midnight Craver',
    description: 'Ordered from Midnight Munchies or used MIDNIGHT20.',
    xpReward: 175,
    creditReward: 350,
    target: 1,
  },
  {
    id: 'coupon_hunter',
    title: 'Coupon Hunter',
    description: 'Applied a promotional code to save fictional credits.',
    xpReward: 120,
    creditReward: 200,
    target: 1,
  },
  {
    id: 'big_spender',
    title: 'Big Spender',
    description: 'Placed a single order worth ₹1,000+ in fictional credits.',
    xpReward: 250,
    creditReward: 500,
    target: 1000,
  },
  {
    id: 'ten_orders',
    title: '10 Orders Completed',
    description: 'Successfully received absolutely nothing 10 times.',
    xpReward: 400,
    creditReward: 750,
    target: 10,
  },
  {
    id: 'fifty_orders',
    title: '50 Orders Completed',
    description: 'Master of imaginary culinary anticipation (50 orders).',
    xpReward: 1000,
    creditReward: 2000,
    target: 50,
  },
  {
    id: 'dopamine_champion',
    title: 'Dopamine Champion',
    description: 'Unlocked at least 6 achievements or reached Level 5.',
    xpReward: 500,
    creditReward: 1000,
    target: 6,
  },
];

export function createInitialStats(): UserStats {
  return {
    totalOrdersPlaced: 0,
    totalOrdersDeliveredNothing: 0,
    totalCreditsSpent: 0,
    totalWaitSeconds: 0,
    xp: 0,
    restaurantCounts: {},
    cuisineCounts: {},
    itemCounts: {},
    burgerItemsOrdered: 0,
    pizzaItemsOrdered: 0,
    couponsUsed: 0,
    midnightOrders: 0,
  };
}

export function getPlayerLevel(xp: number): PlayerLevel {
  let current = PLAYER_LEVELS[0];
  for (const level of PLAYER_LEVELS) {
    if (xp >= level.minXp) {
      current = level;
    }
  }
  return current;
}

export function getAchievementProgress(
  achievementId: string,
  stats: UserStats,
  unlockedCount: number
): number {
  switch (achievementId) {
    case 'first_order':
    case 'ten_orders':
    case 'fifty_orders':
      return stats.totalOrdersPlaced;
    case 'burger_addict':
      return stats.burgerItemsOrdered;
    case 'pizza_lover':
      return stats.pizzaItemsOrdered;
    case 'midnight_craver':
      return stats.midnightOrders;
    case 'coupon_hunter':
      return stats.couponsUsed;
    case 'big_spender':
      return stats.totalCreditsSpent > 0 ? Math.min(1000, stats.totalCreditsSpent) : 0;
    case 'dopamine_champion':
      return unlockedCount;
    default:
      return 0;
  }
}

export function evaluateOrderGamification(
  prevStats: UserStats,
  prevUnlocked: UnlockedAchievement[],
  order: OrderRecord,
  nowIso: string
): {
  nextStats: UserStats;
  newlyUnlocked: AchievementDefinition[];
  nextUnlocked: UnlockedAchievement[];
  xpEarned: number;
  bonusCreditsEarned: number;
  levelAfter: PlayerLevel;
} {
  const nextStats: UserStats = {
    ...prevStats,
    restaurantCounts: { ...prevStats.restaurantCounts },
    cuisineCounts: { ...prevStats.cuisineCounts },
    itemCounts: { ...prevStats.itemCounts },
  };

  nextStats.totalOrdersPlaced += 1;
  nextStats.totalOrdersDeliveredNothing += 1;
  nextStats.totalCreditsSpent += order.totals.total;
  nextStats.totalWaitSeconds += order.durationSeconds;

  const restEntry = nextStats.restaurantCounts[order.restaurantId];
  nextStats.restaurantCounts[order.restaurantId] = {
    name: order.restaurantName,
    count: (restEntry?.count || 0) + 1,
  };

  let orderBurgers = 0;
  let orderPizzas = 0;

  for (const item of order.items) {
    nextStats.cuisineCounts[item.category] =
      (nextStats.cuisineCounts[item.category] || 0) + item.quantity;

    const itemEntry = nextStats.itemCounts[item.itemId];
    nextStats.itemCounts[item.itemId] = {
      name: item.name,
      count: (itemEntry?.count || 0) + item.quantity,
    };

    if (item.category === 'Burgers' || item.name.toLowerCase().includes('burger')) {
      orderBurgers += item.quantity;
    }
    if (item.category === 'Pizza' || item.name.toLowerCase().includes('pizza')) {
      orderPizzas += item.quantity;
    }
  }

  nextStats.burgerItemsOrdered += orderBurgers;
  nextStats.pizzaItemsOrdered += orderPizzas;

  const usedCoupon = Boolean(order.totals.appliedCoupon);
  if (usedCoupon) {
    nextStats.couponsUsed += 1;
  }

  const isMidnightOrder =
    order.restaurantName.toLowerCase().includes('midnight') ||
    order.totals.appliedCoupon?.code === 'MIDNIGHT20';
  if (isMidnightOrder) {
    nextStats.midnightOrders += 1;
  }

  // Base XP: 75 per order + 25 if new restaurant + 20 if coupon used
  const isNewRestaurant = !prevStats.restaurantCounts[order.restaurantId];
  let xpEarned = 75 + (isNewRestaurant ? 25 : 0) + (usedCoupon ? 20 : 0);

  const unlockedSet = new Set(prevUnlocked.map((u) => u.id));
  const newlyUnlocked: AchievementDefinition[] = [];
  const nextUnlocked = [...prevUnlocked];

  const tryUnlock = (id: string, condition: boolean) => {
    if (condition && !unlockedSet.has(id)) {
      const def = ACHIEVEMENTS.find((a) => a.id === id);
      if (def) {
        unlockedSet.add(id);
        newlyUnlocked.push(def);
        nextUnlocked.push({ id, unlockedAt: nowIso });
        xpEarned += def.xpReward;
      }
    }
  };

  tryUnlock('first_order', nextStats.totalOrdersPlaced >= 1);
  tryUnlock('burger_addict', nextStats.burgerItemsOrdered >= 3);
  tryUnlock('pizza_lover', nextStats.pizzaItemsOrdered >= 3);
  tryUnlock('midnight_craver', nextStats.midnightOrders >= 1);
  tryUnlock('coupon_hunter', nextStats.couponsUsed >= 1);
  tryUnlock('big_spender', order.totals.total >= 1000);
  tryUnlock('ten_orders', nextStats.totalOrdersPlaced >= 10);
  tryUnlock('fifty_orders', nextStats.totalOrdersPlaced >= 50);

  const levelPreview = getPlayerLevel(nextStats.xp + xpEarned);
  tryUnlock(
    'dopamine_champion',
    unlockedSet.size >= 6 || levelPreview.level >= 5
  );

  nextStats.xp += xpEarned;
  const bonusCreditsEarned = newlyUnlocked.reduce(
    (sum, a) => sum + a.creditReward,
    0
  );

  return {
    nextStats,
    newlyUnlocked,
    nextUnlocked,
    xpEarned,
    bonusCreditsEarned,
    levelAfter: getPlayerLevel(nextStats.xp),
  };
}
