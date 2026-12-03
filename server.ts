import 'dotenv/config';
import express, { NextFunction, Request, Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import {
  addSavedAddress,
  authenticateUser,
  claimDailyBonus,
  completeServerOrder,
  createSession,
  createUserAccount,
  deleteSavedAddress,
  deleteSession,
  getUserBySessionToken,
  placeServerOrder,
  requestPasswordResetCode,
  resetPasswordWithCode,
  resetWalletCredits,
  updateProfileDetails,
} from './src/server/store.ts';
import { validateCoupon } from './src/shared/pricing.ts';
import { FoodCategoryName, UserProfile } from './src/shared/types.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SESSION_COOKIE = 'dopomomo_session';

interface AuthedRequest extends Request {
  user?: UserProfile;
  sessionToken?: string;
}

function parseCookies(header: string | undefined): Record<string, string> {
  if (!header) return {};
  const result: Record<string, string> = {};
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = decodeURIComponent(part.slice(idx + 1).trim());
    result[key] = val;
  }
  return result;
}

function isHttpsRequest(req: Request): boolean {
  return req.secure || req.headers['x-forwarded-proto'] === 'https';
}

function setSessionCookie(req: Request, res: Response, token: string) {
  const https = isHttpsRequest(req);
  res.cookie(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: https,
    sameSite: https ? 'none' : 'lax',
    ...(https ? { partitioned: true } : {}),
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
  });
}

function clearSessionCookie(req: Request, res: Response) {
  const https = isHttpsRequest(req);
  res.clearCookie(SESSION_COOKIE, {
    httpOnly: true,
    secure: https,
    sameSite: https ? 'none' : 'lax',
    ...(https ? { partitioned: true } : {}),
    path: '/',
  });
}

function verifyCsrf(req: Request, res: Response, next: NextFunction) {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
    return next();
  }
  const requestedWith = req.headers['x-requested-with'];
  const origin = req.headers.origin;
  const host = req.headers['x-forwarded-host'] || req.headers.host;

  if (requestedWith === 'dopomomo-client') {
    return next();
  }

  if (origin && host) {
    try {
      const originHost = new URL(origin).host;
      if (originHost === host) {
        return next();
      }
    } catch {
      // fall through
    }
  }

  return res.status(403).json({ error: 'Forbidden: Invalid request origin.' });
}

function requireAuth(req: AuthedRequest, res: Response, next: NextFunction) {
  const cookies = parseCookies(req.headers.cookie);
  const token = cookies[SESSION_COOKIE];
  if (!token) {
    return res.status(401).json({ error: 'Authentication required.' });
  }
  const user = getUserBySessionToken(token);
  if (!user) {
    return res.status(401).json({ error: 'Session expired or invalid.' });
  }
  req.user = user;
  req.sessionToken = token;
  next();
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));
  app.use('/api', verifyCsrf);

  // Health
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'dopomomo' });
  });

  // Auth routes
  app.get('/api/auth/me', (req: AuthedRequest, res) => {
    const cookies = parseCookies(req.headers.cookie);
    const token = cookies[SESSION_COOKIE];
    if (!token) {
      return res.json({ user: null });
    }
    const user = getUserBySessionToken(token);
    return res.json({ user });
  });

  app.post('/api/auth/signup', (req, res) => {
    try {
      const { name, email, password } = req.body || {};
      if (typeof name !== 'string' || name.trim().length < 2) {
        return res.status(400).json({ error: 'Please enter a valid name (at least 2 characters).' });
      }
      if (typeof email !== 'string' || !email.includes('@')) {
        return res.status(400).json({ error: 'Please enter a valid email address.' });
      }
      if (typeof password !== 'string' || password.length < 6) {
        return res.status(400).json({ error: 'Password must be at least 6 characters.' });
      }
      const user = createUserAccount({ name, email, password });
      const token = createSession(user.id);
      setSessionCookie(req, res, token);
      return res.status(201).json({ user });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Signup failed.';
      return res.status(400).json({ error: message });
    }
  });

  app.post('/api/auth/login', (req, res) => {
    try {
      const { email, password } = req.body || {};
      if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
        return res.status(400).json({ error: 'Email and password are required.' });
      }
      const user = authenticateUser(email, password);
      if (!user) {
        return res.status(401).json({ error: 'Invalid email or password.' });
      }
      const token = createSession(user.id);
      setSessionCookie(req, res, token);
      return res.json({ user });
    } catch {
      return res.status(500).json({ error: 'Login failed.' });
    }
  });

  app.post('/api/auth/logout', (req, res) => {
    const cookies = parseCookies(req.headers.cookie);
    if (cookies[SESSION_COOKIE]) {
      deleteSession(cookies[SESSION_COOKIE]);
    }
    clearSessionCookie(req, res);
    return res.json({ ok: true });
  });

  app.post('/api/auth/forgot-password', (req, res) => {
    try {
      const { email } = req.body || {};
      if (typeof email !== 'string' || !email.includes('@')) {
        return res.status(400).json({ error: 'Please enter a valid email address.' });
      }
      const { simulatedCode } = requestPasswordResetCode(email);
      return res.json({
        message: 'Simulated verification code generated for your DOPOMOMO account.',
        simulatedCode,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Could not start password reset.';
      return res.status(400).json({ error: message });
    }
  });

  app.post('/api/auth/reset-password', (req, res) => {
    try {
      const { email, code, newPassword } = req.body || {};
      if (typeof email !== 'string' || typeof code !== 'string' || typeof newPassword !== 'string') {
        return res.status(400).json({ error: 'All fields are required.' });
      }
      if (newPassword.length < 6) {
        return res.status(400).json({ error: 'New password must be at least 6 characters.' });
      }
      resetPasswordWithCode(email, code, newPassword);
      return res.json({ message: 'Password updated! You can now log in.' });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Could not reset password.';
      return res.status(400).json({ error: message });
    }
  });

  // Coupons validation endpoint
  app.post('/api/coupons/validate', (req, res) => {
    const { code, subtotal } = req.body || {};
    const result = validateCoupon(String(code || ''), Number(subtotal || 0));
    if (!result.valid) {
      return res.status(400).json({ valid: false, error: result.reason });
    }
    return res.json({ valid: true, coupon: result.coupon });
  });

  // Profile & Addresses
  app.patch('/api/profile', requireAuth, (req: AuthedRequest, res) => {
    try {
      const { name, phone, favoriteCuisine } = req.body || {};
      if (typeof name !== 'string' || name.trim().length < 2) {
        return res.status(400).json({ error: 'Name must be at least 2 characters.' });
      }
      const user = updateProfileDetails(req.user!.id, {
        name,
        phone: String(phone || ''),
        favoriteCuisine: (favoriteCuisine || 'Pizza') as FoodCategoryName,
      });
      return res.json({ user });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Profile update failed.';
      return res.status(400).json({ error: message });
    }
  });

  app.post('/api/addresses', requireAuth, (req: AuthedRequest, res) => {
    try {
      const { label, line1, landmark, city } = req.body || {};
      if (!label || !line1 || !city) {
        return res.status(400).json({ error: 'Label, street line, and city are required.' });
      }
      const user = addSavedAddress(req.user!.id, {
        label: String(label),
        line1: String(line1),
        landmark: String(landmark || ''),
        city: String(city),
      });
      return res.json({ user });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Could not add address.';
      return res.status(400).json({ error: message });
    }
  });

  app.delete('/api/addresses/:id', requireAuth, (req: AuthedRequest, res) => {
    const user = deleteSavedAddress(req.user!.id, req.params.id);
    return res.json({ user });
  });

  // Wallet
  app.post('/api/wallet/daily-bonus', requireAuth, (req: AuthedRequest, res) => {
    const result = claimDailyBonus(req.user!.id);
    return res.json(result);
  });

  app.post('/api/wallet/reset', requireAuth, (req: AuthedRequest, res) => {
    const user = resetWalletCredits(req.user!.id);
    return res.json({ user });
  });

  // Orders
  app.post('/api/orders', requireAuth, (req: AuthedRequest, res) => {
    try {
      const result = placeServerOrder(req.user!.id, req.body);
      return res.status(201).json({
        user: result.profile,
        order: result.order,
        newlyUnlockedIds: result.newlyUnlockedIds,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Order failed.';
      return res.status(400).json({ error: message });
    }
  });

  app.post('/api/orders/:id/complete', requireAuth, (req: AuthedRequest, res) => {
    const user = completeServerOrder(req.user!.id, req.params.id);
    return res.json({ user });
  });

  // Vite / Static
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`DOPOMOMO server listening on http://localhost:${port}`);
  });
}

startServer();
