import React from 'react';
import { Clock, MapPin, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';
import type { PageRoute } from '../types';
import { BrandLogo } from './BrandLogo';
import { InstagramIcon, TikTokIcon } from './SocialIcons';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

/**
 * Shared dark charcoal-black restaurant footer with logo, quick links,
 * contact details, opening hours, and TikTok + Instagram links only.
 */
export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#2D221B] bg-[#0E0A08] text-[#D8CBBF]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-12">
        <div className="grid gap-8 md:grid-cols-12">
          {/* Brand & Direct Delivery Promise */}
          <div className="space-y-3 md:col-span-5">
            <BrandLogo size="sm" />
            <p className="max-w-sm text-xs leading-relaxed text-[#A89B91] sm:text-sm">
              Crispy golden chicken, stacked burgers, and fresh drinks. Zero delivery apps—our
              own kitchen riders bring it hot straight to your door.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={RESTAURANT_INFO.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Mafs Chicken on TikTok"
                className="chunky-btn inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#2D221B] bg-[#FACC15] text-[#140F0C] hover:bg-[#FDE047]"
              >
                <TikTokIcon className="h-4 w-4" />
              </a>
              <a
                href={RESTAURANT_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Mafs Chicken on Instagram"
                className="chunky-btn inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#2D221B] bg-[#EA580C] text-white hover:bg-[#F97316]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-2.5 md:col-span-3">
            <h2 className="font-display text-sm font-bold text-[#FACC15]">Quick Links</h2>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="text-[#CFC3B8] transition-colors hover:text-[#FACC15] focus-visible:outline-2 focus-visible:outline-[#FACC15]"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="text-[#CFC3B8] transition-colors hover:text-[#FACC15] focus-visible:outline-2 focus-visible:outline-[#FACC15]"
                >
                  Menu &amp; Order
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="space-y-2.5 md:col-span-4">
            <h2 className="font-display text-sm font-bold text-[#FACC15]">
              Visit &amp; Direct Order Line
            </h2>
            <ul className="space-y-2 text-xs text-[#CFC3B8] sm:text-sm">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F97316]" aria-hidden="true" />
                <span className="tabular-nums">{RESTAURANT_INFO.phone}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F97316]" aria-hidden="true" />
                <span>{RESTAURANT_INFO.address}</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F97316]" aria-hidden="true" />
                <span>{RESTAURANT_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-[#241B15] pt-5 text-xs text-[#8D8076] sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Mafs Chicken. All rights reserved.</p>
          <p>Direct Kitchen Delivery · Addis Ababa</p>
        </div>
      </div>
    </footer>
  );
}
