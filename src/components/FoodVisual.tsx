import React, { useState } from 'react';
import { GENERATED_IMAGE_URLS } from '../shared/catalog';
import { VisualKey } from '../shared/types';

export function DopomomoLogo({ size = 34 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="40" height="40" rx="11" fill="#FF4B1F" />
      {/* Cloche dome */}
      <path
        d="M9 24.5C9 18.4249 13.9249 13.5 20 13.5C26.0751 13.5 31 18.4249 31 24.5H9Z"
        fill="#FFFBF7"
      />
      {/* Cloche knob */}
      <circle cx="20" cy="10.8" r="2.2" fill="#FFD166" />
      {/* Serving tray */}
      <rect x="7" y="26.5" width="26" height="3" rx="1.5" fill="#FFFBF7" />
      {/* Playful winking smile on cloche */}
      <circle cx="16" cy="20.2" r="1.3" fill="#181411" />
      <circle cx="24" cy="20.2" r="1.3" fill="#181411" />
      <path
        d="M17.5 22.3C18.3 23.3 21.7 23.3 22.5 22.3"
        stroke="#FF4B1F"
        strokeWidth="1.6"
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

const ART_THEMES: Record<
  Exclude<
    VisualKey,
    | 'photo_hero'
    | 'photo_pizza'
    | 'photo_burger'
    | 'photo_biryani'
    | 'photo_asian'
    | 'photo_dessert'
  >,
  { bg: string; accent: string; plate: string; label: string }
> = {
  art_dosa: { bg: 'from-amber-100 to-orange-100', accent: '#D97706', plate: '#FEF3C7', label: 'South Indian' },
  art_tandoor: { bg: 'from-red-100 to-orange-100', accent: '#DC2626', plate: '#FEE2E2', label: 'Tandoor' },
  art_chai: { bg: 'from-orange-100 to-amber-50', accent: '#9A3412', plate: '#FFEDD5', label: 'Chai & Brew' },
  art_taco: { bg: 'from-yellow-100 to-orange-100', accent: '#EA580C', plate: '#FEF9C3', label: 'Tacos' },
  art_sandwich: { bg: 'from-emerald-50 to-amber-100', accent: '#059669', plate: '#ECFDF5', label: 'Artisan Club' },
  art_milkshake: { bg: 'from-rose-100 to-amber-50', accent: '#E11D48', plate: '#FFE4E6', label: 'Thickshake' },
  art_icecream: { bg: 'from-sky-100 to-rose-50', accent: '#0284C7', plate: '#E0F2FE', label: 'Gelato' },
  art_pancake: { bg: 'from-amber-100 to-yellow-50', accent: '#B45309', plate: '#FEF3C7', label: 'Pancakes' },
  art_shawarma: { bg: 'from-orange-100 to-rose-50', accent: '#C2410C', plate: '#FFEDD5', label: 'Wraps' },
  art_streetfood: { bg: 'from-amber-100 to-red-100', accent: '#E11D48', plate: '#FEF3C7', label: 'Street Chaat' },
  art_pasta: { bg: 'from-yellow-100 to-red-50', accent: '#DC2626', plate: '#FEF9C3', label: 'Pasta' },
  art_fries: { bg: 'from-amber-100 to-orange-100', accent: '#EA580C', plate: '#FEF3C7', label: 'Crispy Fries' },
};

function DishSvgArt({ visualKey }: { visualKey: keyof typeof ART_THEMES }) {
  const theme = ART_THEMES[visualKey];

  return (
    <div
      className={`w-full h-full bg-gradient-to-br ${theme.bg} flex items-center justify-center relative overflow-hidden`}
    >
      <svg
        viewBox="0 0 240 180"
        className="w-full h-full"
        aria-hidden="true"
      >
        {/* Subtle table shadow */}
        <ellipse cx="120" cy="144" rx="78" ry="16" fill="rgba(24,20,17,0.08)" />
        {/* Ceramic Plate */}
        <ellipse cx="120" cy="108" rx="74" ry="44" fill="#FFFFFF" stroke="#E7E0D8" strokeWidth="2" />
        <ellipse cx="120" cy="108" rx="56" ry="32" fill={theme.plate} />

        {visualKey === 'art_dosa' && (
          <>
            {/* Crisp rolled golden dosa */}
            <path d="M55 112 L185 88 L176 122 L62 126 Z" fill="#D97706" />
            <path d="M58 110 L182 88 L174 108 L64 118 Z" fill="#F59E0B" />
            <circle cx="88" cy="126" r="14" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
            <circle cx="88" cy="126" r="10" fill="#FEF3C7" />
            <circle cx="152" cy="126" r="14" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
            <circle cx="152" cy="126" r="10" fill="#EA580C" />
          </>
        )}

        {visualKey === 'art_tandoor' && (
          <>
            {/* Copper bowl with butter chicken & naan */}
            <ellipse cx="110" cy="104" rx="34" ry="22" fill="#B45309" />
            <ellipse cx="110" cy="98" rx="30" ry="17" fill="#EA580C" />
            <path d="M96 97 Q110 90 124 98" stroke="#FEF3C7" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M132 114 Q165 80 176 106 Q165 130 132 114 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="1.5" />
            <circle cx="154" cy="106" r="2.5" fill="#15803D" />
            <circle cx="163" cy="112" r="2" fill="#15803D" />
          </>
        )}

        {visualKey === 'art_chai' && (
          <>
            {/* Kulhad clay cup + steam */}
            <path d="M96 84 L144 84 L136 132 L104 132 Z" fill="#C2410C" />
            <ellipse cx="120" cy="84" rx="24" ry="8" fill="#9A3412" />
            <ellipse cx="120" cy="85" rx="20" ry="6" fill="#D97706" />
            <path d="M108 66 Q104 54 112 44" stroke="#78716C" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M124 64 Q120 50 128 40" stroke="#78716C" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        )}

        {visualKey === 'art_taco' && (
          <>
            <path d="M68 118 A42 36 0 0 1 152 118 Z" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
            <circle cx="95" cy="106" r="8" fill="#16A34A" />
            <circle cx="114" cy="102" r="8" fill="#DC2626" />
            <circle cx="132" cy="108" r="8" fill="#16A34A" />
            <path d="M95 118 A40 34 0 0 1 175 118 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
          </>
        )}

        {visualKey === 'art_sandwich' && (
          <>
            <polygon points="76,120 144,76 164,120" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
            <line x1="84" y1="115" x2="156" y2="115" stroke="#16A34A" strokeWidth="4" />
            <line x1="88" y1="110" x2="152" y2="110" stroke="#EF4444" strokeWidth="3.5" />
            <polygon points="78,107 146,66 162,107" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          </>
        )}

        {visualKey === 'art_milkshake' && (
          <>
            <path d="M98 68 L142 68 L134 134 L106 134 Z" fill="#FDA4AF" stroke="#E11D48" strokeWidth="2" />
            <path d="M95 68 Q120 44 145 68 Z" fill="#FFFFFF" />
            <line x1="126" y1="70" x2="144" y2="34" stroke="#FF4B1F" strokeWidth="4" strokeLinecap="round" />
            <circle cx="120" cy="50" r="6" fill="#E11D48" />
          </>
        )}

        {visualKey === 'art_icecream' && (
          <>
            <polygon points="104,104 136,104 120,145" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
            <circle cx="110" cy="92" r="16" fill="#FDA4AF" />
            <circle cx="130" cy="92" r="16" fill="#FDE68A" />
            <circle cx="120" cy="74" r="16" fill="#78350F" />
            <circle cx="122" cy="57" r="5" fill="#DC2626" />
          </>
        )}

        {visualKey === 'art_pancake' && (
          <>
            <ellipse cx="120" cy="118" rx="44" ry="14" fill="#D97706" />
            <ellipse cx="120" cy="106" rx="44" ry="14" fill="#F59E0B" />
            <ellipse cx="120" cy="94" rx="44" ry="14" fill="#FBBF24" />
            <path d="M95 92 Q108 112 114 96 Q126 116 135 94" stroke="#78350F" strokeWidth="5" fill="none" strokeLinecap="round" />
            <rect x="112" y="84" width="16" height="8" rx="2" fill="#FEF08A" />
          </>
        )}

        {visualKey === 'art_shawarma' && (
          <>
            <rect x="68" y="92" width="104" height="28" rx="14" fill="#FDE68A" stroke="#D97706" strokeWidth="2" transform="rotate(-10 120 106)" />
            <circle cx="164" cy="98" r="10" fill="#DC2626" />
            <circle cx="160" cy="96" r="7" fill="#16A34A" />
          </>
        )}

        {visualKey === 'art_streetfood' && (
          <>
            <circle cx="96" cy="102" r="16" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
            <circle cx="126" cy="94" r="16" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
            <circle cx="142" cy="112" r="16" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
            <circle cx="96" cy="98" r="7" fill="#FEF3C7" />
            <circle cx="126" cy="90" r="7" fill="#DC2626" />
            <circle cx="142" cy="108" r="7" fill="#16A34A" />
          </>
        )}

        {visualKey === 'art_pasta' && (
          <>
            <ellipse cx="120" cy="104" rx="42" ry="24" fill="#FACC15" />
            <path d="M88 102 Q120 84 152 102" stroke="#EA580C" strokeWidth="6" fill="none" strokeLinecap="round" />
            <path d="M94 110 Q120 94 146 110" stroke="#FDE047" strokeWidth="4" fill="none" strokeLinecap="round" />
            <circle cx="120" cy="94" r="6" fill="#DC2626" />
            <ellipse cx="132" cy="88" rx="7" ry="4" fill="#16A34A" />
          </>
        )}

        {visualKey === 'art_fries' && (
          <>
            <rect x="92" y="64" width="10" height="44" rx="3" fill="#FACC15" transform="rotate(-8 97 86)" />
            <rect x="106" y="56" width="10" height="50" rx="3" fill="#FDE047" />
            <rect x="120" y="58" width="10" height="48" rx="3" fill="#FACC15" />
            <rect x="134" y="64" width="10" height="44" rx="3" fill="#FBBF24" transform="rotate(8 139 86)" />
            <path d="M88 92 L152 92 L144 134 L96 134 Z" fill="#FF4B1F" />
          </>
        )}
      </svg>
    </div>
  );
}

export function FoodVisual({
  visualKey,
  alt,
  className = '',
}: {
  visualKey: VisualKey;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  const isPhoto =
    visualKey === 'photo_hero' ||
    visualKey === 'photo_pizza' ||
    visualKey === 'photo_burger' ||
    visualKey === 'photo_biryani' ||
    visualKey === 'photo_asian' ||
    visualKey === 'photo_dessert';

  if (isPhoto && !failed) {
    return (
      <img
        src={GENERATED_IMAGE_URLS[visualKey]}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  const artKey: keyof typeof ART_THEMES =
    visualKey in ART_THEMES
      ? (visualKey as keyof typeof ART_THEMES)
      : 'art_streetfood';

  return (
    <div className={`w-full h-full ${className}`} role="img" aria-label={alt}>
      <DishSvgArt visualKey={artKey} />
    </div>
  );
}
