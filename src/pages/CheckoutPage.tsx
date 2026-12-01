import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bike,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  MapPin,
  PhoneCall,
  ShoppingBag,
  Truck,
  X,
} from 'lucide-react';
import { DeliveryMapPicker } from '../components/DeliveryMapPicker';
import { useCart } from '../context/CartContext';
import { BANK_TRANSFER_OPTIONS, RESTAURANT_INFO } from '../data/menuData';
import type {
  BankCode,
  CheckoutDetails,
  LatLngPoint,
  OrderReceipt,
  PaymentMethod,
} from '../types';

interface CheckoutPageProps {
  onBackToMenu: () => void;
  onOrderPlaced: (receipt: OrderReceipt) => void;
}

type CheckoutStep = 'details' | 'payment';

/**
 * Dedicated multi-step Checkout Page for Mafs Chicken:
 * - Centered step indicator ("1. Delivery → 2. Payment") positioned clearly above the checkout grid
 * - Dark charcoal/espresso panels matching the site's dark theme, with crisp white input fields
 *   so writing rectangles pop cleanly
 * - Step 1: Delivery Details + "Choose from Map" picker + embedded live Google Map preview below
 * - Step 2: Payment Method ("Pay on Delivery" or "Bank Transfer" with 5 Ethiopian banks) + Summary
 */
export function CheckoutPage({ onBackToMenu, onOrderPlaced }: CheckoutPageProps) {
  const { items, subtotal, deliveryFee, grandTotal, totalItems, clearCart } = useCart();

  const [step, setStep] = useState<CheckoutStep>('details');
  const [customer, setCustomer] = useState<CheckoutDetails>({
    fullName: '',
    phoneNumber: '',
    deliveryAddress: '',
    deliveryInstructions: '',
    coordinates: RESTAURANT_INFO.defaultMapCenter,
  });
  const [hasPinnedLocation, setHasPinnedLocation] = useState(false);
  const [isMapModalOpen, setIsMapModalOpen] = useState(false);
  const [draftCoords, setDraftCoords] = useState<LatLngPoint>(
    RESTAURANT_INFO.defaultMapCenter
  );
  const [draftAddress, setDraftAddress] = useState('');

  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutDetails, string>>>({});
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('delivery');
  const [selectedBankCode, setSelectedBankCode] = useState<BankCode>('cbe');
  const [transactionRef, setTransactionRef] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    if (!isMapModalOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMapModalOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isMapModalOpen]);

  const activeCoords = customer.coordinates ?? RESTAURANT_INFO.defaultMapCenter;
  const selectedBank =
    BANK_TRANSFER_OPTIONS.find((b) => b.code === selectedBankCode) ??
    BANK_TRANSFER_OPTIONS[0];
  const telHref = `tel:${RESTAURANT_INFO.phone.replace(/[^+\d]/g, '')}`;

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value.replace(/\s+/g, ''));
    } catch {
      // Clipboard fallback silently ignored
    }
    setCopiedField(label);
    window.setTimeout(() => setCopiedField(null), 2000);
  };

  const openMapPickerModal = () => {
    setDraftCoords(activeCoords);
    setDraftAddress(customer.deliveryAddress);
    setIsMapModalOpen(true);
  };

  const handleConfirmMapSelection = () => {
    const fallbackCoordLabel = `Pinned Location (${draftCoords.lat.toFixed(5)}, ${draftCoords.lng.toFixed(5)})`;
    const nextAddress =
      draftAddress.trim() || customer.deliveryAddress.trim() || fallbackCoordLabel;

    setCustomer((prev) => ({
      ...prev,
      coordinates: draftCoords,
      deliveryAddress: nextAddress,
    }));
    setHasPinnedLocation(true);
    setErrors((err) => ({ ...err, deliveryAddress: undefined }));
    setIsMapModalOpen(false);
  };

  const handleEmbeddedMapSelect = (coords: LatLngPoint, formattedAddress?: string) => {
    setCustomer((prev) => ({
      ...prev,
      coordinates: coords,
      deliveryAddress: formattedAddress
        ? formattedAddress
        : prev.deliveryAddress.trim()
          ? prev.deliveryAddress
          : `Pinned Location (${coords.lat.toFixed(5)}, ${coords.lng.toFixed(5)})`,
    }));
    setHasPinnedLocation(true);
    setErrors((err) => ({ ...err, deliveryAddress: undefined }));
  };

  const validateDetails = (): boolean => {
    const nextErrors: Partial<Record<keyof CheckoutDetails, string>> = {};

    if (!customer.fullName.trim() || customer.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name so our rider knows who to ask for.';
    }

    const digitsOnly = customer.phoneNumber.replace(/\D/g, '');
    if (digitsOnly.length < 9) {
      nextErrors.phoneNumber =
        'Please enter a valid Ethiopian phone number (e.g. 0911 234 567).';
    }

    if (!customer.deliveryAddress.trim() || customer.deliveryAddress.trim().length < 4) {
      nextErrors.deliveryAddress =
        'Please enter your delivery address or choose your location from the map.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateDetails()) return;
    setStep('payment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlaceOrder = () => {
    if (items.length === 0) return;

    const mockOrderNum = `MFC-${Math.floor(1000 + Math.random() * 9000)}`;
    const receipt: OrderReceipt = {
      orderNumber: mockOrderNum,
      items: [...items],
      subtotal,
      deliveryFee,
      total: grandTotal,
      customer: {
        fullName: customer.fullName.trim(),
        phoneNumber: customer.phoneNumber.trim(),
        deliveryAddress: customer.deliveryAddress.trim(),
        deliveryInstructions: customer.deliveryInstructions.trim(),
        coordinates: hasPinnedLocation ? activeCoords : undefined,
      },
      paymentMethod,
      selectedBankName:
        paymentMethod === 'bank_transfer' ? selectedBank.name : undefined,
      transactionRef:
        paymentMethod === 'bank_transfer' ? transactionRef.trim() : '',
      placedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    clearCart();
    onOrderPlaced(receipt);
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-14 text-center sm:px-6">
        <div className="rounded-3xl border border-[#362A23] bg-[#1F1814] p-8 text-[#F5EFE8] shadow-[0_6px_0_#090604]">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#090604] bg-[#FACC15] text-[#140F0C]">
            <ShoppingBag className="h-7 w-7" aria-hidden="true" />
          </div>
          <h1 className="font-display text-2xl font-extrabold">Your bag is empty</h1>
          <p className="mt-2 text-sm text-[#B5A89D]">
            Add chicken, wraps, or drinks from the menu before checking out.
          </p>
          <button
            type="button"
            onClick={onBackToMenu}
            className="chunky-btn chunky-shadow-sm mt-6 inline-flex items-center gap-2 rounded-full border border-[#090604] bg-[#EA580C] px-6 py-2.5 text-sm font-extrabold text-white hover:bg-[#DC4E07]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Menu</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-3 pt-6 pb-16 sm:px-6 lg:pt-8">
      {/* Top Breadcrumb & Title */}
      <div className="flex flex-col justify-between gap-2 border-b border-[#2E241E] pb-4 sm:flex-row sm:items-end">
        <div>
          <button
            type="button"
            onClick={onBackToMenu}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FACC15] transition-colors hover:text-[#EA580C] sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Menu</span>
          </button>
          <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#F5EFE8] sm:text-3xl">
            Checkout &amp; Direct Delivery
          </h1>
        </div>

        <a
          href={telHref}
          className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#3E3027] bg-[#221A16] px-3.5 py-1.5 text-xs font-bold text-[#FACC15] transition-colors hover:border-[#FACC15] sm:self-auto"
        >
          <PhoneCall className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
          <span>Or call to order: {RESTAURANT_INFO.phone}</span>
        </a>
      </div>

      {/* Centered Step Indicator */}
      <div className="mt-6 flex flex-col items-center justify-center text-center">
        <div
          className="inline-flex items-center gap-2.5 rounded-full border border-[#3E3027] bg-[#1E1713] px-3 py-1.5 shadow-[0_3px_0_#090604] sm:gap-3.5 sm:px-4 sm:py-2"
          aria-label="Checkout progress"
        >
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-extrabold transition-colors sm:text-sm ${
              step === 'details'
                ? 'border-[#090604] bg-[#EA580C] text-white'
                : 'border-[#4D3B2F] bg-[#2A201A] text-[#FACC15]'
            }`}
          >
            <span>1. Delivery</span>
          </span>

          <ArrowRight className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-extrabold transition-colors sm:text-sm ${
              step === 'payment'
                ? 'border-[#090604] bg-[#EA580C] text-white'
                : 'border-[#3E3027] bg-[#140F0C] text-[#A89B91]'
            }`}
          >
            <span>2. Payment</span>
          </span>
        </div>
        <p className="mt-2 text-[11px] font-semibold text-[#B5A89D] sm:text-xs">
          {step === 'details'
            ? 'Step 1 of 2 · Enter where we should deliver, then continue to Payment'
            : 'Step 2 of 2 · Choose how you would like to pay and place your order'}
        </p>
      </div>

      {/* Main Split: Dark Theme Containers with High-Contrast White Writing Fields */}
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 xl:col-span-8">
          {step === 'details' ? (
            <form
              onSubmit={handleNextStep}
              noValidate
              className="space-y-5 rounded-3xl border border-[#362A23] bg-[#1F1814] p-4 text-[#F5EFE8] shadow-[0_5px_0_#090604] sm:p-6"
            >
              <div>
                <h2 className="font-display text-lg font-extrabold text-[#F5EFE8] sm:text-xl">
                  1. Delivery Details
                </h2>
                <p className="mt-0.5 text-xs text-[#B5A89D] sm:text-sm">
                  Our Mafs Chicken rider will bring your order straight to your door.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="checkout-full-name"
                    className="mb-1 block text-xs font-bold text-[#E7DDD2]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="checkout-full-name"
                    type="text"
                    value={customer.fullName}
                    onChange={(e) => {
                      setCustomer((c) => ({ ...c, fullName: e.target.value }));
                      if (errors.fullName) setErrors((err) => ({ ...err, fullName: undefined }));
                    }}
                    placeholder="e.g. Abebe Kebede"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#140F0C] placeholder:text-[#8E8378] shadow-xs focus:outline-none ${
                      errors.fullName
                        ? 'border-[#EF4444]'
                        : 'border-[#4A3A30] focus:border-[#FACC15]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs font-semibold text-[#FCA5A5]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="mb-1 block text-xs font-bold text-[#E7DDD2]"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    value={customer.phoneNumber}
                    onChange={(e) => {
                      setCustomer((c) => ({ ...c, phoneNumber: e.target.value }));
                      if (errors.phoneNumber)
                        setErrors((err) => ({ ...err, phoneNumber: undefined }));
                    }}
                    placeholder="e.g. 0911 234 567"
                    aria-invalid={Boolean(errors.phoneNumber)}
                    className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#140F0C] placeholder:text-[#8E8378] tabular-nums shadow-xs focus:outline-none ${
                      errors.phoneNumber
                        ? 'border-[#EF4444]'
                        : 'border-[#4A3A30] focus:border-[#FACC15]'
                    }`}
                  />
                  {errors.phoneNumber && (
                    <p className="mt-1 text-xs font-semibold text-[#FCA5A5]">
                      {errors.phoneNumber}
                    </p>
                  )}
                </div>
              </div>

              {/* Delivery Address + "Choose from Map" button beside it */}
              <div>
                <label
                  htmlFor="checkout-address"
                  className="mb-1 block text-xs font-bold text-[#E7DDD2]"
                >
                  Delivery Address *
                </label>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
                  <input
                    id="checkout-address"
                    type="text"
                    value={customer.deliveryAddress}
                    onChange={(e) => {
                      setCustomer((c) => ({ ...c, deliveryAddress: e.target.value }));
                      if (errors.deliveryAddress)
                        setErrors((err) => ({ ...err, deliveryAddress: undefined }));
                    }}
                    placeholder="e.g. Bole Michael, near church, Gate 4"
                    aria-invalid={Boolean(errors.deliveryAddress)}
                    className={`flex-1 rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#140F0C] placeholder:text-[#8E8378] shadow-xs focus:outline-none ${
                      errors.deliveryAddress
                        ? 'border-[#EF4444]'
                        : 'border-[#4A3A30] focus:border-[#FACC15]'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={openMapPickerModal}
                    className="chunky-btn chunky-shadow-sm inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#090604] bg-[#FACC15] px-4 py-2.5 text-xs font-extrabold text-[#140F0C] whitespace-nowrap shrink-0 hover:bg-[#FDE047] sm:text-sm"
                  >
                    <MapPin className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
                    <span>Choose from Map</span>
                  </button>
                </div>
                {errors.deliveryAddress && (
                  <p className="mt-1 text-xs font-semibold text-[#FCA5A5]">
                    {errors.deliveryAddress}
                  </p>
                )}
              </div>

              {/* Delivery Instructions — crisp white writing box */}
              <div>
                <label
                  htmlFor="checkout-instructions"
                  className="mb-1 block text-xs font-bold text-[#E7DDD2]"
                >
                  Delivery Instructions (optional)
                </label>
                <textarea
                  id="checkout-instructions"
                  rows={2}
                  value={customer.deliveryInstructions}
                  onChange={(e) =>
                    setCustomer((c) => ({
                      ...c,
                      deliveryInstructions: e.target.value,
                    }))
                  }
                  placeholder="Gate color, floor number, call upon arrival..."
                  className="w-full rounded-xl border border-[#4A3A30] bg-white px-3.5 py-2.5 text-sm text-[#140F0C] placeholder:text-[#8E8378] shadow-xs focus:border-[#FACC15] focus:outline-none"
                />
              </div>

              {/* Small Live Google Map Section of their place/location below */}
              <div className="rounded-2xl border border-[#362A23] bg-[#16110E] p-3.5 sm:p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-sm font-extrabold text-[#F5EFE8]">
                      Your Delivery Location on Google Maps
                    </h3>
                    <p className="text-[11px] text-[#A89B91]">
                      Tap anywhere on the map or use &ldquo;Choose from Map&rdquo; above to move your pin.
                    </p>
                  </div>
                  {hasPinnedLocation && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#14532D] px-2.5 py-0.5 text-[11px] font-bold text-[#BBF7D0]">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      <span>Location pinned</span>
                    </span>
                  )}
                </div>

                <DeliveryMapPicker
                  coordinates={activeCoords}
                  onSelectLocation={handleEmbeddedMapSelect}
                  showSearch={false}
                  heightClass="h-48 sm:h-56"
                  mapIdKey="embedded-preview"
                />
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  className="chunky-btn chunky-shadow inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#090604] bg-[#EA580C] px-7 py-3 text-sm font-extrabold text-white hover:bg-[#DC4E07] sm:w-auto"
                >
                  <span>Next: Payment Method</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-5 rounded-3xl border border-[#362A23] bg-[#1F1814] p-4 text-[#F5EFE8] shadow-[0_5px_0_#090604] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2E241E] pb-3">
                <div>
                  <h2 className="font-display text-lg font-extrabold text-[#F5EFE8] sm:text-xl">
                    2. Payment Method
                  </h2>
                  <p className="mt-0.5 text-xs text-[#B5A89D]">
                    Delivering to <strong className="text-[#F5EFE8]">{customer.fullName}</strong> ·{' '}
                    {customer.deliveryAddress}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep('details')}
                  className="inline-flex items-center gap-1 rounded-full border border-[#3E3027] bg-[#2B221C] px-3 py-1.5 text-xs font-bold text-[#FACC15] hover:border-[#EA580C]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Edit Delivery Details</span>
                </button>
              </div>

              {/* Payment Method Cards: Pay on Delivery vs Bank Transfer */}
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('delivery')}
                  aria-pressed={paymentMethod === 'delivery'}
                  className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-all ${
                    paymentMethod === 'delivery'
                      ? 'border-[#090604] bg-[#FACC15] text-[#140F0C] shadow-[0_3px_0_#090604]'
                      : 'border-[#3E3027] bg-[#261E19] text-[#E7DDD2] hover:border-[#EA580C]'
                  }`}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#090604] bg-[#140F0C] text-[#FACC15]">
                    <Truck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-extrabold">Pay on Delivery</p>
                    <p className="mt-0.5 text-xs opacity-90">
                      Pay cash or transfer directly to our rider when your chicken arrives.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('bank_transfer')}
                  aria-pressed={paymentMethod === 'bank_transfer'}
                  className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-all ${
                    paymentMethod === 'bank_transfer'
                      ? 'border-[#090604] bg-[#FACC15] text-[#140F0C] shadow-[0_3px_0_#090604]'
                      : 'border-[#3E3027] bg-[#261E19] text-[#E7DDD2] hover:border-[#EA580C]'
                  }`}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#090604] bg-[#140F0C] text-[#FACC15]">
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-extrabold">Bank Transfer</p>
                    <p className="mt-0.5 text-xs opacity-90">
                      Choose from CBE, Awash Bank, Oromia Bank, Abyssinia, or Dashen Bank.
                    </p>
                  </div>
                </button>
              </div>

              {/*
               * =========================================================================
               * DESIGN-ONLY BANK TRANSFER SELECTION (NON-FUNCTIONAL PLACEHOLDER)
               * Account numbers below are placeholders; connect payment verification later.
               * =========================================================================
               */}
              {paymentMethod === 'bank_transfer' && (
                <div className="space-y-4 rounded-2xl border border-[#362A23] bg-[#16110E] p-4">
                  <div>
                    <p className="font-display text-sm font-extrabold text-[#F5EFE8]">
                      Select Your Bank
                    </p>
                    <p className="text-[11px] text-[#A89B91]">
                      Placeholder account details — we confirm transfers when we call you.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {BANK_TRANSFER_OPTIONS.map((bank) => {
                      const active = bank.code === selectedBankCode;
                      return (
                        <button
                          key={bank.code}
                          type="button"
                          onClick={() => setSelectedBankCode(bank.code)}
                          aria-pressed={active}
                          className={`rounded-xl border px-3 py-2.5 text-left text-xs font-extrabold transition-all ${
                            active
                              ? 'border-[#090604] bg-[#EA580C] text-white shadow-[0_2px_0_#090604]'
                              : 'border-[#3E3027] bg-[#241C18] text-[#E7DDD2] hover:border-[#EA580C]'
                          }`}
                        >
                          {bank.shortName}
                        </button>
                      );
                    })}
                  </div>

                  <div className="space-y-2.5 rounded-xl border border-[#362A23] bg-[#221A16] p-3.5 text-xs">
                    <p className="font-display text-sm font-extrabold text-[#FACC15]">
                      {selectedBank.name}
                    </p>
                    <p className="text-[#C7B9AD]">
                      Account Holder:{' '}
                      <strong className="text-[#F5EFE8]">{selectedBank.accountName}</strong>
                    </p>
                    <div className="flex items-center justify-between gap-2 rounded-lg border border-[#3E3027] bg-[#140F0C] px-3 py-2">
                      <span className="font-mono text-xs font-extrabold text-[#FACC15] tabular-nums sm:text-sm">
                        {selectedBank.accountNumber}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(selectedBank.accountNumber, selectedBank.code)
                        }
                        className="inline-flex items-center gap-1 rounded-md bg-[#EA580C] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#DC4E07]"
                      >
                        {copiedField === selectedBank.code ? (
                          <>
                            <Check className="h-3 w-3" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" /> Copy
                          </>
                        )}
                      </button>
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-txn-ref"
                        className="mb-1 block text-[11px] font-bold text-[#E7DDD2]"
                      >
                        Transaction Reference (Optional)
                      </label>
                      <input
                        id="checkout-txn-ref"
                        type="text"
                        value={transactionRef}
                        onChange={(e) => setTransactionRef(e.target.value)}
                        placeholder="e.g. FT26049102"
                        className="w-full rounded-lg border border-[#4A3A30] bg-white px-3 py-2 text-xs text-[#140F0C] placeholder:text-[#8E8378] shadow-xs focus:border-[#FACC15] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-col-reverse gap-3 border-t border-[#2E241E] pt-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => setStep('details')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#3E3027] bg-[#261E19] px-5 py-2.5 text-xs font-extrabold text-[#F5EFE8] hover:border-[#EA580C] sm:text-sm"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back</span>
                </button>

                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  className="chunky-btn chunky-shadow inline-flex items-center justify-center gap-2 rounded-full border border-[#090604] bg-[#EA580C] px-7 py-3 text-sm font-extrabold text-white hover:bg-[#DC4E07]"
                >
                  <span>Place Order · {grandTotal.toLocaleString()} ETB</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Always-Visible Dark Order Summary Card */}
        <aside className="rounded-3xl border border-[#362A23] bg-[#1F1814] p-5 text-[#F5EFE8] shadow-[0_5px_0_#090604] lg:sticky lg:top-20 lg:col-span-5 xl:col-span-4">
          <div className="flex items-center justify-between border-b border-[#2E241E] pb-3">
            <div>
              <h2 className="font-display text-base font-extrabold text-[#F5EFE8]">
                Order Summary
              </h2>
              <p className="text-[11px] font-medium text-[#A89B91] tabular-nums">
                {totalItems} {totalItems === 1 ? 'item' : 'items'} · Direct rider delivery
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FACC15] px-2.5 py-0.5 text-[11px] font-extrabold text-[#140F0C]">
              <Bike className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Own Rider</span>
            </span>
          </div>

          <ul className="mt-3 max-h-64 space-y-2.5 overflow-y-auto pr-1 text-xs">
            {items.map((item) => (
              <li
                key={item.cartItemId}
                className="flex items-start justify-between gap-2 rounded-xl border border-[#362A23] bg-[#261E19] px-3 py-2"
              >
                <div className="min-w-0">
                  <p className="font-bold text-[#F5EFE8]">
                    {item.quantity}x {item.menuItem.name}
                  </p>
                  {item.removedIngredients.length > 0 && (
                    <p className="text-[11px] text-[#A89B91]">
                      No {item.removedIngredients.join(', No ').toLowerCase()}
                    </p>
                  )}
                  {item.specialNotes && (
                    <p className="text-[11px] text-[#A89B91]">Note: {item.specialNotes}</p>
                  )}
                </div>
                <span className="font-extrabold text-[#FACC15] tabular-nums shrink-0">
                  {item.menuItem.price > 0
                    ? `${(item.menuItem.price * item.quantity).toLocaleString()} ETB`
                    : 'TBD'}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-3 space-y-1.5 border-t border-[#2E241E] pt-3 text-xs">
            <div className="flex justify-between text-[#C7B9AD]">
              <span>Subtotal</span>
              <span className="font-bold tabular-nums">{subtotal.toLocaleString()} ETB</span>
            </div>
            <div className="flex justify-between text-[#C7B9AD]">
              <span>Delivery Fee (Placeholder)</span>
              <span className="font-bold tabular-nums">{deliveryFee.toLocaleString()} ETB</span>
            </div>
            <div className="flex justify-between border-t border-[#2E241E] pt-2 font-display text-base font-extrabold text-[#F5EFE8]">
              <span>Total</span>
              <span className="text-[#FACC15] tabular-nums">
                {grandTotal.toLocaleString()} ETB
              </span>
            </div>
          </div>
        </aside>
      </div>

      {/* Modal Map Picker opened via "Choose from Map" button beside Delivery Address */}
      {isMapModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090604]/80 p-3 backdrop-blur-xs sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="map-picker-modal-title"
          onClick={() => setIsMapModalOpen(false)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-[#3E3027] bg-[#1F1814] text-[#F5EFE8] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#2E241E] bg-[#0E0A08] px-4 py-3 text-[#F5EFE8]">
              <div>
                <h2 id="map-picker-modal-title" className="font-display text-base font-extrabold">
                  Choose Delivery Location
                </h2>
                <p className="text-[11px] text-[#C7B9AD]">
                  Search your neighborhood or tap on Google Maps to drop your pin.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsMapModalOpen(false)}
                aria-label="Close map picker"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#241C18] text-[#F5EFE8] hover:bg-[#EA580C]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 p-4 sm:p-5">
              <DeliveryMapPicker
                coordinates={draftCoords}
                onSelectLocation={(coords, formattedAddr) => {
                  setDraftCoords(coords);
                  if (formattedAddr) setDraftAddress(formattedAddr);
                }}
                showSearch={true}
                heightClass="h-64 sm:h-72"
                mapIdKey="modal-picker"
              />

              <div>
                <label
                  htmlFor="modal-address-label"
                  className="mb-1 block text-xs font-bold text-[#E7DDD2]"
                >
                  Selected Address / Landmark Label
                </label>
                <input
                  id="modal-address-label"
                  type="text"
                  value={draftAddress}
                  onChange={(e) => setDraftAddress(e.target.value)}
                  placeholder="Type or refine nearby landmark for our rider..."
                  className="w-full rounded-xl border border-[#4A3A30] bg-white px-3 py-2 text-xs text-[#140F0C] placeholder:text-[#8E8378] shadow-xs focus:border-[#FACC15] focus:outline-none sm:text-sm"
                />
              </div>

              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setIsMapModalOpen(false)}
                  className="rounded-full border border-[#3E3027] bg-[#261E19] px-5 py-2 text-xs font-bold text-[#F5EFE8] hover:border-[#EA580C]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmMapSelection}
                  className="chunky-btn chunky-shadow-sm rounded-full border border-[#090604] bg-[#EA580C] px-6 py-2 text-xs font-extrabold text-white hover:bg-[#DC4E07] sm:text-sm"
                >
                  Use This Location
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
