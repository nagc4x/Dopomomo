import React, { useState } from 'react';
import { ArrowRight, KeyRound, Lock, Mail, User } from 'lucide-react';
import { useDopomomo } from '../context/DopomomoContext';
import { api } from '../utils/api';

export function LoginPage() {
  const { login, navigate } = useDopomomo();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(email, password);
      navigate('/profile');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl border border-stone-200/80 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="space-y-1">
          <h1 className="font-display font-extrabold text-3xl text-stone-900">
            Welcome Back
          </h1>
          <p className="text-sm text-stone-500">
            Sign in to access your saved addresses, orders, wallet, and rewards.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="login-email"
              className="block text-xs font-semibold text-stone-700 mb-1"
            >
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@example.com"
                className="w-full h-11 pl-10 pr-3 rounded-xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:border-[#15803D]"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label
                htmlFor="login-password"
                className="block text-xs font-semibold text-stone-700"
              >
                Password
              </label>
              <button
                type="button"
                onClick={() => navigate('/forgot-password')}
                className="text-xs font-semibold text-[#15803D] hover:underline cursor-pointer"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="login-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full h-11 pl-10 pr-3 rounded-xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:border-[#15803D]"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-xl p-3">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-11 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{loading ? 'Signing in...' : 'Log In'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-4 border-t border-stone-100 space-y-3 text-center">
          <p className="text-sm text-stone-600">
            New to DOPOMOMO?{' '}
            <button
              type="button"
              onClick={() => navigate('/signup')}
              className="font-semibold text-[#15803D] hover:underline cursor-pointer"
            >
              Create Account (₹10,000 Wallet Balance)
            </button>
          </p>
          <button
            type="button"
            onClick={() => navigate('/restaurants')}
            className="w-full h-10 rounded-xl border border-stone-200 hover:bg-stone-50 text-xs font-semibold text-stone-700 cursor-pointer"
          >
            Continue in Guest Mode
          </button>
        </div>
      </div>
    </div>
  );
}

export function SignupPage() {
  const { signup, navigate } = useDopomomo();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await signup(name, email, password);
      navigate('/profile');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Signup failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl border border-stone-200/80 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="space-y-1">
          <h1 className="font-display font-extrabold text-3xl text-stone-900">
            Create Account
          </h1>
          <p className="text-sm text-stone-500">
            Start with ₹10,000 in your DOPOMOMO Wallet ready to order.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="signup-name"
              className="block text-xs font-semibold text-stone-700 mb-1"
            >
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="signup-name"
                type="text"
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aarav Sharma"
                className="w-full h-11 pl-10 pr-3 rounded-xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:border-[#15803D]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="signup-email"
              className="block text-xs font-semibold text-stone-700 mb-1"
            >
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="signup-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@example.com"
                className="w-full h-11 pl-10 pr-3 rounded-xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:border-[#15803D]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="signup-password"
              className="block text-xs font-semibold text-stone-700 mb-1"
            >
              Password (6+ characters)
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="signup-password"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="w-full h-11 pl-10 pr-3 rounded-xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:border-[#15803D]"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-xl p-3">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-11 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{loading ? 'Creating Account...' : 'Sign Up · ₹10,000 Wallet'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-4 border-t border-stone-100 text-center">
          <p className="text-sm text-stone-600">
            Already have an account?{' '}
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="font-semibold text-[#15803D] hover:underline cursor-pointer"
            >
              Log In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export function ForgotPasswordPage() {
  const { navigate } = useDopomomo();
  const [email, setEmail] = useState('');
  const [step, setStep] = useState<'request' | 'reset'>('request');
  const [verificationCode, setVerificationCode] = useState<string | null>(null);
  const [codeInput, setCodeInput] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleRequestCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await api.forgotPassword(email);
      setVerificationCode(res.simulatedCode);
      setCodeInput(res.simulatedCode);
      setStep('reset');
      setMessage(res.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Request failed.');
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await api.resetPassword({
        email,
        code: codeInput,
        newPassword,
      });
      setMessage(res.message);
      setTimeout(() => navigate('/login'), 1200);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Reset failed.');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl border border-stone-200/80 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="space-y-1">
          <h1 className="font-display font-extrabold text-2xl text-stone-900">
            Reset Password
          </h1>
          <p className="text-sm text-stone-500">
            Account recovery for your DOPOMOMO profile.
          </p>
        </div>

        {step === 'request' ? (
          <form onSubmit={handleRequestCode} className="space-y-4">
            <div>
              <label
                htmlFor="forgot-email"
                className="block text-xs font-semibold text-stone-700 mb-1"
              >
                Account Email
              </label>
              <input
                id="forgot-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@example.com"
                className="w-full h-11 px-3 rounded-xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:border-[#15803D]"
              />
            </div>
            {error && <p className="text-xs font-semibold text-red-600">{error}</p>}
            <button
              type="submit"
              className="w-full h-11 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-sm cursor-pointer"
            >
              Send Verification Code
            </button>
          </form>
        ) : (
          <form onSubmit={handleReset} className="space-y-4">
            {verificationCode && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
                Verification Code:{' '}
                <span className="font-mono font-bold">{verificationCode}</span>
              </div>
            )}
            <div>
              <label
                htmlFor="reset-code"
                className="block text-xs font-semibold text-stone-700 mb-1"
              >
                6-Digit Code
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="reset-code"
                  type="text"
                  required
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value)}
                  className="w-full h-11 pl-10 pr-3 rounded-xl bg-stone-50 border border-stone-200 text-sm font-mono focus:outline-none focus:border-[#15803D]"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="reset-new-pw"
                className="block text-xs font-semibold text-stone-700 mb-1"
              >
                New Password
              </label>
              <input
                id="reset-new-pw"
                type="password"
                required
                minLength={6}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full h-11 px-3 rounded-xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:border-[#15803D]"
              />
            </div>
            {message && (
              <p className="text-xs font-semibold text-emerald-700">{message}</p>
            )}
            {error && <p className="text-xs font-semibold text-red-600">{error}</p>}
            <button
              type="submit"
              className="w-full h-11 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-sm cursor-pointer"
            >
              Update Password
            </button>
          </form>
        )}

        <button
          type="button"
          onClick={() => navigate('/login')}
          className="text-xs font-semibold text-stone-500 hover:text-stone-900 cursor-pointer"
        >
          Back to Login
        </button>
      </div>
    </div>
  );
}
