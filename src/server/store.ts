import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import {
  createInitialStats,
  DAILY_BONUS_CREDITS,
  evaluateOrderGamification,
  STARTING_CREDITS,
} from '../shared/gamification';
import { getMenuItemById, getRestaurantById } from '../shared/catalog';
import { calculateCartTotals, calculateItemUnitPrice } from '../shared/pricing';
import {
  DELIVERY_PARTNERS,
  TWIST_MESSAGES,
} from '../shared/tracking';
import {
  CartItem,
  FoodCategoryName,
  OrderRecord,
  PaymentMethod,
  SavedAddress,
  UnlockedAchievement,
  UserProfile,
  UserStats,
  WalletTransaction,
} from '../shared/types';

const DATA_DIR = path.resolve(process.cwd(), '.data');
fs.mkdirSync(DATA_DIR, { recursive: true });

const DB_PATH = path.join(DATA_DIR, 'dopomomo.db');
const db = new DatabaseSync(DB_PATH);

db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    phone TEXT NOT NULL DEFAULT '',
    favorite_cuisine TEXT NOT NULL DEFAULT 'Pizza',
    wallet_balance INTEGER NOT NULL DEFAULT 5000,
    last_daily_bonus_date TEXT,
    stats_json TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS addresses (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    label TEXT NOT NULL,
    line1 TEXT NOT NULL,
    landmark TEXT NOT NULL DEFAULT '',
    city TEXT NOT NULL,
    coord_x INTEGER NOT NULL,
    coord_y INTEGER NOT NULL,
    FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    payload_json TEXT NOT NULL,
    created_at TEXT NOT NULL,
    FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS wallet_transactions (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    type TEXT NOT NULL,
    amount INTEGER NOT NULL,
    description TEXT NOT NULL,
    created_at TEXT NOT NULL,
    FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS achievements (
    user_id TEXT NOT NULL,
    achievement_id TEXT NOT NULL,
    unlocked_at TEXT NOT NULL,
    PRIMARY KEY(user_id, achievement_id),
    FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS password_resets (
    email TEXT PRIMARY KEY,
    code_hash TEXT NOT NULL,
    expires_at TEXT NOT NULL
  );
`);

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const parts = stored.split(':');
  if (parts.length !== 2) return false;
  const [salt, hashHex] = parts;
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(hashHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function hashToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

export function createUserAccount(input: {
  name: string;
  email: string;
  password: string;
}): UserProfile {
  const email = input.email.trim().toLowerCase();
  const existing = db
    .prepare('SELECT id FROM users WHERE email = ?')
    .get(email) as { id: string } | undefined;
  if (existing) {
    throw new Error('An account with this email already exists.');
  }

  const userId = `usr_${crypto.randomUUID()}`;
  const now = new Date().toISOString();
  const initialStats = createInitialStats();
  const passwordHash = hashPassword(input.password);

  db.prepare(
    `INSERT INTO users (id, name, email, password_hash, phone, favorite_cuisine, wallet_balance, last_daily_bonus_date, stats_json, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    userId,
    input.name.trim(),
    email,
    passwordHash,
    '+91 90000 00000',
    'Pizza',
    STARTING_CREDITS,
    null,
    JSON.stringify(initialStats),
    now
  );

  db.prepare(
    `INSERT INTO addresses (id, user_id, label, line1, landmark, city, coord_x, coord_y)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    `addr_${crypto.randomUUID()}`,
    userId,
    'Dream Loft',
    '42 Imaginary Boulevard, 100ft Rd',
    'Opposite Cloud Kitchen Nine',
    'Bengaluru',
    460,
    260
  );

  db.prepare(
    `INSERT INTO wallet_transactions (id, user_id, type, amount, description, created_at)
     VALUES (?, ?, ?, ?, ?, ?)`
  ).run(
    `tx_${crypto.randomUUID()}`,
    userId,
    'credit',
    STARTING_CREDITS,
    'Welcome Bonus — Free DOPOMOMO Credits',
    now
  );

  const profile = getUserProfileById(userId);
  if (!profile) {
    throw new Error('Failed to load newly created profile.');
  }
  return profile;
}

export function authenticateUser(emailInput: string, password: string): UserProfile | null {
  const email = emailInput.trim().toLowerCase();
  const row = db
    .prepare('SELECT id, password_hash FROM users WHERE email = ?')
    .get(email) as { id: string; password_hash: string } | undefined;
  if (!row) return null;
  if (!verifyPassword(password, row.password_hash)) return null;
  return getUserProfileById(row.id);
}

export function createSession(userId: string): string {
  const rawToken = crypto.randomBytes(32).toString('hex');
  const tokenHash = hashToken(rawToken);
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
  db.prepare(
    'INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)'
  ).run(tokenHash, userId, expiresAt);
  return rawToken;
}

export function getUserBySessionToken(rawToken: string): UserProfile | null {
  if (!rawToken) return null;
  const tokenHash = hashToken(rawToken);
  const row = db
    .prepare('SELECT user_id, expires_at FROM sessions WHERE token_hash = ?')
    .get(tokenHash) as { user_id: string; expires_at: string } | undefined;
  if (!row) return null;
  if (new Date(row.expires_at).getTime() < Date.now()) {
    db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(tokenHash);
    return null;
  }
  return getUserProfileById(row.user_id);
}

export function deleteSession(rawToken: string): void {
  if (!rawToken) return;
  db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hashToken(rawToken));
}

export function getUserProfileById(userId: string): UserProfile | null {
  const user = db
    .prepare('SELECT * FROM users WHERE id = ?')
    .get(userId) as
    | {
        id: string;
        name: string;
        email: string;
        phone: string;
        favorite_cuisine: FoodCategoryName;
        wallet_balance: number;
        last_daily_bonus_date: string | null;
        stats_json: string;
      }
    | undefined;
  if (!user) return null;

  const addressRows = db
    .prepare('SELECT * FROM addresses WHERE user_id = ?')
    .all(userId) as {
    id: string;
    label: string;
    line1: string;
    landmark: string;
    city: string;
    coord_x: number;
    coord_y: number;
  }[];

  const orderRows = db
    .prepare('SELECT payload_json FROM orders WHERE user_id = ? ORDER BY created_at DESC')
    .all(userId) as { payload_json: string }[];

  const txRows = db
    .prepare('SELECT id, type, amount, description, created_at FROM wallet_transactions WHERE user_id = ? ORDER BY created_at DESC LIMIT 50')
    .all(userId) as {
    id: string;
    type: 'credit' | 'debit';
    amount: number;
    description: string;
    created_at: string;
  }[];

  const achRows = db
    .prepare('SELECT achievement_id, unlocked_at FROM achievements WHERE user_id = ?')
    .all(userId) as { achievement_id: string; unlocked_at: string }[];

  const addresses: SavedAddress[] = addressRows.map((a) => ({
    id: a.id,
    label: a.label,
    line1: a.line1,
    landmark: a.landmark,
    city: a.city,
    coords: { x: a.coord_x, y: a.coord_y },
  }));

  const orders: OrderRecord[] = orderRows.map((r) => JSON.parse(r.payload_json));
  const unlockedAchievements: UnlockedAchievement[] = achRows.map((a) => ({
    id: a.achievement_id,
    unlockedAt: a.unlocked_at,
  }));
  const transactions: WalletTransaction[] = txRows.map((t) => ({
    id: t.id,
    type: t.type,
    amount: t.amount,
    description: t.description,
    createdAt: t.created_at,
  }));

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    favoriteCuisine: user.favorite_cuisine,
    isGuest: false,
    walletBalance: user.wallet_balance,
    lastDailyBonusDate: user.last_daily_bonus_date,
    addresses,
    stats: JSON.parse(user.stats_json) as UserStats,
    unlockedAchievements,
    orders,
    transactions,
  };
}

export function updateProfileDetails(
  userId: string,
  updates: { name: string; phone: string; favoriteCuisine: FoodCategoryName }
): UserProfile {
  db.prepare(
    'UPDATE users SET name = ?, phone = ?, favorite_cuisine = ? WHERE id = ?'
  ).run(updates.name.trim(), updates.phone.trim(), updates.favoriteCuisine, userId);
  const updated = getUserProfileById(userId);
  if (!updated) throw new Error('User not found.');
  return updated;
}

export function addSavedAddress(
  userId: string,
  addr: Omit<SavedAddress, 'id' | 'coords'>
): UserProfile {
  const id = `addr_${crypto.randomUUID()}`;
  const coordX = 390 + Math.floor(Math.random() * 110);
  const coordY = 200 + Math.floor(Math.random() * 120);
  db.prepare(
    `INSERT INTO addresses (id, user_id, label, line1, landmark, city, coord_x, coord_y)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(id, userId, addr.label.trim(), addr.line1.trim(), addr.landmark.trim(), addr.city.trim(), coordX, coordY);
  const updated = getUserProfileById(userId);
  if (!updated) throw new Error('User not found.');
  return updated;
}

export function deleteSavedAddress(userId: string, addressId: string): UserProfile {
  db.prepare('DELETE FROM addresses WHERE id = ? AND user_id = ?').run(addressId, userId);
  const updated = getUserProfileById(userId);
  if (!updated) throw new Error('User not found.');
  return updated;
}

export function claimDailyBonus(userId: string): {
  profile: UserProfile;
  claimed: boolean;
  message: string;
} {
  const profile = getUserProfileById(userId);
  if (!profile) throw new Error('User not found.');

  const today = new Date().toISOString().slice(0, 10);
  if (profile.lastDailyBonusDate === today) {
    return {
      profile,
      claimed: false,
      message: 'Daily bonus already claimed today. Come back tomorrow for more imaginary wealth!',
    };
  }

  const now = new Date().toISOString();
  const nextBalance = profile.walletBalance + DAILY_BONUS_CREDITS;
  db.prepare(
    'UPDATE users SET wallet_balance = ?, last_daily_bonus_date = ? WHERE id = ?'
  ).run(nextBalance, today, userId);

  db.prepare(
    `INSERT INTO wallet_transactions (id, user_id, type, amount, description, created_at)
     VALUES (?, ?, ?, ?, ?, ?)`
  ).run(
    `tx_${crypto.randomUUID()}`,
    userId,
    'credit',
    DAILY_BONUS_CREDITS,
    'Daily Daydreamer Bonus Credits',
    now
  );

  const updated = getUserProfileById(userId)!;
  return {
    profile: updated,
    claimed: true,
    message: `+${DAILY_BONUS_CREDITS} DOPOMOMO Credits added to your wallet!`,
  };
}

export function resetWalletCredits(userId: string): UserProfile {
  const now = new Date().toISOString();
  db.prepare('UPDATE users SET wallet_balance = ? WHERE id = ?').run(
    STARTING_CREDITS,
    userId
  );
  db.prepare(
    `INSERT INTO wallet_transactions (id, user_id, type, amount, description, created_at)
     VALUES (?, ?, ?, ?, ?, ?)`
  ).run(
    `tx_${crypto.randomUUID()}`,
    userId,
    'credit',
    STARTING_CREDITS,
    'Game Wallet Balance Reset to 5,000 Credits',
    now
  );
  return getUserProfileById(userId)!;
}

export function placeServerOrder(
  userId: string,
  payload: {
    restaurantId: string;
    items: {
      itemId: string;
      quantity: number;
      selectedCustomizations: { groupTitle: string; optionLabel: string; priceDelta: number }[];
    }[];
    couponCode?: string | null;
    paymentMethod: PaymentMethod;
    address: SavedAddress;
    deliveryInstructions: string;
  }
): {
  profile: UserProfile;
  order: OrderRecord;
  newlyUnlockedIds: string[];
} {
  const profile = getUserProfileById(userId);
  if (!profile) throw new Error('User not found.');

  const restaurant = getRestaurantById(payload.restaurantId);
  if (!restaurant) throw new Error('Restaurant not found.');
  if (!payload.items || payload.items.length === 0) {
    throw new Error('Your cart is empty.');
  }

  // Re-price every item authoritatively from catalog
  const verifiedItems: CartItem[] = payload.items.map((reqItem) => {
    const found = getMenuItemById(restaurant.id, reqItem.itemId);
    if (!found) {
      throw new Error(`Invalid menu item: ${reqItem.itemId}`);
    }
    const qty = Math.max(1, Math.min(50, Math.floor(reqItem.quantity)));
    const safeCustomizations = (reqItem.selectedCustomizations || []).map((c) => {
      // Match option priceDelta against catalog so client cannot tamper prices
      let verifiedDelta = 0;
      for (const grp of found.item.customizations) {
        const opt = grp.options.find((o) => o.label === c.optionLabel);
        if (opt) {
          verifiedDelta = opt.priceDelta;
          break;
        }
      }
      return {
        groupTitle: c.groupTitle,
        optionLabel: c.optionLabel,
        priceDelta: verifiedDelta,
      };
    });
    const unitPrice = calculateItemUnitPrice(found.item, safeCustomizations);
    return {
      cartItemId: `${found.item.id}-${crypto.randomUUID().slice(0, 6)}`,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      itemId: found.item.id,
      name: found.item.name,
      basePrice: found.item.price,
      unitPrice,
      quantity: qty,
      isVeg: found.item.isVeg,
      category: found.item.category,
      visualKey: found.item.visualKey,
      selectedCustomizations: safeCustomizations,
    };
  });

  const totals = calculateCartTotals(
    verifiedItems,
    restaurant.deliveryFee,
    payload.couponCode
  );

  if (payload.paymentMethod === 'wallet' && profile.walletBalance < totals.total) {
    throw new Error(
      `Insufficient DOPOMOMO Credits (need ₹${totals.total}, have ₹${profile.walletBalance}). Reset your wallet or pick another fictional method.`
    );
  }

  const now = new Date().toISOString();
  const orderId = `DPM-${Math.floor(100000 + Math.random() * 900000)}`;
  const partnerName =
    DELIVERY_PARTNERS[Math.floor(Math.random() * DELIVERY_PARTNERS.length)];
  const twistHeadline =
    TWIST_MESSAGES[Math.floor(Math.random() * TWIST_MESSAGES.length)];

  const order: OrderRecord = {
    id: orderId,
    restaurantId: restaurant.id,
    restaurantName: restaurant.name,
    items: verifiedItems,
    totals,
    paymentMethod: payload.paymentMethod,
    address: payload.address,
    deliveryInstructions: payload.deliveryInstructions || '',
    status: 'in_progress',
    currentStage: 'confirmed',
    createdAt: now,
    durationSeconds: 24,
    partnerName,
    twistHeadline,
  };

  let nextBalance = profile.walletBalance;
  if (payload.paymentMethod === 'wallet') {
    nextBalance = Math.max(0, profile.walletBalance - totals.total);
    db.prepare(
      `INSERT INTO wallet_transactions (id, user_id, type, amount, description, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).run(
      `tx_${crypto.randomUUID()}`,
      userId,
      'debit',
      totals.total,
      `Imaginary Order ${orderId} at ${restaurant.name}`,
      now
    );
  }

  const gamification = evaluateOrderGamification(
    profile.stats,
    profile.unlockedAchievements,
    order,
    now
  );

  if (gamification.bonusCreditsEarned > 0) {
    nextBalance += gamification.bonusCreditsEarned;
    db.prepare(
      `INSERT INTO wallet_transactions (id, user_id, type, amount, description, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).run(
      `tx_${crypto.randomUUID()}`,
      userId,
      'credit',
      gamification.bonusCreditsEarned,
      `Achievement Bonus (${gamification.newlyUnlocked.map((a) => a.title).join(', ')})`,
      now
    );
  }

  for (const ach of gamification.newlyUnlocked) {
    db.prepare(
      `INSERT OR IGNORE INTO achievements (user_id, achievement_id, unlocked_at)
       VALUES (?, ?, ?)`
    ).run(userId, ach.id, now);
  }

  db.prepare(
    'UPDATE users SET wallet_balance = ?, stats_json = ? WHERE id = ?'
  ).run(nextBalance, JSON.stringify(gamification.nextStats), userId);

  db.prepare(
    'INSERT INTO orders (id, user_id, payload_json, created_at) VALUES (?, ?, ?, ?)'
  ).run(orderId, userId, JSON.stringify(order), now);

  return {
    profile: getUserProfileById(userId)!,
    order,
    newlyUnlockedIds: gamification.newlyUnlocked.map((a) => a.id),
  };
}

export function completeServerOrder(userId: string, orderId: string): UserProfile {
  const row = db
    .prepare('SELECT payload_json FROM orders WHERE id = ? AND user_id = ?')
    .get(orderId, userId) as { payload_json: string } | undefined;
  if (row) {
    const order = JSON.parse(row.payload_json) as OrderRecord;
    order.status = 'completed';
    order.currentStage = 'delivered';
    order.completedAt = new Date().toISOString();
    db.prepare('UPDATE orders SET payload_json = ? WHERE id = ? AND user_id = ?').run(
      JSON.stringify(order),
      orderId,
      userId
    );
  }
  return getUserProfileById(userId)!;
}

export function requestPasswordResetCode(emailInput: string): {
  simulatedCode: string;
} {
  const email = emailInput.trim().toLowerCase();
  const user = db
    .prepare('SELECT id FROM users WHERE email = ?')
    .get(email) as { id: string } | undefined;
  if (!user) {
    throw new Error('No account found with that email address.');
  }
  const code = String(Math.floor(100000 + Math.random() * 900000));
  const codeHash = hashToken(code);
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();
  db.prepare(
    `INSERT INTO password_resets (email, code_hash, expires_at)
     VALUES (?, ?, ?)
     ON CONFLICT(email) DO UPDATE SET code_hash = excluded.code_hash, expires_at = excluded.expires_at`
  ).run(email, codeHash, expiresAt);
  return { simulatedCode: code };
}

export function resetPasswordWithCode(
  emailInput: string,
  code: string,
  newPassword: string
): void {
  const email = emailInput.trim().toLowerCase();
  const row = db
    .prepare('SELECT code_hash, expires_at FROM password_resets WHERE email = ?')
    .get(email) as { code_hash: string; expires_at: string } | undefined;
  if (!row) {
    throw new Error('No password reset requested for this email.');
  }
  if (new Date(row.expires_at).getTime() < Date.now()) {
    throw new Error('Reset code expired. Please request a new code.');
  }
  if (hashToken(code.trim()) !== row.code_hash) {
    throw new Error('Invalid reset code.');
  }
  const passwordHash = hashPassword(newPassword);
  db.prepare('UPDATE users SET password_hash = ? WHERE email = ?').run(
    passwordHash,
    email
  );
  db.prepare('DELETE FROM password_resets WHERE email = ?').run(email);
}
