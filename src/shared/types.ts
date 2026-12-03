export type VisualKey =
  | 'photo_hero'
  | 'photo_pizza'
  | 'photo_burger'
  | 'photo_biryani'
  | 'photo_asian'
  | 'photo_dessert'
  | 'art_dosa'
  | 'art_tandoor'
  | 'art_chai'
  | 'art_taco'
  | 'art_sandwich'
  | 'art_milkshake'
  | 'art_icecream'
  | 'art_pancake'
  | 'art_shawarma'
  | 'art_streetfood'
  | 'art_pasta'
  | 'art_fries';

export type FoodCategoryName =
  | 'Pizza'
  | 'Burgers'
  | 'Biryani'
  | 'Chinese'
  | 'South Indian'
  | 'North Indian'
  | 'Desserts'
  | 'Ice Cream'
  | 'Beverages'
  | 'Street Food'
  | 'Fast Food';

export interface FoodCategory {
  id: string;
  name: FoodCategoryName;
  tagline: string;
  visualKey: VisualKey;
  imageUrl: string;
}

export interface CustomizationOption {
  id: string;
  label: string;
  priceDelta: number;
}

export interface CustomizationGroup {
  id: string;
  title: string;
  required: boolean;
  multiSelect: boolean;
  options: CustomizationOption[];
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  isVeg: boolean;
  isBestseller?: boolean;
  category: FoodCategoryName;
  visualKey: VisualKey;
  imageUrl: string;
  prepMinutes: number;
  customizations: CustomizationGroup[];
}

export interface Restaurant {
  id: string;
  slug: string;
  name: string;
  cuisineLabel: string;
  categories: FoodCategoryName[];
  rating: number;
  ratingCount: number;
  deliveryTimeMinutes: number;
  priceForTwo: number;
  discountBadge?: string;
  isPureVeg: boolean;
  deliveryFee: number;
  popularityScore: number;
  neighborhood: string;
  mapCoords: { x: number; y: number };
  visualKey: VisualKey;
  imageUrl: string;
  tagline: string;
  menu: MenuItem[];
}

export interface CartItem {
  cartItemId: string;
  restaurantId: string;
  restaurantName: string;
  itemId: string;
  name: string;
  basePrice: number;
  unitPrice: number;
  quantity: number;
  isVeg: boolean;
  category: FoodCategoryName;
  visualKey: VisualKey;
  imageUrl?: string;
  selectedCustomizations: {
    groupTitle: string;
    optionLabel: string;
    priceDelta: number;
  }[];
}

export interface CouponDefinition {
  code: string;
  title: string;
  description: string;
  type: 'percent' | 'flat' | 'free_delivery';
  value: number;
  maxDiscount?: number;
  minOrder: number;
}

export interface CartTotals {
  subtotal: number;
  discount: number;
  deliveryFee: number;
  platformFee: number;
  taxes: number;
  total: number;
  appliedCoupon: CouponDefinition | null;
}

export type PaymentMethod = 'wallet' | 'upi' | 'card' | 'cod';

export interface SavedAddress {
  id: string;
  label: string;
  line1: string;
  landmark: string;
  city: string;
  coords: { x: number; y: number };
}

export type OrderStageId =
  | 'confirmed'
  | 'preparing'
  | 'packed'
  | 'assigned'
  | 'picked_up'
  | 'on_the_way'
  | 'delivered';

export interface OrderRecord {
  id: string;
  restaurantId: string;
  restaurantName: string;
  items: CartItem[];
  totals: CartTotals;
  paymentMethod: PaymentMethod;
  address: SavedAddress;
  deliveryInstructions: string;
  status: 'in_progress' | 'completed';
  currentStage: OrderStageId;
  createdAt: string;
  completedAt?: string;
  durationSeconds: number;
  partnerName: string;
  twistHeadline: string;
}

export interface WalletTransaction {
  id: string;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  createdAt: string;
}

export interface AchievementDefinition {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  creditReward: number;
  target: number;
}

export interface UnlockedAchievement {
  id: string;
  unlockedAt: string;
}

export interface PlayerLevel {
  level: number;
  title: string;
  minXp: number;
  nextLevelXp: number | null;
}

export interface UserStats {
  totalOrdersPlaced: number;
  totalOrdersDeliveredNothing: number;
  totalCreditsSpent: number;
  totalWaitSeconds: number;
  xp: number;
  restaurantCounts: Record<string, { name: string; count: number }>;
  cuisineCounts: Record<string, number>;
  itemCounts: Record<string, { name: string; count: number }>;
  burgerItemsOrdered: number;
  pizzaItemsOrdered: number;
  couponsUsed: number;
  midnightOrders: number;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
  orderId?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  favoriteCuisine: FoodCategoryName;
  isGuest: boolean;
  walletBalance: number;
  lastDailyBonusDate: string | null;
  addresses: SavedAddress[];
  stats: UserStats;
  unlockedAchievements: UnlockedAchievement[];
  orders: OrderRecord[];
  transactions: WalletTransaction[];
}

export interface SoundSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  volume: number;
  trackingSpeed: 1 | 2;
}

export interface RestaurantFilters {
  minRating: number | null;
  maxDeliveryTime: number | null;
  priceBucket: 'all' | 'budget' | 'mid' | 'premium';
  pureVegOnly: boolean;
  offersOnly: boolean;
  cuisine: FoodCategoryName | 'All';
}

export type RestaurantSort =
  | 'recommended'
  | 'rating'
  | 'delivery_time'
  | 'price_low'
  | 'price_high';
