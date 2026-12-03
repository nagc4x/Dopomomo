import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useDopomomo } from '../context/DopomomoContext';
import { getMenuItemById } from '../shared/catalog';
import { FoodCustomizationContent } from '../components/FoodDetailModal';

export function FoodDetailPage({
  restaurantId,
  itemId,
}: {
  restaurantId: string;
  itemId: string;
}) {
  const { navigate } = useDopomomo();
  const found = getMenuItemById(restaurantId, itemId);

  if (!found) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display font-bold text-2xl">Dish not found</h1>
        <button
          type="button"
          onClick={() => navigate('/restaurants')}
          className="px-4 py-2 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold cursor-pointer"
        >
          Browse Restaurants
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <button
        type="button"
        onClick={() => navigate(`/restaurant/${found.restaurant.id}`)}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-600 hover:text-stone-900 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to {found.restaurant.name}</span>
      </button>

      <div className="bg-white rounded-2xl border border-stone-200/80 p-6 sm:p-8 shadow-sm">
        <FoodCustomizationContent
          restaurant={found.restaurant}
          item={found.item}
        />
      </div>
    </div>
  );
}
