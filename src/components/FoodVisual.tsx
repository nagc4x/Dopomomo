import React, { useState } from 'react';
import { HERO_IMAGE_URL } from '../shared/catalog';

export function DopomomoLogo({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0 drop-shadow-xs"
    >
      <defs>
        <linearGradient id="dopomomo-badge-bg" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#16A34A" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#dopomomo-badge-bg)" />
      {/* Delicate rising steam curls */}
      <path
        d="M15.8 9.2C14.8 7.7 16.4 6.5 15.6 5"
        stroke="#BBF7D0"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M24.2 9.2C23.2 7.7 24.8 6.5 24 5"
        stroke="#BBF7D0"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Plump steamed pleated momo body */}
      <path
        d="M20 10.6C21.5 10.6 22.3 12.1 24 13.2C28.6 15.6 31.8 19.3 31.8 23.8C31.8 27.9 27.3 30.2 20 30.2C12.7 30.2 8.2 27.9 8.2 23.8C8.2 19.3 11.4 15.6 16 13.2C17.7 12.1 18.5 10.6 20 10.6Z"
        fill="#FFFFFF"
      />
      {/* Radial momo pleats converging at the pinched top */}
      <path
        d="M20 12.2C20 16.4 20 20.6 20 24.8"
        stroke="#15803D"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <path
        d="M18.3 12.8C16.2 16.2 15 20.1 14.7 24.4"
        stroke="#15803D"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M21.7 12.8C23.8 16.2 25 20.1 25.3 24.4"
        stroke="#15803D"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M16.9 13.8C13.7 16.6 11.8 19.9 11.3 23.6"
        stroke="#15803D"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M23.1 13.8C26.3 16.6 28.2 19.9 28.7 23.6"
        stroke="#15803D"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Top twisted dough knot */}
      <ellipse cx="20" cy="11.8" rx="2.1" ry="1.15" fill="#DCFCE7" stroke="#15803D" strokeWidth="1" />
      {/* Steamer plate rim */}
      <path
        d="M11 32.8C15.2 34.4 24.8 34.4 29 32.8"
        stroke="#86EFAC"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function VegBadge({ isVeg }: { isVeg: boolean }) {
  const color = isVeg ? '#15803D' : '#DC2626';
  const label = isVeg ? 'Vegetarian item' : 'Non-vegetarian item';
  return (
    <span
      className="inline-flex items-center justify-center w-4 h-4 rounded-[3px] border shrink-0 bg-white"
      style={{ borderColor: color }}
      aria-label={label}
      title={label}
    >
      {isVeg ? (
        <span
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: color }}
        />
      ) : (
        <span
          className="w-0 h-0 border-l-[4px] border-r-[4px] border-b-[7px] border-l-transparent border-r-transparent"
          style={{ borderBottomColor: color }}
        />
      )}
    </span>
  );
}

export function FoodVisual({
  imageUrl,
  alt,
  className = '',
}: {
  imageUrl?: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const src = !failed && imageUrl ? imageUrl : HERO_IMAGE_URL;

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => {
        if (!failed) setFailed(true);
      }}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
