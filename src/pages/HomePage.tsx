import React from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { DeliveryCyclistStrip } from '../components/DeliveryCyclistStrip';
import { FoodVisual } from '../components/FoodVisual';
import { ReviewsMarquee } from '../components/ReviewsMarquee';
import { InstagramIcon, TikTokIcon } from '../components/SocialIcons';
import { useCart } from '../context/CartContext';
import { HOME_SPECIALS, RESTAURANT_INFO } from '../data/menuData';
import type { PageRoute } from '../types';

interface HomePageProps {
  onNavigateToMenu: (category?: string) => void;
  onNavigate: (page: PageRoute) => void;
}

/**
 * Home Page for Mafs Chicken:
 * 1. Compact full-bleed Hero section with chicken background image
 *    + Animated cycling delivery guy with wind lines directly below
 * 2. Specials (4 dark-themed featured food cards)
 * 3. Social media section (TikTok & Instagram only)
 * 4. Reviews section (Compact dark-themed continuous marquee)
 * 5. Call-to-action banner
 * (6. Shared Footer rendered in App.tsx)
 */
export function HomePage({ onNavigateToMenu }: HomePageProps) {
  const { addToCart } = useCart();

  return (
    <div className="space-y-10 pb-12 sm:space-y-12 sm:pb-16">
      {/* 1. HERO SECTION — Full-bleed edge-to-edge chicken background, compact height */}
      <div className="space-y-4">
        <section className="relative w-full overflow-hidden border-b border-[#2D221B] bg-[#140F0C]">
          {/* Edge-to-edge chicken photo background */}
          <img
            src={RESTAURANT_INFO.heroImage}
            alt={RESTAURANT_INFO.heroImageAlt}
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          {/* Dark charcoal scrim for high-contrast readable text */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B0705]/92 via-[#140F0C]/78 to-[#140F0C]/45"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:py-14">
            <div className="max-w-lg">
              <p className="text-xs font-bold text-[#FACC15] sm:text-sm">
                Fresh from our kitchen · Zero delivery apps
              </p>

              <h1 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#F5EFE8] [text-wrap:balance] sm:text-3xl lg:text-4xl">
                Crispy, Juicy Chicken.{' '}
                <span className="text-[#EA580C]">Delivered by Us.</span>
              </h1>

              <p className="mt-2.5 max-w-md text-xs leading-relaxed text-[#D8CBBF] sm:text-sm">
                Golden-fried chicken, stacked crispy burgers, and fresh cold drinks made to
                order—brought straight to your gate by our own Mafs Chicken riders.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigateToMenu()}
                  className="chunky-btn chunky-shadow-sm inline-flex items-center gap-1.5 rounded-full border border-[#090604] bg-[#EA580C] px-5 py-2 text-xs font-extrabold text-white whitespace-nowrap hover:bg-[#DC4E07] sm:px-6 sm:py-2.5 sm:text-sm"
                >
                  <span>Order Now</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigateToMenu()}
                  className="chunky-btn chunky-shadow-sm inline-flex items-center gap-1.5 rounded-full border border-[#090604] bg-[#FACC15] px-5 py-2 text-xs font-extrabold text-[#140F0C] whitespace-nowrap hover:bg-[#FDE047] sm:px-6 sm:py-2.5 sm:text-sm"
                >
                  <span>View Menu</span>
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-medium text-[#C7B9AD] sm:text-xs">
                <span>{RESTAURANT_INFO.address}</span>
                <span aria-hidden="true">·</span>
                <span>{RESTAURANT_INFO.hours}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Animated Delivery Cyclist with Wind Lines */}
        <DeliveryCyclistStrip />
      </div>

      {/* 2. SPECIALS SECTION — Dark-themed food cards */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6" aria-labelledby="specials-heading">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold text-[#EA580C] sm:text-sm">Kitchen Favorites</p>
            <h2
              id="specials-heading"
              className="mt-0.5 font-display text-xl font-extrabold tracking-tight text-[#F5EFE8] sm:text-2xl lg:text-3xl"
            >
              Featured From Mafs Kitchen
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigateToMenu()}
            className="inline-flex items-center gap-1 self-start text-xs font-bold text-[#FACC15] underline decoration-[#EA580C] decoration-2 underline-offset-4 transition-colors hover:text-[#EA580C] sm:self-auto sm:text-sm"
          >
            <span>Open full menu</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {HOME_SPECIALS.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#362A23] bg-[#221A16] text-[#F5EFE8] shadow-[0_4px_0_#090604] transition-transform duration-200 hover:-translate-y-1 hover:border-[#EA580C]"
            >
              <div className="relative">
                <FoodVisual
                  imageUrl={item.imageUrl}
                  imageFrameBg={item.imageFrameBg}
                  alt={item.name}
                  className="h-32 w-full border-b border-[#362A23] sm:h-40"
                />
                {item.highlightNote && (
                  <span className="absolute top-2 left-2 rounded-lg border border-[#090604] bg-[#FACC15] px-2 py-0.5 font-display text-[10px] font-extrabold text-[#140F0C] sm:text-xs">
                    {item.highlightNote}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-3 sm:p-4">
                <h3 className="font-display text-sm font-extrabold leading-snug text-[#F5EFE8] sm:text-base">
                  {item.name}
                </h3>
                <p className="mt-1.5 flex-1 text-[11px] leading-relaxed text-[#B5A89D] sm:text-xs">
                  {item.description}
                </p>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#2E241E] pt-3">
                  <span className="font-display text-xs font-extrabold text-[#FACC15] tabular-nums whitespace-nowrap sm:text-sm">
                    {item.price > 0 ? `${item.price.toLocaleString()} ETB` : 'Price TBD'}
                  </span>
                  <button
                    type="button"
                    onClick={() => addToCart(item, 1)}
                    className="chunky-btn chunky-shadow-sm inline-flex items-center gap-1 rounded-full border border-[#090604] bg-[#EA580C] px-2.5 py-1 text-[11px] font-extrabold text-white whitespace-nowrap shrink-0 hover:bg-[#DC4E07] sm:px-3.5 sm:py-1.5 sm:text-xs"
                  >
                    <Plus className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. SOCIAL MEDIA SECTION (TikTok & Instagram ONLY) */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6" aria-labelledby="social-heading">
        <div className="rounded-2xl border border-[#362A23] bg-[#1C1511] p-5 shadow-[0_5px_0_#090604] sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-8">
          <div className="max-w-lg">
            <p className="text-xs font-bold text-[#EA580C] sm:text-sm">Behind the Fryer</p>
            <h2
              id="social-heading"
              className="mt-0.5 font-display text-xl font-extrabold tracking-tight text-[#F5EFE8] [text-wrap:balance] sm:text-2xl lg:text-3xl"
            >
              Come hungry on your feed too.
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#B5A89D] sm:text-sm">
              Catch fresh chicken drops, crunch tests, secret sauce pours, and weekend rider
              shoutouts straight from the Mafs Chicken kitchen.
            </p>
          </div>

          {/* Two large buttons only: TikTok & Instagram */}
          <div className="mt-4 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
            <a
              href={RESTAURANT_INFO.social.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="chunky-btn chunky-shadow inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#3E3027] bg-[#0E0A08] px-6 py-3 font-display text-sm font-extrabold text-[#F5EFE8] whitespace-nowrap hover:bg-[#241B15] sm:text-base"
            >
              <TikTokIcon className="h-5 w-5 text-[#FACC15]" />
              <span>TikTok</span>
            </a>

            <a
              href={RESTAURANT_INFO.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="chunky-btn chunky-shadow inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#090604] bg-[#EA580C] px-6 py-3 font-display text-sm font-extrabold text-white whitespace-nowrap hover:bg-[#DC4E07] sm:text-base"
            >
              <InstagramIcon className="h-5 w-5 text-[#FACC15]" />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </section>

      {/* 4. REVIEWS SECTION (Compact Dark Marquee + Pop-Up Hover Cards) */}
      <ReviewsMarquee />

      {/* 5. CALL-TO-ACTION BANNER */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6" aria-labelledby="cta-banner-heading">
        <div className="relative overflow-hidden rounded-2xl border border-[#4A3426] bg-[#2B1B12] px-5 py-7 text-white shadow-[0_6px_0_#090604] sm:px-10 sm:py-10">
          <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span className="inline-block rounded-lg border border-[#090604] bg-[#FACC15] px-2.5 py-0.5 font-display text-[11px] font-extrabold text-[#140F0C]">
                Hot &amp; Crispy · Direct Delivery
              </span>
              <h2
                id="cta-banner-heading"
                className="mt-2.5 font-display text-xl font-extrabold tracking-tight text-[#F5EFE8] [text-wrap:balance] sm:text-2xl lg:text-3xl"
              >
                Ready for real crunch? Order straight from our kitchen.
              </h2>
              <p className="mt-1.5 text-xs text-[#D8CBBF] sm:text-sm">
                Customize your order, choose Pay on Delivery or Bank Transfer, and we&apos;ll give
                you a quick call to confirm delivery.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigateToMenu()}
                className="chunky-btn chunky-shadow-sm inline-flex items-center gap-1.5 rounded-full border border-[#090604] bg-[#EA580C] px-5 py-2.5 text-xs font-extrabold text-white whitespace-nowrap hover:bg-[#F97316] sm:px-6 sm:py-3 sm:text-sm"
              >
                <span>Order Now</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigateToMenu()}
                className="chunky-btn chunky-shadow-sm inline-flex items-center gap-1.5 rounded-full border border-[#090604] bg-[#FACC15] px-5 py-2.5 text-xs font-extrabold text-[#140F0C] whitespace-nowrap hover:bg-[#FDE047] sm:px-6 sm:py-3 sm:text-sm"
              >
                <span>View Our Menu</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
