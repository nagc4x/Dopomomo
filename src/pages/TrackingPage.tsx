import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, FastForward, Sparkles, Truck } from 'lucide-react';
import { useDopomomo } from '../context/DopomomoContext';
import { getRestaurantById } from '../shared/catalog';
import {
  getStageForProgress,
  TRACKING_STAGES,
  TWIST_MESSAGES,
} from '../shared/tracking';
import { SimulatedDeliveryMap } from '../components/SimulatedDeliveryMap';
import { soundEngine } from '../utils/sound';

export function TrackingPage({ orderId }: { orderId: string }) {
  const {
    getOrderById,
    navigate,
    pushNotification,
    completeOrderDelivery,
    soundSettings,
  } = useDopomomo();

  const order = getOrderById(orderId);
  const restaurant = order ? getRestaurantById(order.restaurantId) : undefined;

  const [progress, setProgress] = useState(0.02);
  const [speedMultiplier, setSpeedMultiplier] = useState<1 | 2 | 4>(
    soundSettings.trackingSpeed === 2 ? 2 : 1
  );
  const [twistIndex, setTwistIndex] = useState(0);
  const announcedStagesRef = useRef<Set<string>>(new Set(['confirmed']));
  const completedRef = useRef(false);

  useEffect(() => {
    if (!order) return;
    if (order.status === 'completed') {
      setProgress(1);
    }
  }, [order]);

  useEffect(() => {
    if (!order || order.status === 'completed') return;

    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 1) return 1;
        // Total duration ~22s at 1x
        const step = 0.0085 * speedMultiplier;
        return Math.min(1, prev + step);
      });
    }, 180);

    return () => window.clearInterval(interval);
  }, [order, speedMultiplier]);

  // Cycle live route updates during the second half of the trip
  useEffect(() => {
    if (progress < 0.45 || progress >= 1) return;
    const t = window.setInterval(() => {
      setTwistIndex((i) => (i + 1) % TWIST_MESSAGES.length);
    }, 3200);
    return () => window.clearInterval(t);
  }, [progress >= 0.45 && progress < 1]);

  const currentStage = useMemo(
    () => getStageForProgress(progress),
    [progress]
  );

  // Trigger stage sounds & notifications once per stage
  useEffect(() => {
    if (!order) return;
    if (!announcedStagesRef.current.has(currentStage.id)) {
      announcedStagesRef.current.add(currentStage.id);
      if (currentStage.id === 'assigned') {
        soundEngine.play('partnerAssigned');
        pushNotification(
          'Delivery Partner Assigned',
          `${order.partnerName} has arrived at ${order.restaurantName} for pickup.`,
          order.id
        );
      } else if (currentStage.id === 'preparing') {
        pushNotification(
          'Kitchen Preparing Your Order',
          `${order.restaurantName} is freshly cooking and packing your dishes.`,
          order.id
        );
      } else if (currentStage.id === 'on_the_way') {
        pushNotification(
          'Out for Delivery',
          TWIST_MESSAGES[0],
          order.id
        );
      } else if (currentStage.id === 'delivered' && !completedRef.current) {
        completedRef.current = true;
        soundEngine.play('delivered');
        pushNotification(
          'Order Delivered!',
          `${order.partnerName} delivered your meal from ${order.restaurantName}. Enjoy!`,
          order.id
        );
        completeOrderDelivery(order.id).then(() => {
          window.setTimeout(() => {
            navigate(`/delivered/${order.id}`);
          }, 900);
        });
      }
    }
  }, [currentStage.id, order, pushNotification, completeOrderDelivery, navigate]);

  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display font-bold text-2xl">
          Tracking session not found
        </h1>
        <button
          type="button"
          onClick={() => navigate('/orders')}
          className="px-5 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold cursor-pointer"
        >
          Go to Order History
        </button>
      </div>
    );
  }

  const etaMinutes = Math.max(0, Math.ceil((1 - progress) * 18));
  const activeTwist =
    progress >= 0.62
      ? TWIST_MESSAGES[twistIndex]
      : currentStage.subtitle;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header Status */}
      <div className="bg-white rounded-2xl border border-stone-200/80 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#15803D]">
            <span>ORDER {order.id}</span>
            <span aria-hidden="true">·</span>
            <span>{order.restaurantName}</span>
          </div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-stone-900">
            {currentStage.label}
          </h1>
          <p className="text-sm text-stone-600 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#16A34A] shrink-0" />
            <span>{activeTwist}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-stone-900 text-white text-center">
            <p className="text-[11px] text-stone-300">Live ETA</p>
            <p className="font-mono tabular-nums font-bold text-lg">
              {progress >= 1 ? '0 mins' : `${etaMinutes} mins`}
            </p>
          </div>

          <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl">
            {([1, 2, 4] as const).map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => setSpeedMultiplier(spd)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-semibold cursor-pointer ${
                  speedMultiplier === spd
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setProgress(1)}
            className="px-3.5 py-2 rounded-xl border border-stone-200 hover:bg-stone-50 text-xs font-semibold text-stone-700 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <FastForward className="w-3.5 h-3.5 text-[#15803D]" />
            <span>Fast-Forward Delivery</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Map Column */}
        <div className="lg:col-span-7 space-y-4">
          <SimulatedDeliveryMap
            restaurantName={order.restaurantName}
            restaurantCoords={restaurant?.mapCoords || { x: 120, y: 120 }}
            customerCoords={order.address.coords}
            customerLabel={order.address.label}
            progress={progress}
            partnerName={order.partnerName}
          />

          {/* Live Delivery Status Banner */}
          <div className="bg-emerald-50 border border-emerald-200/80 rounded-2xl p-4 flex items-center gap-3">
            <Truck className="w-5 h-5 text-[#15803D] shrink-0" />
            <div className="text-sm">
              <p className="font-semibold text-stone-900">
                Live Delivery Updates
              </p>
              <p className="text-stone-700 mt-0.5">{activeTwist}</p>
            </div>
          </div>
        </div>

        {/* Stages Timeline & Order Details */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-2xl border border-stone-200/80 p-5 space-y-4">
            <h2 className="font-display font-bold text-lg text-stone-900">
              Delivery Progress
            </h2>
            <ol className="space-y-3.5">
              {TRACKING_STAGES.map((stage, idx) => {
                const isDone = progress >= stage.progressThreshold;
                const isCurrent = currentStage.id === stage.id;
                return (
                  <li key={stage.id} className="flex items-start gap-3">
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                        isDone
                          ? 'bg-[#15803D] text-white'
                          : 'bg-stone-100 text-stone-400'
                      }`}
                    >
                      {isDone ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                    </span>
                    <div>
                      <p
                        className={`text-sm font-semibold ${
                          isCurrent
                            ? 'text-[#15803D]'
                            : isDone
                            ? 'text-stone-900'
                            : 'text-stone-400'
                        }`}
                      >
                        {stage.label}
                      </p>
                      <p className="text-xs text-stone-500 mt-0.5">
                        {stage.subtitle}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="bg-white rounded-2xl border border-stone-200/80 p-5 space-y-2 text-sm">
            <h3 className="font-display font-bold text-base text-stone-900">
              Order Items
            </h3>
            {order.items.map((item) => (
              <div key={item.cartItemId} className="flex justify-between text-stone-600">
                <span>
                  {item.quantity} × {item.name}
                </span>
                <span className="font-mono tabular-nums">
                  ₹{item.unitPrice * item.quantity}
                </span>
              </div>
            ))}
            <div className="pt-2 border-t border-stone-100 flex justify-between font-bold text-stone-900">
              <span>Total Paid</span>
              <span className="font-mono tabular-nums">₹{order.totals.total}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
