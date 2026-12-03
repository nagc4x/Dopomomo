import React, { useEffect } from 'react';
import { Award, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { DopomomoProvider, useDopomomo } from './context/DopomomoContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { FoodDetailModal } from './components/FoodDetailModal';
import { HomePage } from './pages/HomePage';
import { RestaurantsPage } from './pages/RestaurantsPage';
import { RestaurantDetailPage } from './pages/RestaurantDetailPage';
import { FoodDetailPage } from './pages/FoodDetailPage';
import { SearchResultsPage } from './pages/SearchResultsPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { TrackingPage } from './pages/TrackingPage';
import { DeliveryCompletionPage } from './pages/DeliveryCompletionPage';
import { ForgotPasswordPage, LoginPage, SignupPage } from './pages/AuthPages';
import { OrderHistoryPage, ProfilePage } from './pages/ProfileAndOrdersPages';
import { WalletPage } from './pages/WalletPage';
import {
  AchievementsPage,
  SettingsPage,
  StatisticsPage,
} from './pages/GamificationPages';

function AchievementBanner() {
  const { bannerAchievements, dismissBannerAchievements, navigate } =
    useDopomomo();

  useEffect(() => {
    if (bannerAchievements.length === 0) return;
    const timer = window.setTimeout(() => {
      dismissBannerAchievements();
    }, 5500);
    return () => window.clearTimeout(timer);
  }, [bannerAchievements, dismissBannerAchievements]);

  if (bannerAchievements.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        className="fixed bottom-5 right-5 z-50 max-w-sm bg-stone-900 text-white rounded-2xl border border-amber-400/40 shadow-2xl p-4 flex items-start gap-3"
        role="status"
      >
        <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0">
          <Award className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-mono font-bold text-amber-300">
            ACHIEVEMENT UNLOCKED
          </p>
          <p className="text-sm font-bold text-white mt-0.5">
            {bannerAchievements.map((a) => a.title).join(', ')}
          </p>
          <button
            type="button"
            onClick={() => {
              dismissBannerAchievements();
              navigate('/achievements');
            }}
            className="text-xs text-emerald-400 hover:underline mt-1 cursor-pointer"
          >
            View all achievements
          </button>
        </div>
        <button
          type="button"
          onClick={dismissBannerAchievements}
          aria-label="Dismiss achievement notification"
          className="text-stone-400 hover:text-white p-1 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}

function DopomomoRouter() {
  const { currentPath } = useDopomomo();
  const cleanPath = currentPath.split('?')[0].replace(/\/+$/, '') || '/';

  let page: React.ReactNode = <HomePage />;

  if (cleanPath === '/' || cleanPath === '') {
    page = <HomePage />;
  } else if (cleanPath === '/restaurants') {
    page = <RestaurantsPage />;
  } else if (cleanPath.startsWith('/restaurant/')) {
    const id = decodeURIComponent(cleanPath.slice('/restaurant/'.length));
    page = <RestaurantDetailPage restaurantId={id} />;
  } else if (cleanPath.startsWith('/food/')) {
    const parts = cleanPath.slice('/food/'.length).split('/');
    page = (
      <FoodDetailPage
        restaurantId={decodeURIComponent(parts[0] || '')}
        itemId={decodeURIComponent(parts[1] || '')}
      />
    );
  } else if (cleanPath === '/search') {
    page = <SearchResultsPage />;
  } else if (cleanPath === '/cart') {
    page = <CartPage />;
  } else if (cleanPath === '/checkout') {
    page = <CheckoutPage />;
  } else if (cleanPath.startsWith('/order-confirmed/')) {
    const id = decodeURIComponent(cleanPath.slice('/order-confirmed/'.length));
    page = <OrderConfirmationPage orderId={id} />;
  } else if (cleanPath.startsWith('/track/')) {
    const id = decodeURIComponent(cleanPath.slice('/track/'.length));
    page = <TrackingPage orderId={id} />;
  } else if (cleanPath.startsWith('/delivered/')) {
    const id = decodeURIComponent(cleanPath.slice('/delivered/'.length));
    page = <DeliveryCompletionPage orderId={id} />;
  } else if (cleanPath === '/login') {
    page = <LoginPage />;
  } else if (cleanPath === '/signup') {
    page = <SignupPage />;
  } else if (cleanPath === '/forgot-password') {
    page = <ForgotPasswordPage />;
  } else if (cleanPath === '/profile') {
    page = <ProfilePage />;
  } else if (cleanPath === '/orders') {
    page = <OrderHistoryPage />;
  } else if (cleanPath === '/wallet') {
    page = <WalletPage />;
  } else if (cleanPath === '/achievements') {
    page = <AchievementsPage />;
  } else if (cleanPath === '/stats') {
    page = <StatisticsPage />;
  } else if (cleanPath === '/settings') {
    page = <SettingsPage />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAF8] text-[#181411]">
      <Navbar />
      <main className="flex-1">{page}</main>
      <Footer />
      <CartDrawer />
      <FoodDetailModal />
      <AchievementBanner />
    </div>
  );
}

export default function App() {
  return (
    <DopomomoProvider>
      <DopomomoRouter />
    </DopomomoProvider>
  );
}
