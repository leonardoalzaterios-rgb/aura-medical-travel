import React from 'react';
import auraMarkDark from '../assets/brand/aura-mark-dark.svg';
import auraMarkLight from '../assets/brand/aura-mark-light.svg';

/**
 * AURA Medical Travel official brand lockup component.
 * Uses the clean circular interwoven-wave isotype from src/assets/brand/
 * paired with real HTML typography ("AURA" / "MEDICAL TRAVEL").
 *
 * Props:
 * - variant: "dark" (navy on light bg) | "light" (cream on dark bg) | "mark" (isotype only)
 * - tone: "dark" | "light" (optional override when variant="mark")
 * - layout: "horizontal" | "stacked" (default "horizontal")
 * - size: "sm" | "md" | "lg" | "xl"
 * - showTagline: boolean (optional "MEDICAL TRAVEL" subtitle)
 */
export const AuraLogo = ({
  variant = 'dark',
  tone,
  layout = 'horizontal',
  size = 'md',
  showTagline = false,
  className = '',
}) => {
  const resolvedTone = tone || (variant === 'light' ? 'light' : 'dark');
  const markSrc = resolvedTone === 'light' ? auraMarkLight : auraMarkDark;
  const wordColor = resolvedTone === 'light' ? 'text-aura-cream' : 'text-aura-navy';
  const taglineColor = resolvedTone === 'light' ? 'text-aura-gold-soft' : 'text-aura-gold';

  const sizeMap = {
    sm: {
      mark: 'w-8 h-8',
      word: 'text-lg tracking-[0.22em]',
      gap: 'gap-2.5',
      tag: 'text-[8px] tracking-[0.26em] mt-0.5',
    },
    md: {
      mark: 'w-10 h-10',
      word: 'text-2xl tracking-[0.22em]',
      gap: 'gap-3',
      tag: 'text-[9px] tracking-[0.28em] mt-0.5',
    },
    lg: {
      mark: 'w-14 h-14',
      word: 'text-3xl tracking-[0.22em]',
      gap: 'gap-3.5',
      tag: 'text-[10px] tracking-[0.28em] mt-1',
    },
    xl: {
      mark: 'w-20 h-20',
      word: 'text-4xl tracking-[0.24em]',
      gap: 'gap-4',
      tag: 'text-[11px] tracking-[0.3em] mt-1',
    },
  };

  const dims = sizeMap[size] || sizeMap.md;

  if (variant === 'mark') {
    return (
      <span className={`inline-flex items-center justify-center shrink-0 ${className}`}>
        <img
          src={markSrc}
          alt="AURA Medical Travel"
          className={`${dims.mark} object-contain select-none`}
          draggable="false"
        />
      </span>
    );
  }

  const isStacked = layout === 'stacked';

  return (
    <span
      className={`inline-flex ${
        isStacked ? 'flex-col items-center text-center' : 'items-center text-left'
      } ${dims.gap} select-none ${className}`}
      aria-label="AURA Medical Travel"
    >
      <img
        src={markSrc}
        alt=""
        aria-hidden="true"
        className={`${dims.mark} object-contain shrink-0`}
        draggable="false"
      />
      <span className={`flex flex-col ${isStacked ? 'items-center' : 'items-start'} leading-none`}>
        <span className={`font-sans font-extrabold uppercase ${dims.word} ${wordColor}`}>
          AURA
        </span>
        {showTagline && (
          <span className={`font-sans font-semibold uppercase leading-none ${dims.tag} ${taglineColor}`}>
            Medical Travel
          </span>
        )}
      </span>
    </span>
  );
};

export const AuraBrandLockup = AuraLogo;
export default AuraLogo;
