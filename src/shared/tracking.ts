import { OrderStageId } from './types';

export interface TrackingStageConfig {
  id: OrderStageId;
  label: string;
  subtitle: string;
  progressThreshold: number; // 0..1
}

export const TRACKING_STAGES: TrackingStageConfig[] = [
  {
    id: 'confirmed',
    label: 'Order Confirmed',
    subtitle: 'The restaurant has received and accepted your order.',
    progressThreshold: 0.0,
  },
  {
    id: 'preparing',
    label: 'Preparing Your Food',
    subtitle: 'Chefs are freshly cooking and plating your dishes.',
    progressThreshold: 0.16,
  },
  {
    id: 'packed',
    label: 'Order Packed & Sealed',
    subtitle: 'Tamper-evident sealed and kept hot in an insulated bag.',
    progressThreshold: 0.34,
  },
  {
    id: 'assigned',
    label: 'Delivery Partner Assigned',
    subtitle: 'Your delivery partner has arrived at the restaurant for pickup.',
    progressThreshold: 0.48,
  },
  {
    id: 'picked_up',
    label: 'Order Picked Up',
    subtitle: 'Your partner has picked up your order and is heading your way.',
    progressThreshold: 0.62,
  },
  {
    id: 'on_the_way',
    label: 'Out for Delivery',
    subtitle: 'Navigating neighborhood streets toward your doorstep.',
    progressThreshold: 0.78,
  },
  {
    id: 'delivered',
    label: 'Order Delivered',
    subtitle: 'Delivered fresh to your doorstep. Enjoy your meal!',
    progressThreshold: 1.0,
  },
];

export const TWIST_MESSAGES: string[] = [
  'Taking the express lane via 100 Feet Road to reach faster.',
  'Cleared the main signal and heading straight toward your block.',
  'Food is packed hot in an insulated thermal carrier.',
  'Turning onto your street — arriving in just a moment.',
  'Almost at your gate! Get ready to dig in.',
  'Approaching your delivery drop point right on schedule.',
];

export const DELIVERY_PARTNERS = [
  'Roshan K. · 4.9 ★',
  'Meera S. · 4.9 ★',
  'Vikram D. · 4.8 ★',
  'Ananya P. · 4.9 ★',
  'Kabir M. · 4.8 ★',
];

export interface RoutePoint {
  x: number;
  y: number;
}

export function buildSimulatedRoute(
  start: RoutePoint,
  end: RoutePoint
): RoutePoint[] {
  const midX = (start.x + end.x) / 2;
  const midY = (start.y + end.y) / 2;
  const spanX = end.x - start.x;

  return [
    start,
    { x: start.x + spanX * 0.25, y: start.y },
    { x: start.x + spanX * 0.25, y: midY - 22 },
    { x: midX + 20, y: midY - 42 },
    { x: midX + 68, y: midY - 10 },
    { x: midX + 52, y: midY + 34 },
    { x: end.x - spanX * 0.16, y: end.y },
    end,
  ];
}

export function interpolateRoutePoint(
  route: RoutePoint[],
  progress: number
): RoutePoint {
  if (route.length === 0) return { x: 0, y: 0 };
  if (route.length === 1 || progress <= 0) return route[0];
  if (progress >= 1) return route[route.length - 1];

  const segmentLengths: number[] = [];
  let totalLength = 0;

  for (let i = 0; i < route.length - 1; i++) {
    const dx = route[i + 1].x - route[i].x;
    const dy = route[i + 1].y - route[i].y;
    const len = Math.hypot(dx, dy);
    segmentLengths.push(len);
    totalLength += len;
  }

  if (totalLength === 0) return route[0];

  let targetDist = progress * totalLength;
  for (let i = 0; i < segmentLengths.length; i++) {
    const segLen = segmentLengths[i];
    if (targetDist <= segLen || i === segmentLengths.length - 1) {
      const t = segLen === 0 ? 0 : Math.min(1, Math.max(0, targetDist / segLen));
      return {
        x: route[i].x + (route[i + 1].x - route[i].x) * t,
        y: route[i].y + (route[i + 1].y - route[i].y) * t,
      };
    }
    targetDist -= segLen;
  }

  return route[route.length - 1];
}

export function getStageForProgress(progress: number): TrackingStageConfig {
  let current = TRACKING_STAGES[0];
  for (const stage of TRACKING_STAGES) {
    if (progress >= stage.progressThreshold) {
      current = stage;
    }
  }
  return current;
}
