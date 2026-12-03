import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  DELIVERY_LOCATIONS,
  getRestaurantById,
} from '../shared/catalog';
import {
  ACHIEVEMENTS,
  createInitialStats,
  DAILY_BONUS_CREDITS,
  evaluateOrderGamification,
  STARTING_CREDITS,
} from '../shared/gamification';
import { calculateCartTotals, validateCoupon } from '../shared/pricing';
import { DELIVERY_PARTNERS, TWIST_MESSAGES } from '../shared/tracking';
import {
  AchievementDefinition,
  AppNotification,
  CartItem,
  CartTotals,
  FoodCategoryName,
  MenuItem,
  OrderRecord,
  PaymentMethod,
  Restaurant,
  SavedAddress,
  SoundSettings,
  UserProfile,
} from '../shared/types';
import { api } from '../utils/api';
import { soundEngine } from '../utils/sound';

const GUEST_STORAGE_KEY = 'dopomomo_guest_profile_v1';
const CART_STORAGE_KEY = 'dopomomo_cart_v1';
const COUPON_STORAGE_KEY = 'dopomomo_coupon_v1';
const SETTINGS_STORAGE_KEY = 'dopomomo_settings_v1';
const SEARCHES_STORAGE_KEY = 'dopomomo_recent_searches_v1';
const NOTIFICATIONS_STORAGE_KEY = 'dopomomo_notifications_v1';
const LOCATION_STORAGE_KEY = 'dopomomo_location_v1';

function createDefaultGuestProfile(): UserProfile {
  return {
    id: 'guest',
    name: 'Guest Dreamer',
    email: 'guest@dopomomo.local',
    phone: '+91 90000 12345',
    favoriteCuisine: 'Pizza',
    isGuest: true,
    walletBalance: STARTING_CREDITS,
    lastDailyBonusDate: null,
    addresses: [
      {
        id: 'guest-addr-1',
        label: 'Dream Loft',
        line1: '42 Cloud Nine Avenue, 100ft Rd',
        landmark: 'Opposite Imaginary Bistro',
        city: 'Bengaluru',
        coords: { x: 460, y: 260 },
      },
      {
        id: 'guest-addr-2',
        label: 'Late Night Desk',
        line1: '707 Midnight Studio, 12th Main',
        landmark: 'Above Phantom Bakery',
        city: 'Bengaluru',
        coords: { x: 410, y: 295 },
      },
    ],
    stats: createInitialStats(),
    unlockedAchievements: [],
    orders: [],
    transactions: [
      {
        id: 'guest-tx-init',
        type: 'credit',
        amount: STARTING_CREDITS,
        description: 'Welcome Bonus — 5,000 Free DOPOMOMO Credits',
        createdAt: new Date().toISOString(),
      },
    ],
  };
}

function loadJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function saveJson(key: string, value: unknown) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

interface DopomomoContextValue {
  currentPath: string;
  navigate: (path: string) => void;
  user: UserProfile;
  authLoading: boolean;
  cart: CartItem[];
  cartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
  cartRestaurant: Restaurant | undefined;
  cartTotals: CartTotals;
  appliedCouponCode: string | null;
  couponError: string | null;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  addToCart: (
    restaurant: Restaurant,
    item: MenuItem,
    selectedCustomizations?: {
      groupTitle: string;
      optionLabel: string;
      priceDelta: number;
    }[],
    quantity?: number,
    replaceIfDifferentRestaurant?: boolean
  ) => { status: 'added' | 'conflict'; existingRestaurantName?: string };
  updateCartItemQty: (cartItemId: string, delta: number) => void;
  removeCartItem: (cartItemId: string) => void;
  clearCart: () => void;
  selectedLocation: (typeof DELIVERY_LOCATIONS)[number];
  setSelectedLocation: (locId: string) => void;
  recentSearches: string[];
  addRecentSearch: (q: string) => void;
  clearRecentSearches: () => void;
  notifications: AppNotification[];
  unreadNotificationsCount: number;
  pushNotification: (title: string, message: string, orderId?: string) => void;
  markAllNotificationsRead: () => void;
  soundSettings: SoundSettings;
  updateSoundSettings: (partial: Partial<SoundSettings>) => void;
  bannerAchievements: AchievementDefinition[];
  dismissBannerAchievements: () => void;
  // Auth & Profile Actions
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (updates: {
    name: string;
    phone: string;
    favoriteCuisine: FoodCategoryName;
  }) => Promise<void>;
  addAddress: (addr: Omit<SavedAddress, 'id' | 'coords'>) => Promise<void>;
  deleteAddress: (id: string) => Promise<void>;
  claimDailyBonus: () => Promise<{ claimed: boolean; message: string }>;
  resetWallet: () => Promise<void>;
  resetGuestData: () => void;
  placeOrder: (input: {
    paymentMethod: PaymentMethod;
    address: SavedAddress;
    deliveryInstructions: string;
  }) => Promise<OrderRecord>;
  completeOrderDelivery: (orderId: string) => Promise<void>;
  getOrderById: (orderId: string) => OrderRecord | undefined;
  activeFoodModal: { restaurant: Restaurant; item: MenuItem } | null;
  setActiveFoodModal: (
    val: { restaurant: Restaurant; item: MenuItem } | null
  ) => void;
}

const DopomomoContext = createContext<DopomomoContextValue | null>(null);

export function DopomomoProvider({ children }: { children: React.ReactNode }) {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    return window.location.pathname || '/';
  });

  const [guestProfile, setGuestProfile] = useState<UserProfile>(() =>
    loadJson(GUEST_STORAGE_KEY, createDefaultGuestProfile())
  );
  const [authUser, setAuthUser] = useState<UserProfile | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);

  const [cart, setCart] = useState<CartItem[]>(() =>
    loadJson(CART_STORAGE_KEY, [])
  );
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [appliedCouponCode, setAppliedCouponCode] = useState<string | null>(() =>
    loadJson(COUPON_STORAGE_KEY, null)
  );
  const [couponError, setCouponError] = useState<string | null>(null);

  const [locationId, setLocationId] = useState<string>(() =>
    loadJson(LOCATION_STORAGE_KEY, DELIVERY_LOCATIONS[0].id)
  );
  const [recentSearches, setRecentSearches] = useState<string[]>(() =>
    loadJson(SEARCHES_STORAGE_KEY, ['Margherita Pizza', 'Biryani', 'Double Cheese Burger'])
  );
  const [notifications, setNotifications] = useState<AppNotification[]>(() =>
    loadJson(NOTIFICATIONS_STORAGE_KEY, [
      {
        id: 'notif-welcome',
        title: 'Welcome to DOPOMOMO',
        message: '5,000 free DOPOMOMO Credits added. Order freely, receive nothing!',
        createdAt: new Date().toISOString(),
        read: false,
      },
    ])
  );
  const [soundSettings, setSoundSettings] = useState<SoundSettings>(() =>
    loadJson(SETTINGS_STORAGE_KEY, {
      soundEnabled: true,
      musicEnabled: false,
      volume: 0.65,
      trackingSpeed: 1,
    })
  );
  const [bannerAchievements, setBannerAchievements] = useState<
    AchievementDefinition[]
  >([]);
  const [activeFoodModal, setActiveFoodModal] = useState<{
    restaurant: Restaurant;
    item: MenuItem;
  } | null>(null);

  const user = authUser || guestProfile;

  // Persist guest & client states
  useEffect(() => {
    saveJson(GUEST_STORAGE_KEY, guestProfile);
  }, [guestProfile]);

  useEffect(() => {
    saveJson(CART_STORAGE_KEY, cart);
  }, [cart]);

  useEffect(() => {
    saveJson(COUPON_STORAGE_KEY, appliedCouponCode);
  }, [appliedCouponCode]);

  useEffect(() => {
    saveJson(LOCATION_STORAGE_KEY, locationId);
  }, [locationId]);

  useEffect(() => {
    saveJson(SEARCHES_STORAGE_KEY, recentSearches);
  }, [recentSearches]);

  useEffect(() => {
    saveJson(NOTIFICATIONS_STORAGE_KEY, notifications);
  }, [notifications]);

  useEffect(() => {
    saveJson(SETTINGS_STORAGE_KEY, soundSettings);
    soundEngine.updateSettings(soundSettings);
  }, [soundSettings]);

  // Load authenticated session on mount
  useEffect(() => {
    let active = true;
    api
      .getMe()
      .then((res) => {
        if (active && res.user) {
          setAuthUser(res.user);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setAuthLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Browser history sync
  useEffect(() => {
    const onPop = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((path: string) => {
    soundEngine.play('click');
    if (typeof window !== 'undefined') {
      if (window.location.pathname !== path) {
        window.history.pushState({}, '', path);
      }
      setCurrentPath(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const selectedLocation = useMemo(
    () =>
      DELIVERY_LOCATIONS.find((l) => l.id === locationId) ||
      DELIVERY_LOCATIONS[0],
    [locationId]
  );

  const setSelectedLocation = useCallback((locId: string) => {
    soundEngine.play('click');
    setLocationId(locId);
  }, []);

  const cartRestaurant = useMemo(() => {
    if (cart.length === 0) return undefined;
    return getRestaurantById(cart[0].restaurantId);
  }, [cart]);

  const cartTotals = useMemo(
    () =>
      calculateCartTotals(
        cart,
        cartRestaurant?.deliveryFee ?? 30,
        appliedCouponCode
      ),
    [cart, cartRestaurant, appliedCouponCode]
  );

  const applyCoupon = useCallback(
    (code: string): boolean => {
      const subtotal = cart.reduce(
        (sum, item) => sum + item.unitPrice * item.quantity,
        0
      );
      const check = validateCoupon(code, subtotal);
      if (!check.valid || !check.coupon) {
        setCouponError(check.reason || 'Invalid coupon.');
        return false;
      }
      setCouponError(null);
      setAppliedCouponCode(check.coupon.code);
      soundEngine.play('coupon');
      return true;
    },
    [cart]
  );

  const removeCoupon = useCallback(() => {
    soundEngine.play('click');
    setAppliedCouponCode(null);
    setCouponError(null);
  }, []);

  const addToCart = useCallback(
    (
      restaurant: Restaurant,
      item: MenuItem,
      selectedCustomizations: {
        groupTitle: string;
        optionLabel: string;
        priceDelta: number;
      }[] = [],
      quantity = 1,
      replaceIfDifferentRestaurant = false
    ): { status: 'added' | 'conflict'; existingRestaurantName?: string } => {
      if (
        cart.length > 0 &&
        cart[0].restaurantId !== restaurant.id &&
        !replaceIfDifferentRestaurant
      ) {
        return {
          status: 'conflict',
          existingRestaurantName: cart[0].restaurantName,
        };
      }

      const customDelta = selectedCustomizations.reduce(
        (sum, c) => sum + c.priceDelta,
        0
      );
      const unitPrice = item.price + customDelta;
      const customKey = selectedCustomizations
        .map((c) => `${c.groupTitle}:${c.optionLabel}`)
        .sort()
        .join('|');
      const cartItemId = `${restaurant.id}__${item.id}__${customKey}`;

      setCart((prev) => {
        const base =
          prev.length > 0 && prev[0].restaurantId !== restaurant.id
            ? []
            : prev;
        const existingIdx = base.findIndex((c) => c.cartItemId === cartItemId);
        if (existingIdx >= 0) {
          const next = [...base];
          next[existingIdx] = {
            ...next[existingIdx],
            quantity: next[existingIdx].quantity + quantity,
          };
          return next;
        }
        return [
          ...base,
          {
            cartItemId,
            restaurantId: restaurant.id,
            restaurantName: restaurant.name,
            itemId: item.id,
            name: item.name,
            basePrice: item.price,
            unitPrice,
            quantity,
            isVeg: item.isVeg,
            category: item.category,
            visualKey: item.visualKey,
            selectedCustomizations,
          },
        ];
      });

      if (replaceIfDifferentRestaurant) {
        setAppliedCouponCode(null);
        setCouponError(null);
      }

      soundEngine.play('addToCart');
      return { status: 'added' };
    },
    [cart]
  );

  const updateCartItemQty = useCallback((cartItemId: string, delta: number) => {
    soundEngine.play('click');
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeCartItem = useCallback((cartItemId: string) => {
    soundEngine.play('click');
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedCouponCode(null);
    setCouponError(null);
  }, []);

  const addRecentSearch = useCallback((q: string) => {
    const clean = q.trim();
    if (!clean) return;
    setRecentSearches((prev) =>
      [clean, ...prev.filter((s) => s.toLowerCase() !== clean.toLowerCase())].slice(
        0,
        6
      )
    );
  }, []);

  const clearRecentSearches = useCallback(() => {
    setRecentSearches([]);
  }, []);

  const pushNotification = useCallback(
    (title: string, message: string, orderId?: string) => {
      soundEngine.play('notification');
      setNotifications((prev) =>
        [
          {
            id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            title,
            message,
            createdAt: new Date().toISOString(),
            read: false,
            orderId,
          },
          ...prev,
        ].slice(0, 30)
      );
    },
    []
  );

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const unreadNotificationsCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const updateSoundSettings = useCallback((partial: Partial<SoundSettings>) => {
    soundEngine.unlock();
    setSoundSettings((prev) => ({ ...prev, ...partial }));
  }, []);

  const dismissBannerAchievements = useCallback(() => {
    setBannerAchievements([]);
  }, []);

  // Auth actions
  const login = useCallback(async (email: string, password: string) => {
    const res = await api.login({ email, password });
    setAuthUser(res.user);
    soundEngine.play('coupon');
  }, []);

  const signup = useCallback(
    async (name: string, email: string, password: string) => {
      const res = await api.signup({ name, email, password });
      setAuthUser(res.user);
      soundEngine.play('achievement');
    },
    []
  );

  const logout = useCallback(async () => {
    await api.logout();
    setAuthUser(null);
    soundEngine.play('click');
  }, []);

  const updateProfile = useCallback(
    async (updates: {
      name: string;
      phone: string;
      favoriteCuisine: FoodCategoryName;
    }) => {
      if (authUser) {
        const res = await api.updateProfile(updates);
        setAuthUser(res.user);
      } else {
        setGuestProfile((prev) => ({
          ...prev,
          name: updates.name.trim(),
          phone: updates.phone.trim(),
          favoriteCuisine: updates.favoriteCuisine,
        }));
      }
      soundEngine.play('click');
    },
    [authUser]
  );

  const addAddress = useCallback(
    async (addr: Omit<SavedAddress, 'id' | 'coords'>) => {
      if (authUser) {
        const res = await api.addAddress(addr);
        setAuthUser(res.user);
      } else {
        setGuestProfile((prev) => ({
          ...prev,
          addresses: [
            ...prev.addresses,
            {
              id: `guest-addr-${Date.now()}`,
              ...addr,
              coords: {
                x: 390 + Math.floor(Math.random() * 110),
                y: 200 + Math.floor(Math.random() * 120),
              },
            },
          ],
        }));
      }
      soundEngine.play('click');
    },
    [authUser]
  );

  const deleteAddress = useCallback(
    async (id: string) => {
      if (authUser) {
        const res = await api.deleteAddress(id);
        setAuthUser(res.user);
      } else {
        setGuestProfile((prev) => ({
          ...prev,
          addresses: prev.addresses.filter((a) => a.id !== id),
        }));
      }
      soundEngine.play('click');
    },
    [authUser]
  );

  const claimDailyBonus = useCallback(async () => {
    if (authUser) {
      const res = await api.claimDailyBonus();
      setAuthUser(res.profile);
      if (res.claimed) soundEngine.play('payment');
      return { claimed: res.claimed, message: res.message };
    }

    const today = new Date().toISOString().slice(0, 10);
    if (guestProfile.lastDailyBonusDate === today) {
      return {
        claimed: false,
        message: 'Daily bonus already claimed today. Come back tomorrow!',
      };
    }

    setGuestProfile((prev) => ({
      ...prev,
      walletBalance: prev.walletBalance + DAILY_BONUS_CREDITS,
      lastDailyBonusDate: today,
      transactions: [
        {
          id: `guest-tx-${Date.now()}`,
          type: 'credit',
          amount: DAILY_BONUS_CREDITS,
          description: 'Daily Daydreamer Bonus Credits',
          createdAt: new Date().toISOString(),
        },
        ...prev.transactions,
      ],
    }));
    soundEngine.play('payment');
    return {
      claimed: true,
      message: `+${DAILY_BONUS_CREDITS} DOPOMOMO Credits added to your wallet!`,
    };
  }, [authUser, guestProfile.lastDailyBonusDate]);

  const resetWallet = useCallback(async () => {
    if (authUser) {
      const res = await api.resetWallet();
      setAuthUser(res.user);
    } else {
      setGuestProfile((prev) => ({
        ...prev,
        walletBalance: STARTING_CREDITS,
        transactions: [
          {
            id: `guest-tx-${Date.now()}`,
            type: 'credit',
            amount: STARTING_CREDITS,
            description: 'Game Wallet Balance Reset to 5,000 Credits',
            createdAt: new Date().toISOString(),
          },
          ...prev.transactions,
        ],
      }));
    }
    soundEngine.play('payment');
  }, [authUser]);

  const resetGuestData = useCallback(() => {
    const fresh = createDefaultGuestProfile();
    setGuestProfile(fresh);
    setCart([]);
    setAppliedCouponCode(null);
    setRecentSearches([]);
    soundEngine.play('click');
  }, []);

  const placeOrder = useCallback(
    async (input: {
      paymentMethod: PaymentMethod;
      address: SavedAddress;
      deliveryInstructions: string;
    }): Promise<OrderRecord> => {
      if (cart.length === 0 || !cartRestaurant) {
        throw new Error('Your cart is empty.');
      }

      if (authUser) {
        const res = await api.placeOrder({
          restaurantId: cartRestaurant.id,
          items: cart.map((c) => ({
            itemId: c.itemId,
            quantity: c.quantity,
            selectedCustomizations: c.selectedCustomizations,
          })),
          couponCode: appliedCouponCode,
          paymentMethod: input.paymentMethod,
          address: input.address,
          deliveryInstructions: input.deliveryInstructions,
        });
        setAuthUser(res.user);
        if (res.newlyUnlockedIds.length > 0) {
          const unlockedDefs = ACHIEVEMENTS.filter((a) =>
            res.newlyUnlockedIds.includes(a.id)
          );
          setBannerAchievements(unlockedDefs);
          soundEngine.play('achievement');
        }
        soundEngine.play('payment');
        setTimeout(() => soundEngine.play('orderConfirmed'), 220);
        clearCart();
        pushNotification(
          'Your order has been confirmed!',
          `${res.order.restaurantName} is imagining your ${res.order.items[0]?.name}.`,
          res.order.id
        );
        return res.order;
      }

      // Guest mode order placement
      const totals = calculateCartTotals(
        cart,
        cartRestaurant.deliveryFee,
        appliedCouponCode
      );
      if (
        input.paymentMethod === 'wallet' &&
        guestProfile.walletBalance < totals.total
      ) {
        throw new Error(
          `Insufficient DOPOMOMO Credits (need ₹${totals.total}, have ₹${guestProfile.walletBalance}). Reset your wallet or choose another fictional payment method.`
        );
      }

      const now = new Date().toISOString();
      const orderId = `DPM-${Math.floor(100000 + Math.random() * 900000)}`;
      const order: OrderRecord = {
        id: orderId,
        restaurantId: cartRestaurant.id,
        restaurantName: cartRestaurant.name,
        items: cart,
        totals,
        paymentMethod: input.paymentMethod,
        address: input.address,
        deliveryInstructions: input.deliveryInstructions,
        status: 'in_progress',
        currentStage: 'confirmed',
        createdAt: now,
        durationSeconds: 24,
        partnerName:
          DELIVERY_PARTNERS[
            Math.floor(Math.random() * DELIVERY_PARTNERS.length)
          ],
        twistHeadline:
          TWIST_MESSAGES[Math.floor(Math.random() * TWIST_MESSAGES.length)],
      };

      const gamification = evaluateOrderGamification(
        guestProfile.stats,
        guestProfile.unlockedAchievements,
        order,
        now
      );

      setGuestProfile((prev) => {
        let nextBalance =
          input.paymentMethod === 'wallet'
            ? Math.max(0, prev.walletBalance - totals.total)
            : prev.walletBalance;
        const newTxs = [...prev.transactions];

        if (input.paymentMethod === 'wallet') {
          newTxs.unshift({
            id: `tx-${Date.now()}-debit`,
            type: 'debit',
            amount: totals.total,
            description: `Imaginary Order ${orderId} at ${cartRestaurant.name}`,
            createdAt: now,
          });
        }
        if (gamification.bonusCreditsEarned > 0) {
          nextBalance += gamification.bonusCreditsEarned;
          newTxs.unshift({
            id: `tx-${Date.now()}-bonus`,
            type: 'credit',
            amount: gamification.bonusCreditsEarned,
            description: `Achievement Bonus (${gamification.newlyUnlocked
              .map((a) => a.title)
              .join(', ')})`,
            createdAt: now,
          });
        }

        return {
          ...prev,
          walletBalance: nextBalance,
          stats: gamification.nextStats,
          unlockedAchievements: gamification.nextUnlocked,
          orders: [order, ...prev.orders],
          transactions: newTxs,
        };
      });

      if (gamification.newlyUnlocked.length > 0) {
        setBannerAchievements(gamification.newlyUnlocked);
        soundEngine.play('achievement');
      }
      soundEngine.play('payment');
      setTimeout(() => soundEngine.play('orderConfirmed'), 220);
      clearCart();
      pushNotification(
        'Your order has been confirmed!',
        `${order.restaurantName} is imagining your ${order.items[0]?.name}.`,
        order.id
      );
      return order;
    },
    [
      cart,
      cartRestaurant,
      authUser,
      appliedCouponCode,
      clearCart,
      pushNotification,
      guestProfile.walletBalance,
      guestProfile.stats,
      guestProfile.unlockedAchievements,
    ]
  );

  const completeOrderDelivery = useCallback(
    async (orderId: string) => {
      if (authUser) {
        const res = await api.completeOrder(orderId);
        setAuthUser(res.user);
      } else {
        setGuestProfile((prev) => ({
          ...prev,
          orders: prev.orders.map((o) =>
            o.id === orderId
              ? {
                  ...o,
                  status: 'completed',
                  currentStage: 'delivered',
                  completedAt: new Date().toISOString(),
                }
              : o
          ),
        }));
      }
    },
    [authUser]
  );

  const getOrderById = useCallback(
    (orderId: string) => user.orders.find((o) => o.id === orderId),
    [user.orders]
  );

  const value: DopomomoContextValue = {
    currentPath,
    navigate,
    user,
    authLoading,
    cart,
    cartDrawerOpen,
    setCartDrawerOpen,
    cartRestaurant,
    cartTotals,
    appliedCouponCode,
    couponError,
    applyCoupon,
    removeCoupon,
    addToCart,
    updateCartItemQty,
    removeCartItem,
    clearCart,
    selectedLocation,
    setSelectedLocation,
    recentSearches,
    addRecentSearch,
    clearRecentSearches,
    notifications,
    unreadNotificationsCount,
    pushNotification,
    markAllNotificationsRead,
    soundSettings,
    updateSoundSettings,
    bannerAchievements,
    dismissBannerAchievements,
    login,
    signup,
    logout,
    updateProfile,
    addAddress,
    deleteAddress,
    claimDailyBonus,
    resetWallet,
    resetGuestData,
    placeOrder,
    completeOrderDelivery,
    getOrderById,
    activeFoodModal,
    setActiveFoodModal,
  };

  return (
    <DopomomoContext.Provider value={value}>
      {children}
    </DopomomoContext.Provider>
  );
}

export function useDopomomo() {
  const ctx = useContext(DopomomoContext);
  if (!ctx) {
    throw new Error('useDopomomo must be used inside DopomomoProvider');
  }
  return ctx;
}
