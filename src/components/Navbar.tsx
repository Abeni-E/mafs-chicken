import React, { useEffect, useRef, useState } from 'react';
import { Home, Menu, ShoppingBag, UtensilsCrossed, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import type { PageRoute } from '../types';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

/**
 * Shared sticky dark navbar:
 * - Compact 48px mobile height (h-12), 56px on desktop (md:h-14)
 * - Order Now button with live cart item count
 * - Three-line hamburger button beside Order Now opening a pop-down menu to switch Home <-> Menu
 */
export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const { totalItems, openDrawer, lastAddedAt } = useCart();
  const [bounce, setBounce] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (lastAddedAt === 0) return;
    setBounce(true);
    const timer = window.setTimeout(() => setBounce(false), 380);
    return () => window.clearTimeout(timer);
  }, [lastAddedAt]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      window.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [menuOpen]);

  const handleOrderNowClick = () => {
    setMenuOpen(false);
    if (totalItems > 0) {
      openDrawer();
    } else {
      onNavigate('menu');
    }
  };

  const handleNavigate = (page: PageRoute) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#2D221B] bg-[#0E0A08]/95 backdrop-blur-md">
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-between gap-3 px-3 sm:px-6 md:h-14 md:gap-8">
        {/* Brand Crest + Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate('home');
          }}
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C]"
          aria-label="Mafs Chicken Home"
        >
          <BrandLogo size="xs" />
        </a>

        {/* Right Controls: Order Now + Three-line Pop-Down Menu Button */}
        <div className="relative flex items-center gap-2 shrink-0" ref={dropdownRef}>
          <button
            type="button"
            onClick={handleOrderNowClick}
            className={`chunky-btn inline-flex items-center gap-1.5 rounded-full border border-[#090604] bg-[#EA580C] px-3 py-1 text-xs font-bold text-white whitespace-nowrap shrink-0 shadow-[0_2px_0_#090604] hover:bg-[#DC4E07] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] md:px-4 md:py-1.5 md:text-sm ${
              bounce ? 'scale-105 bg-[#D97706]' : ''
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Order Now</span>
            <span
              className="inline-flex min-w-[1.15rem] items-center justify-center rounded-full bg-[#FACC15] px-1 py-0.5 text-[11px] font-extrabold text-[#140F0C] tabular-nums"
              aria-label={`${totalItems} items in cart`}
            >
              {totalItems}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="chunky-btn inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#3E3027] bg-[#1F1814] text-[#F5EFE8] shadow-[0_2px_0_#090604] hover:border-[#EA580C] hover:text-[#FACC15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] md:h-9 md:w-9"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {menuOpen && (
            <div
              role="menu"
              aria-label="Page navigation"
              className="absolute top-full right-0 mt-2 w-48 overflow-hidden rounded-2xl border border-[#3E3027] bg-[#1A1411] p-1.5 shadow-[0_10px_28px_rgba(0,0,0,0.6)]"
            >
              <button
                type="button"
                role="menuitem"
                onClick={() => handleNavigate('home')}
                className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-bold transition-colors sm:text-sm ${
                  currentPage === 'home'
                    ? 'bg-[#EA580C] text-white'
                    : 'text-[#E7DDD2] hover:bg-[#2A201B] hover:text-[#FACC15]'
                }`}
              >
                <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Home</span>
              </button>

              <button
                type="button"
                role="menuitem"
                onClick={() => handleNavigate('menu')}
                className={`mt-1 flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-bold transition-colors sm:text-sm ${
                  currentPage === 'menu'
                    ? 'bg-[#EA580C] text-white'
                    : 'text-[#E7DDD2] hover:bg-[#2A201B] hover:text-[#FACC15]'
                }`}
              >
                <UtensilsCrossed className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Menu</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
