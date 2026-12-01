import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CartPanelContent } from './CartPanelContent';

interface CartDrawerProps {
  onProceedToCheckout: () => void;
  onBrowseMenu: () => void;
}

/**
 * Dark slide-out cart drawer accessible from any page via Navbar "Order Now"
 * or the mobile cart button on Menu & Order.
 */
export function CartDrawer({ onProceedToCheckout, onBrowseMenu }: CartDrawerProps) {
  const { isDrawerOpen, closeDrawer, totalItems } = useCart();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#090604]/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Your Order Cart"
      onClick={closeDrawer}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-[#362A23] bg-[#1A1411] text-[#F5EFE8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#2E241E] bg-[#0E0A08] px-4 py-3.5 text-[#F5EFE8]">
          <div>
            <h2 className="font-display text-lg font-extrabold">Your Order</h2>
            <p className="text-[11px] text-[#A89B91] tabular-nums">
              {totalItems} {totalItems === 1 ? 'item' : 'items'} · Direct Mafs Chicken delivery
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close order drawer"
            className="chunky-btn inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#3E3027] bg-[#FACC15] text-[#140F0C] hover:bg-[#FDE047]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <CartPanelContent
          onProceedToCheckout={() => {
            closeDrawer();
            onProceedToCheckout();
          }}
          onBrowseMenu={() => {
            closeDrawer();
            onBrowseMenu();
          }}
        />
      </aside>
    </div>
  );
}
