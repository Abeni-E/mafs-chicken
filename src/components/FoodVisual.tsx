import React, { useState } from 'react';
import { ImageIcon } from 'lucide-react';

interface FoodVisualProps {
  imageUrl?: string;
  imageFrameBg?: 'warm' | 'white';
  alt: string;
  className?: string;
}

/**
 * Displays uploaded dish photography using object-contain (so images are never
 * stretched or overcropped), or renders a dark neutral Photo Placeholder slot
 * to match the dark theme food cards.
 */
export function FoodVisual({
  imageUrl,
  imageFrameBg = 'warm',
  alt,
  className = '',
}: FoodVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (imageUrl && !imgError) {
    const bgClass = imageFrameBg === 'white' ? 'bg-white' : 'bg-[#18120E]';

    return (
      <div className={`relative flex items-center justify-center overflow-hidden ${bgClass} ${className}`}>
        <img
          src={imageUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center gap-1.5 overflow-hidden bg-[#2A211C] p-3 text-center ${className}`}
      role="img"
      aria-label={`${alt} image placeholder`}
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-dashed border-[#6D5647] bg-[#1E1713] text-[#A89B91] sm:h-10 sm:w-10">
        <ImageIcon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
      </div>
      <span className="text-[11px] font-semibold tracking-wide text-[#A89B91]">
        Photo Placeholder
      </span>
    </div>
  );
}
