import React, { useId } from 'react';

/**
 * AURA Medical Travel official vector logo component.
 * Faithful to AURA LOGO.pdf (Deep Navy #072233 & Linen Cream #F5F2E6).
 *
 * Props:
 * - variant: "dark" (navy on light bg) | "light" (cream on dark bg) | "mark" (isotype only)
 * - tone: "dark" | "light" (optional override when variant="mark")
 * - layout: "horizontal" | "stacked" (default "horizontal")
 * - size: "sm" | "md" | "lg" | "xl"
 * - showTagline: boolean (optional "MEDICAL TRAVEL" micro-label)
 */
export const AuraLogo = ({
  variant = 'dark',
  tone,
  layout = 'horizontal',
  size = 'md',
  showTagline = false,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const maskId = `aura-mark-mask-${uid}`;

  const resolvedTone = tone || (variant === 'light' ? 'light' : 'dark');
  const inkColor = resolvedTone === 'light' ? '#F5F2E6' : '#072233';
  const taglineColor = resolvedTone === 'light' ? '#E9DEC7' : '#B8924A';

  const sizeMap = {
    sm: { mark: 30, wordH: 20, gap: 'gap-2.5', tagText: 'text-[8px]' },
    md: { mark: 38, wordH: 24, gap: 'gap-3', tagText: 'text-[9px]' },
    lg: { mark: 52, wordH: 32, gap: 'gap-3.5', tagText: 'text-[10px]' },
    xl: { mark: 72, wordH: 42, gap: 'gap-4', tagText: 'text-[11px]' },
  };

  const dims = sizeMap[size] || sizeMap.md;

  const MarkSvg = (
    <svg
      width={dims.mark}
      height={dims.mark}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-hidden={variant !== 'mark'}
      role={variant === 'mark' ? 'img' : undefined}
      aria-label={variant === 'mark' ? 'AURA Medical Travel' : undefined}
    >
      <defs>
        <mask id={maskId}>
          {/* Base full circle */}
          <circle cx="50" cy="50" r="46" fill="white" />
          {/* Cutout 1: Outer C-shaped organic wave cavity (wraps top, left, bottom) */}
          <path
            d="M 50 7.2
               C 72.5 7.2 79 16.5 75.5 23.8
               C 72.4 30.2 63.5 32.5 55.2 28.4
               C 47.4 24.5 41.2 18.8 31.8 18.8
               C 16.2 18.8 8.2 32.4 8.2 50
               C 8.2 67.6 16.2 81.2 31.8 81.2
               C 41.2 81.2 47.4 75.5 55.2 71.6
               C 63.5 67.5 72.4 69.8 75.5 76.2
               C 79 83.5 72.5 92.8 50 92.8
               C 25.8 92.8 7.2 73.8 7.2 50
               C 7.2 26.2 25.8 7.2 50 7.2 Z"
            fill="black"
          />
          {/* Cutout 2: Central flowing horizontal peanut/wave cavity */}
          <path
            d="M 33.5 28.5
               C 20.5 28.5 14 37.8 14 50
               C 14 62.2 20.5 71.5 33.5 71.5
               C 43.2 71.5 48.2 60.5 59.5 60.5
               C 69.8 60.5 74.2 68.5 82.8 68.5
               C 89.6 68.5 93.2 60.2 93.2 50
               C 93.2 39.8 89.6 31.5 82.8 31.5
               C 74.2 31.5 69.8 39.5 59.5 39.5
               C 48.2 39.5 43.2 28.5 33.5 28.5 Z"
            fill="black"
          />
        </mask>
      </defs>
      <circle cx="50" cy="50" r="46" fill={inkColor} mask={`url(#${maskId})`} />
    </svg>
  );

  if (variant === 'mark') {
    return <span className={`inline-flex items-center justify-center ${className}`}>{MarkSvg}</span>;
  }

  const WordmarkSvg = (
    <svg
      height={dims.wordH}
      viewBox="0 0 184 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-hidden="true"
    >
      {/* Letter 'a' */}
      <path
        d="M 18.5 8 C 11.2 8 6 10.2 3.2 12.6 L 3.2 21.8 C 6.6 19 11.8 17 17.5 17 C 22.8 17 25.5 19.1 25.5 23.2 L 25.5 24.4 L 16.2 24.4 C 6.2 24.4 0.8 29.3 0.8 36.8 C 0.8 44.3 6.6 49.4 15.2 49.4 C 20.6 49.4 24.4 47.4 26.8 44.4 L 27.6 48.6 L 38.6 48.6 L 38.6 24.4 C 38.6 13.4 31 8 18.5 8 Z M 25.5 34.4 C 25.5 38.2 22.2 40.8 18 40.8 C 14.5 40.8 12.6 39 12.6 36.4 C 12.6 33.6 14.8 31.8 19.2 31.8 L 25.5 31.8 Z"
        fill={inkColor}
      />
      {/* Letter 'u' */}
      <path
        d="M 45.8 9.2 L 58.6 9.2 L 58.6 31.2 C 58.6 36.2 61.5 39.2 66.2 39.2 C 70.9 39.2 73.8 36.2 73.8 31.2 L 73.8 9.2 L 86.6 9.2 L 86.6 32.4 C 86.6 43.2 78.8 49.4 66.2 49.4 C 53.6 49.4 45.8 43.2 45.8 32.4 Z"
        fill={inkColor}
      />
      {/* Letter 'r' */}
      <path
        d="M 94.8 9.2 L 106.8 9.2 L 107.4 15.2 C 110.2 10.6 115.2 8.2 121.6 8.2 L 124.2 8.2 L 124.2 20.2 L 120.2 20.2 C 112.4 20.2 107.8 23.8 107.8 31.2 L 107.8 48.6 L 94.8 48.6 Z"
        fill={inkColor}
      />
      {/* Letter 'a' (distinctive AURA architectural geometric 'a' with vertical slit) */}
      <path
        d="M 150.5 8.4 C 138.2 8.4 129.2 17.2 129.2 28.9 C 129.2 40.6 138.2 49.4 150.5 49.4 C 155.4 49.4 159.4 48.1 162.4 45.8 L 162.4 33.4 C 160.2 36.6 156.2 38.4 151.8 38.4 C 145.6 38.4 141.6 34.4 141.6 28.9 C 141.6 23.4 145.6 19.4 151.8 19.4 C 156.2 19.4 160.2 21.2 162.4 24.4 L 162.4 12 C 159.4 9.7 155.4 8.4 150.5 8.4 Z"
        fill={inkColor}
      />
      <rect x="166.2" y="9.2" width="12.6" height="39.4" fill={inkColor} />
    </svg>
  );

  if (layout === 'stacked') {
    return (
      <span
        className={`inline-flex flex-col items-center ${dims.gap} select-none ${className}`}
        aria-label="AURA Medical Travel"
      >
        {MarkSvg}
        <span className="flex flex-col items-center gap-1">
          {WordmarkSvg}
          {showTagline && (
            <span
              className={`${dims.tagText} font-semibold uppercase tracking-[0.28em] leading-none`}
              style={{ color: taglineColor }}
            >
              Medical Travel
            </span>
          )}
        </span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center ${dims.gap} select-none ${className}`}
      aria-label="AURA Medical Travel"
    >
      {MarkSvg}
      <span className="flex flex-col justify-center">
        {WordmarkSvg}
        {showTagline && (
          <span
            className={`${dims.tagText} font-semibold uppercase tracking-[0.26em] leading-none mt-1`}
            style={{ color: taglineColor }}
          >
            Medical Travel
          </span>
        )}
      </span>
    </span>
  );
};

export default AuraLogo;
