import React, { useEffect } from 'react';
import { CheckCircle2, MapPin, PhoneCall, X } from 'lucide-react';
import type { OrderReceipt } from '../types';

interface OrderConfirmationModalProps {
  receipt: OrderReceipt | null;
  onClose: () => void;
  onBackHome: () => void;
}

/**
 * Confirmation modal shown after placing an order.
 * Displays the mock order number, itemized summary, selected payment method, and direct delivery message.
 */
export function OrderConfirmationModal({
  receipt,
  onClose,
  onBackHome,
}: OrderConfirmationModalProps) {
  useEffect(() => {
    if (!receipt) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [receipt, onClose]);

  if (!receipt) return null;

  const paymentLabel =
    receipt.paymentMethod === 'delivery'
      ? 'Pay on Delivery'
      : `Bank Transfer${receipt.selectedBankName ? ` (${receipt.selectedBankName})` : ''}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090604]/80 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-confirm-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-[#3E3027] bg-[#1C1511] text-[#F5EFE8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close confirmation"
          className="chunky-btn absolute top-3.5 right-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#090604] bg-[#140F0C] text-[#F5EFE8] hover:bg-[#EA580C]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Celebration Header */}
        <div className="border-b border-[#362A23] bg-[#FACC15] px-5 py-6 text-center text-[#140F0C]">
          <div className="mx-auto mb-2.5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#090604] bg-[#EA580C] text-white">
            <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
          </div>
          <p className="text-[11px] font-extrabold tracking-wide text-[#4A2C18]">
            Order #{receipt.orderNumber} · {receipt.placedAt}
          </p>
          <h2
            id="order-confirm-title"
            className="mt-1 font-display text-xl font-extrabold text-[#140F0C] sm:text-2xl"
          >
            Order Received!
          </h2>
          <p className="mx-auto mt-1.5 flex max-w-xs items-center justify-center gap-1.5 text-xs font-bold text-[#140F0C] sm:text-sm">
            <PhoneCall className="h-4 w-4 shrink-0 text-[#EA580C]" aria-hidden="true" />
            <span>We&apos;ll call you to confirm and deliver it ourselves!</span>
          </p>
        </div>

        {/* Receipt Summary */}
        <div className="space-y-3.5 p-5">
          <div className="rounded-2xl border border-[#362A23] bg-[#241C18] p-3.5 text-xs">
            <h3 className="font-display text-xs font-extrabold text-[#FACC15]">
              Delivery Details
            </h3>
            <div className="mt-1.5 space-y-1 text-[#D8CBBF]">
              <p>
                <strong className="text-[#F5EFE8]">Name:</strong> {receipt.customer.fullName}
              </p>
              <p>
                <strong className="text-[#F5EFE8]">Phone:</strong>{' '}
                <span className="tabular-nums">{receipt.customer.phoneNumber}</span>
              </p>
              <p>
                <strong className="text-[#F5EFE8]">Address:</strong>{' '}
                {receipt.customer.deliveryAddress}
              </p>
              {receipt.customer.coordinates && (
                <p className="inline-flex items-center gap-1 text-[11px] text-[#A89B91] tabular-nums">
                  <MapPin className="h-3 w-3 text-[#FACC15]" aria-hidden="true" />
                  <span>
                    Map Pin: {receipt.customer.coordinates.lat.toFixed(5)},{' '}
                    {receipt.customer.coordinates.lng.toFixed(5)}
                  </span>
                </p>
              )}
              {receipt.customer.deliveryInstructions && (
                <p>
                  <strong className="text-[#F5EFE8]">Notes:</strong>{' '}
                  {receipt.customer.deliveryInstructions}
                </p>
              )}
              <p>
                <strong className="text-[#F5EFE8]">Payment Method:</strong> {paymentLabel}
                {receipt.transactionRef ? ` (Ref: ${receipt.transactionRef})` : ''}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#362A23] bg-[#241C18] p-3.5 text-xs">
            <h3 className="font-display text-xs font-extrabold text-[#FACC15]">
              Order Summary
            </h3>
            <ul className="mt-2 space-y-1.5 border-b border-[#362A23] pb-2.5">
              {receipt.items.map((item) => (
                <li key={item.cartItemId} className="flex justify-between gap-3">
                  <div>
                    <span className="font-bold text-[#F5EFE8]">
                      {item.quantity}x {item.menuItem.name}
                    </span>
                    {item.removedIngredients.length > 0 && (
                      <p className="text-[11px] text-[#A89B91]">
                        No {item.removedIngredients.join(', No ').toLowerCase()}
                      </p>
                    )}
                    {item.specialNotes && (
                      <p className="text-[11px] text-[#A89B91]">Note: {item.specialNotes}</p>
                    )}
                  </div>
                  <span className="font-bold text-[#FACC15] tabular-nums shrink-0">
                    {item.menuItem.price > 0
                      ? `${(item.menuItem.price * item.quantity).toLocaleString()} ETB`
                      : 'TBD'}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-2.5 space-y-1 text-[11px] text-[#C7B9AD]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="tabular-nums">{receipt.subtotal.toLocaleString()} ETB</span>
              </div>
              <div className="flex justify-between">
                <span>Direct Kitchen Delivery</span>
                <span className="tabular-nums">
                  {receipt.deliveryFee === 0 ? 'FREE' : `${receipt.deliveryFee} ETB`}
                </span>
              </div>
              <div className="flex justify-between pt-1 font-display text-sm font-extrabold text-[#F5EFE8]">
                <span>Total</span>
                <span className="text-[#FACC15] tabular-nums">
                  {receipt.total.toLocaleString()} ETB
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={onClose}
              className="chunky-btn chunky-shadow-sm flex-1 rounded-full border border-[#090604] bg-[#EA580C] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#DC4E07]"
            >
              Order More Food
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBackHome();
              }}
              className="chunky-btn chunky-shadow-sm flex-1 rounded-full border border-[#3E3027] bg-[#241C18] px-4 py-2.5 text-xs font-extrabold text-[#F5EFE8] hover:bg-[#2E241E]"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
