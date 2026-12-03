import React, { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { useDopomomo } from '../context/DopomomoContext';
import { calculateItemUnitPrice } from '../shared/pricing';
import { MenuItem, Restaurant } from '../shared/types';
import { FoodVisual, VegBadge } from './FoodVisual';

export function FoodCustomizationContent({
  restaurant,
  item,
  onClose,
}: {
  restaurant: Restaurant;
  item: MenuItem;
  onClose?: () => void;
}) {
  const { addToCart, navigate } = useDopomomo();
  const [quantity, setQuantity] = useState(1);
  const [selectedSingle, setSelectedSingle] = useState<Record<string, string>>({});
  const [selectedMulti, setSelectedMulti] = useState<Record<string, string[]>>({});
  const [conflictRestaurant, setConflictRestaurant] = useState<string | null>(null);

  useEffect(() => {
    const initSingle: Record<string, string> = {};
    for (const grp of item.customizations) {
      if (!grp.multiSelect && grp.options.length > 0) {
        initSingle[grp.id] = grp.options[0].id;
      }
    }
    setSelectedSingle(initSingle);
    setSelectedMulti({});
    setQuantity(1);
    setConflictRestaurant(null);
  }, [item]);

  const selectedList = item.customizations.flatMap((grp) => {
    if (!grp.multiSelect) {
      const optId = selectedSingle[grp.id];
      const opt = grp.options.find((o) => o.id === optId);
      return opt
        ? [{ groupTitle: grp.title, optionLabel: opt.label, priceDelta: opt.priceDelta }]
        : [];
    }
    const ids = selectedMulti[grp.id] || [];
    return grp.options
      .filter((o) => ids.includes(o.id))
      .map((opt) => ({
        groupTitle: grp.title,
        optionLabel: opt.label,
        priceDelta: opt.priceDelta,
      }));
  });

  const unitPrice = calculateItemUnitPrice(item, selectedList);
  const totalPrice = unitPrice * quantity;

  const toggleMulti = (groupId: string, optionId: string) => {
    setSelectedMulti((prev) => {
      const current = prev[groupId] || [];
      return {
        ...prev,
        [groupId]: current.includes(optionId)
          ? current.filter((id) => id !== optionId)
          : [...current, optionId],
      };
    });
  };

  const handleAdd = (replace = false) => {
    const res = addToCart(restaurant, item, selectedList, quantity, replace);
    if (res.status === 'conflict') {
      setConflictRestaurant(res.existingRestaurantName || 'another restaurant');
      return;
    }
    if (onClose) onClose();
  };

  return (
    <div className="space-y-5">
      <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-stone-100">
        <FoodVisual visualKey={item.visualKey} alt={item.name} />
      </div>

      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <VegBadge isVeg={item.isVeg} />
            <span className="text-xs text-stone-500">
              {item.category} · {item.prepMinutes} mins imaginary prep
            </span>
          </div>
          {item.isBestseller && (
            <span className="text-xs font-semibold text-[#FF4B1F]">
              Bestseller
            </span>
          )}
        </div>
        <h3 className="font-display font-bold text-2xl text-stone-900 mt-1.5">
          {item.name}
        </h3>
        <p className="text-sm text-stone-600 mt-1 leading-relaxed">
          {item.description}
        </p>
        <p className="text-xs text-stone-400 mt-1.5">
          0 real calories · Guaranteed 100% imaginary satisfaction
        </p>
      </div>

      <div className="space-y-4">
        {item.customizations.map((grp) => (
          <div
            key={grp.id}
            className="bg-stone-50 rounded-xl p-3.5 border border-stone-200/70"
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-semibold text-stone-900">
                {grp.title}
              </h4>
              <span className="text-xs text-stone-500">
                {grp.required ? 'Required' : 'Optional'}
              </span>
            </div>
            <div className="space-y-1.5">
              {grp.options.map((opt) => {
                const isChecked = grp.multiSelect
                  ? (selectedMulti[grp.id] || []).includes(opt.id)
                  : selectedSingle[grp.id] === opt.id;
                return (
                  <label
                    key={opt.id}
                    className="flex items-center justify-between py-1.5 px-2 rounded-lg hover:bg-white cursor-pointer text-sm"
                  >
                    <span className="flex items-center gap-2.5 text-stone-800">
                      <input
                        type={grp.multiSelect ? 'checkbox' : 'radio'}
                        name={`custom-${grp.id}`}
                        checked={isChecked}
                        onChange={() => {
                          if (grp.multiSelect) {
                            toggleMulti(grp.id, opt.id);
                          } else {
                            setSelectedSingle((prev) => ({
                              ...prev,
                              [grp.id]: opt.id,
                            }));
                          }
                        }}
                        className="accent-[#FF4B1F] w-4 h-4"
                      />
                      <span>{opt.label}</span>
                    </span>
                    <span className="text-xs font-mono tabular-nums text-stone-600">
                      {opt.priceDelta > 0 ? `+₹${opt.priceDelta}` : 'Free'}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {conflictRestaurant && (
        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-sm space-y-2">
          <p className="font-semibold text-amber-900">
            Replace items from {conflictRestaurant}?
          </p>
          <p className="text-xs text-amber-800">
            Your cart currently has items from {conflictRestaurant}. Would you like to clear it and add from {restaurant.name}?
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => handleAdd(true)}
              className="px-3.5 py-1.5 rounded-lg bg-[#FF4B1F] text-white text-xs font-semibold cursor-pointer"
            >
              Yes, Replace Cart
            </button>
            <button
              type="button"
              onClick={() => setConflictRestaurant(null)}
              className="px-3.5 py-1.5 rounded-lg bg-white border border-amber-300 text-amber-900 text-xs font-semibold cursor-pointer"
            >
              Keep Existing
            </button>
          </div>
        </div>
      )}

      <div className="flex items-center gap-3 pt-2 border-t border-stone-200">
        <div className="inline-flex items-center border border-stone-200 rounded-xl bg-white h-11">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="w-10 h-full inline-flex items-center justify-center text-stone-700 hover:text-[#FF4B1F] cursor-pointer"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="px-3 font-mono tabular-nums font-bold text-sm">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            aria-label="Increase quantity"
            className="w-10 h-full inline-flex items-center justify-center text-stone-700 hover:text-[#FF4B1F] cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => handleAdd(false)}
          className="flex-1 h-11 rounded-xl bg-[#FF4B1F] hover:bg-[#E63B11] text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Add to Cart</span>
          <span className="font-mono tabular-nums">· ₹{totalPrice}</span>
        </button>
      </div>

      {onClose && (
        <div className="text-center">
          <button
            type="button"
            onClick={() => {
              onClose();
              navigate(`/food/${restaurant.id}/${item.id}`);
            }}
            className="text-xs font-medium text-stone-500 hover:text-[#FF4B1F] underline cursor-pointer"
          >
            Open full dish page
          </button>
        </div>
      )}
    </div>
  );
}

export function FoodDetailModal() {
  const { activeFoodModal, setActiveFoodModal } = useDopomomo();
  if (!activeFoodModal) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={`Customize ${activeFoodModal.item.name}`}
    >
      <div
        className="fixed inset-0"
        onClick={() => setActiveFoodModal(null)}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-stone-200 p-5 sm:p-6">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-stone-100">
          <span className="text-xs font-semibold text-stone-500">
            {activeFoodModal.restaurant.name}
          </span>
          <button
            type="button"
            onClick={() => setActiveFoodModal(null)}
            aria-label="Close customization modal"
            className="w-8 h-8 rounded-lg hover:bg-stone-100 inline-flex items-center justify-center text-stone-600 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <FoodCustomizationContent
          restaurant={activeFoodModal.restaurant}
          item={activeFoodModal.item}
          onClose={() => setActiveFoodModal(null)}
        />
      </div>
    </div>
  );
}
