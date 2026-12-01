import React from 'react';
import { ArrowRight, Bike, Minus, PhoneCall, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { RESTAURANT_INFO } from '../data/menuData';

interface CartPanelContentProps {
  onProceedToCheckout: () => void;
  onBrowseMenu?: () => void;
}

/**
 * Interactive cart review panel.
 * Includes a direct "Call to Place Order" option above "Proceed to Checkout"
 * so older customers or phone-first shoppers can tap to dial right away.
 */
export function CartPanelContent({
  onProceedToCheckout,
  onBrowseMenu,
}: CartPanelContentProps) {
  const {
    items,
    subtotal,
    deliveryFee,
    grandTotal,
    updateQuantity,
    removeFromCart,
  } = useCart();

  const telHref = `tel:${RESTAURANT_INFO.phone.replace(/[^+\d]/g, '')}`;

  if (items.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-5 py-10 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#3E3027] bg-[#FACC15] text-[#140F0C]">
          <ShoppingBag className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="font-display text-base font-extrabold text-[#F5EFE8]">
          Your bag is empty
        </h3>
        <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#A89B91]">
          Pick items from the menu or call us directly to place an order.
        </p>
        <div className="mt-4 flex flex-col items-center gap-2.5">
          {onBrowseMenu && (
            <button
              type="button"
              onClick={onBrowseMenu}
              className="chunky-btn chunky-shadow-sm rounded-full border border-[#090604] bg-[#EA580C] px-4 py-2 text-xs font-bold text-white hover:bg-[#DC4E07]"
            >
              Browse Menu
            </button>
          )}
          <a
            href={telHref}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#3E3027] bg-[#241C18] px-4 py-2 text-xs font-bold text-[#FACC15] transition-colors hover:border-[#FACC15]"
          >
            <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Call to Place Order · {RESTAURANT_INFO.phone}</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="border-b border-[#2E241E] bg-[#241C18] px-4 py-2 text-[11px] font-medium text-[#D8CBBF]">
        <div className="flex items-center gap-2">
          <Bike className="h-3.5 w-3.5 shrink-0 text-[#FACC15]" aria-hidden="true" />
          <span>
            Direct Kitchen Delivery ·{' '}
            <strong className="font-bold text-[#FACC15] tabular-nums">
              {deliveryFee.toLocaleString()} ETB
            </strong>{' '}
            flat fee
          </span>
        </div>
      </div>

      <ul className="flex-1 space-y-2.5 overflow-y-auto p-3.5">
        {items.map((item) => {
          const lineTotal = item.menuItem.price * item.quantity;
          return (
            <li
              key={item.cartItemId}
              className="rounded-xl border border-[#362A23] bg-[#221A16] p-3"
            >
              <div className="flex items-start justify-between gap-2.5">
                <div className="min-w-0 flex-1">
                  <h4 className="font-display text-sm font-bold text-[#F5EFE8]">
                    {item.menuItem.name}
                  </h4>
                  <p className="text-[11px] font-medium text-[#A89B91] tabular-nums">
                    {item.menuItem.price > 0
                      ? `${item.menuItem.price.toLocaleString()} ETB each`
                      : 'Price TBD'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removeFromCart(item.cartItemId)}
                  aria-label={`Remove ${item.menuItem.name} from cart`}
                  className="rounded-lg p-1 text-[#A89B91] transition-colors hover:bg-[#3B1E1A] hover:text-[#FCA5A5]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>

              {(item.removedIngredients.length > 0 || item.specialNotes) && (
                <div className="mt-2 space-y-0.5 border-t border-[#332720] pt-1.5 text-[11px] text-[#B5A89D]">
                  {item.removedIngredients.length > 0 && (
                    <p>
                      <span className="font-semibold text-[#D8CBBF]">Removed:</span>{' '}
                      {item.removedIngredients.map((ing) => `No ${ing.toLowerCase()}`).join(', ')}
                    </p>
                  )}
                  {item.specialNotes && (
                    <p>
                      <span className="font-semibold text-[#D8CBBF]">Note:</span>{' '}
                      &ldquo;{item.specialNotes}&rdquo;
                    </p>
                  )}
                </div>
              )}

              <div className="mt-2.5 flex items-center justify-between">
                <div className="inline-flex items-center gap-1 rounded-full border border-[#3E3027] bg-[#140F0C] p-0.5">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.cartItemId, -1)}
                    aria-label={`Decrease quantity of ${item.menuItem.name}`}
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#F5EFE8] transition-colors hover:bg-[#2E241E]"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="min-w-[1.25rem] text-center text-xs font-extrabold text-[#F5EFE8] tabular-nums">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.cartItemId, 1)}
                    aria-label={`Increase quantity of ${item.menuItem.name}`}
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#F5EFE8] transition-colors hover:bg-[#EA580C]"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
                <span className="font-display text-sm font-extrabold text-[#FACC15] tabular-nums">
                  {item.menuItem.price > 0 ? `${lineTotal.toLocaleString()} ETB` : 'TBD'}
                </span>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="space-y-3 border-t border-[#2E241E] bg-[#140F0C] p-4">
        <div className="space-y-1 text-xs">
          <div className="flex justify-between text-[#B5A89D]">
            <span>Subtotal</span>
            <span className="font-semibold tabular-nums">{subtotal.toLocaleString()} ETB</span>
          </div>
          <div className="flex justify-between text-[#B5A89D]">
            <span>Direct Kitchen Delivery</span>
            <span className="font-semibold tabular-nums">
              {deliveryFee.toLocaleString()} ETB
            </span>
          </div>
          <div className="flex justify-between border-t border-[#2E241E] pt-1.5 font-display text-base font-extrabold text-[#F5EFE8]">
            <span>Total</span>
            <span className="text-[#FACC15] tabular-nums">{grandTotal.toLocaleString()} ETB</span>
          </div>
        </div>

        {/* Direct Phone Call Option above Proceed to Checkout */}
        <div className="rounded-xl border border-[#3E3027] bg-[#221A16] p-2.5 text-center">
          <p className="text-[11px] font-medium text-[#D8CBBF]">
            Or directly call us and place an order
          </p>
          <a
            href={telHref}
            className="chunky-btn chunky-shadow-sm mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#090604] bg-[#FACC15] px-4 py-2 text-xs font-extrabold text-[#140F0C] hover:bg-[#FDE047]"
          >
            <PhoneCall className="h-3.5 w-3.5 shrink-0 text-[#EA580C]" aria-hidden="true" />
            <span>Call to Place Order</span>
            <span className="text-[11px] font-bold opacity-85 tabular-nums">
              ({RESTAURANT_INFO.phone})
            </span>
          </a>
        </div>

        <button
          type="button"
          onClick={onProceedToCheckout}
          className="chunky-btn chunky-shadow-sm inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#090604] bg-[#EA580C] px-4 py-2.5 text-sm font-extrabold text-white hover:bg-[#DC4E07]"
        >
          <span>Proceed to Checkout</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
