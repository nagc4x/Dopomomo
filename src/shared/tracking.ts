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
    subtitle: 'The restaurant has acknowledged your craving.',
    progressThreshold: 0.0,
  },
  {
    id: 'preparing',
    label: 'Restaurant is Preparing Your Food',
    subtitle: 'Chefs are passionately imagining fresh ingredients.',
    progressThreshold: 0.16,
  },
  {
    id: 'packed',
    label: 'Your Food is Packed',
    subtitle: 'Sealed in an insulated box of pure culinary optimism.',
    progressThreshold: 0.34,
  },
  {
    id: 'assigned',
    label: 'Delivery Partner Assigned',
    subtitle: 'A dedicated daydream courier has accepted the mission.',
    progressThreshold: 0.48,
  },
  {
    id: 'picked_up',
    label: 'Order Picked Up',
    subtitle: 'Your partner has left the kitchen and entered traffic.',
    progressThreshold: 0.62,
  },
  {
    id: 'on_the_way',
    label: 'Your Order is On The Way',
    subtitle: 'Taking an unexpected scenic detour near your block.',
    progressThreshold: 0.78,
  },
  {
    id: 'delivered',
    label: 'DELIVERY COMPLETED',
    subtitle: 'Congratulations! You successfully received absolutely nothing.',
    progressThreshold: 1.0,
  },
];

export const TWIST_MESSAGES: string[] = [
  'Your delivery partner is taking a mysterious shortcut.',
  'Your food has entered another dimension.',
  'The restaurant is still thinking about your order.',
  'Your delivery partner is experiencing philosophical difficulties.',
  'Your food is almost there. Probably.',
  'Your order has achieved enlightenment.',
];

export const DELIVERY_PARTNERS = [
  'Roshan K. (Quantum Scooter)',
  'Meera S. (Astral Express)',
  'Vikram D. (Zero-Calorie Courier)',
  'Ananya P. (Daydream Fleet)',
  'Kabir M. (Imaginary Turbo)',
];

export interface RoutePoint {
  x: number;
  y: number;
}

/**
 * Generates a realistic multi-turn city route with a hilarious detour loop
 * right before the final stretch.
 */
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
    // Scenic detour arc around Quantum Roundabout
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
