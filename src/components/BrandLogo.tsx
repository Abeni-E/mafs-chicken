import React from 'react';
import { RESTAURANT_INFO } from '../data/menuData';

interface BrandLogoProps {
  size?: 'xs' | 'sm' | 'md';
}

/**
 * Mafs Chicken brand logo using the uploaded circular Mafs Chicken crest
 * paired with crisp display typography.
 */
export function BrandLogo({ size = 'md' }: BrandLogoProps) {
  const imgSize =
    size === 'xs'
      ? 'h-7 w-7 sm:h-8 sm:w-8'
      : size === 'sm'
      ? 'h-8 w-8'
      : 'h-10 w-10';
  const textSize =
    size === 'xs'
      ? 'text-sm sm:text-base'
      : size === 'sm'
      ? 'text-base sm:text-lg'
      : 'text-lg sm:text-xl';

  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 select-none">
      <img
        src={RESTAURANT_INFO.logoCrest}
        alt="Mafs Chicken crest"
        className={`${imgSize} shrink-0 object-contain`}
      />
      <span className={`font-display ${textSize} font-extrabold tracking-tight text-[#F3ECE4]`}>
        Mafs <span className="text-[#EA580C]">Chicken</span>
      </span>
    </span>
  );
}
