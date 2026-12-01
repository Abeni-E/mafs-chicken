import React from 'react';

/**
 * Compact animated delivery cyclist illustration with moving wind lines behind him.
 * Replaces the old hero side-image slot cleanly below the hero banner.
 */
export function DeliveryCyclistStrip() {
  return (
    <section
      aria-label="Direct bicycle delivery by Mafs Chicken"
      className="mx-auto max-w-6xl px-4 sm:px-6"
    >
      <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-[#332720] bg-[#1C1511] px-4 py-3 sm:flex-row sm:px-6 sm:py-3.5">
        {/* Animated Cyclist SVG Scene */}
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-40 shrink-0 overflow-hidden sm:h-18 sm:w-44">
            <svg
              viewBox="0 0 210 92"
              className="h-full w-full"
              fill="none"
              role="img"
              aria-label="Animated cyclist delivering Mafs Chicken with wind lines behind him"
            >
              {/* Road baseline */}
              <line
                x1="10"
                y1="82"
                x2="200"
                y2="82"
                stroke="#3E3027"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="10 8"
              />

              {/* Animated Wind / Speed Lines behind the cyclist */}
              <g className="animate-wind-1">
                <line
                  x1="34"
                  y1="28"
                  x2="72"
                  y2="28"
                  stroke="#FACC15"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </g>
              <g className="animate-wind-2">
                <line
                  x1="22"
                  y1="42"
                  x2="66"
                  y2="42"
                  stroke="#EA580C"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </g>
              <g className="animate-wind-3">
                <line
                  x1="30"
                  y1="56"
                  x2="62"
                  y2="56"
                  stroke="#A89B91"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>

              {/* Moving Bike + Rider group */}
              <g className="animate-bike-bob">
                {/* Rear Wheel */}
                <g style={{ transformOrigin: '92px 66px' }} className="animate-wheel-spin">
                  <circle cx="92" cy="66" r="14" stroke="#E7DDD3" strokeWidth="3" fill="#140F0C" />
                  <line x1="92" y1="52" x2="92" y2="80" stroke="#7A685B" strokeWidth="1.5" />
                  <line x1="78" y1="66" x2="106" y2="66" stroke="#7A685B" strokeWidth="1.5" />
                </g>

                {/* Front Wheel */}
                <g style={{ transformOrigin: '158px 66px' }} className="animate-wheel-spin">
                  <circle cx="158px" cy="66" r="14" stroke="#E7DDD3" strokeWidth="3" fill="#140F0C" />
                  <line x1="158" y1="52" x2="158" y2="80" stroke="#7A685B" strokeWidth="1.5" />
                  <line x1="144" y1="66" x2="172" y2="66" stroke="#7A685B" strokeWidth="1.5" />
                </g>

                {/* Bike Frame */}
                <path
                  d="M92 66L116 44H142L158 66M116 44L122 66H92M142 44L146 34H154"
                  stroke="#FACC15"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Rear Delivery Box ("Mafs") */}
                <rect
                  x="76"
                  y="32"
                  width="24"
                  height="18"
                  rx="3"
                  fill="#EA580C"
                  stroke="#090604"
                  strokeWidth="2"
                />
                <line
                  x1="81"
                  y1="38"
                  x2="95"
                  y2="38"
                  stroke="#FACC15"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                {/* Rider Legs */}
                <path
                  d="M116 42L126 54L120 66"
                  stroke="#8B5A3C"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Rider Torso & Leaning Arms */}
                <path
                  d="M115 41L128 24L145 36"
                  stroke="#EA580C"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Rider Head + Helmet */}
                <circle cx="131" cy="15" r="7" fill="#D9A077" />
                <path
                  d="M123 15C123 9.5 127 6 132.5 6C137 6 140 9.5 140 14H123Z"
                  fill="#FACC15"
                  stroke="#090604"
                  strokeWidth="1.5"
                />
              </g>
            </svg>
          </div>

          <div className="space-y-0.5">
            <p className="font-display text-sm font-bold text-[#F3ECE4] sm:text-base">
              Straight From Our Kitchen
            </p>
            <p className="text-xs text-[#B5A89D]">
              Our own Mafs Chicken riders bring every order hot—no third-party delivery apps.
            </p>
          </div>
        </div>

        <span className="hidden rounded-full border border-[#3E3027] bg-[#140F0C] px-3 py-1 text-[11px] font-semibold text-[#FACC15] whitespace-nowrap shrink-0 sm:inline-block">
          Direct Local Delivery
        </span>
      </div>
    </section>
  );
}
