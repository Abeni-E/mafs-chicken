import React from 'react';
import { Check, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

/**
 * Floating confirmation toast displayed briefly whenever an item is added to the cart.
 */
export function ToastNotification() {
  const { toast, dismissToast, openDrawer } = useCart();

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 items-center justify-between gap-3 rounded-2xl border-2 border-[#1A110B] bg-[#241710] px-4 py-3 text-white shadow-[0_4px_0_#1A110B]"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FACC15] text-[#1A110B]">
          <Check className="h-4 w-4 stroke-[3]" />
        </span>
        <span className="truncate text-sm font-semibold">{toast.message}</span>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => {
            dismissToast();
            openDrawer();
          }}
          className="rounded-lg bg-[#EA580C] px-2.5 py-1 text-xs font-bold text-white hover:bg-[#F97316]"
        >
          View
        </button>
        <button
          type="button"
          onClick={dismissToast}
          aria-label="Dismiss notification"
          className="rounded-lg p-1 text-[#D8C5B2] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
