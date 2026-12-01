import React, { useMemo, useState } from 'react';
import { Bike, Plus, ShoppingBag } from 'lucide-react';
import { CartPanelContent } from '../components/CartPanelContent';
import { CustomizationModal } from '../components/CustomizationModal';
import { FoodVisual } from '../components/FoodVisual';
import { useCart } from '../context/CartContext';
import { MENU_CATEGORIES, MENU_ITEMS, RESTAURANT_INFO } from '../data/menuData';
import type { MenuCategory, MenuItem } from '../types';

interface MenuOrderPageProps {
  onProceedToCheckout: () => void;
}

type FilterOption = 'All' | MenuCategory;

/**
 * Menu and Order Page for Mafs Chicken:
 * - Compact 2-column side-by-side grid on mobile & tablet (3 columns on wide desktop)
 * - Dark charcoal-brown card surfaces matching the overall dark theme
 * - Descriptions hidden on cards and shown inside the CustomizationModal popup on click
 */
export function MenuOrderPage({ onProceedToCheckout }: MenuOrderPageProps) {
  const { addToCart, totalItems, grandTotal, openDrawer } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');
  const [activeItem, setActiveItem] = useState<MenuItem | null>(null);

  const filterTabs: FilterOption[] = useMemo(
    () => ['All', ...MENU_CATEGORIES],
    []
  );

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="mx-auto max-w-6xl px-3 pt-6 pb-16 sm:px-6 lg:pt-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-3 border-b border-[#2E241E] pb-4 md:flex-row md:items-end">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#EA580C]">
            <Bike className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              Direct Kitchen Delivery · {RESTAURANT_INFO.directDeliveryFee.toLocaleString()} ETB flat fee
            </span>
          </p>
          <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#F5EFE8] sm:text-3xl">
            Menu &amp; Direct Order
          </h1>
          <p className="mt-1 max-w-xl text-xs text-[#B5A89D] sm:text-sm">
            Tap any item to view details, customize ingredients, and add it to your order.
          </p>
        </div>

        {/* Mobile/Tablet Quick Cart Trigger (desktop uses sticky side panel) */}
        <div className="lg:hidden">
          <button
            type="button"
            onClick={openDrawer}
            className="chunky-btn chunky-shadow-sm inline-flex w-full items-center justify-between gap-3 rounded-xl border border-[#090604] bg-[#FACC15] px-3.5 py-2.5 text-xs font-extrabold text-[#140F0C] sm:w-auto sm:text-sm"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>Your Order ({totalItems})</span>
            </span>
            <span className="tabular-nums">
              {totalItems > 0 ? `${grandTotal.toLocaleString()} ETB` : 'Empty'}
            </span>
          </button>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Menu categories"
        className="mt-4 flex items-center gap-1.5 overflow-x-auto pb-2 sm:gap-2"
      >
        {filterTabs.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category)}
              className={`chunky-btn rounded-full border px-3 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition-colors sm:px-3.5 ${
                isActive
                  ? 'border-[#EA580C] bg-[#EA580C] text-white'
                  : 'border-[#362A23] bg-[#1F1814] text-[#D8CBBF] hover:border-[#8B5A3C] hover:text-white'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Main Split: Compact 2-up Dark Food Cards + Sticky Desktop Cart Panel */}
      <div className="mt-5 grid items-start gap-6 lg:grid-cols-12">
        {/* Menu Items Grid — Fits 2 foods side-by-side even on narrow phones */}
        <div className="lg:col-span-7 xl:col-span-8">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                onClick={() => setActiveItem(item)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#362A23] bg-[#221A16] text-[#F5EFE8] shadow-[0_3px_0_#090604] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#EA580C]"
              >
                <FoodVisual
                  imageUrl={item.imageUrl}
                  imageFrameBg={item.imageFrameBg}
                  alt={item.name}
                  className="aspect-[4/3] w-full border-b border-[#362A23]"
                />

                <div className="flex flex-1 flex-col p-2.5 sm:p-3.5">
                  <p className="text-[10px] font-semibold text-[#A89B91] sm:text-[11px]">
                    {item.category}
                  </p>
                  <h2 className="mt-0.5 font-display text-xs font-extrabold leading-snug text-[#F5EFE8] sm:text-sm">
                    {item.name}
                  </h2>

                  <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                    <span className="font-display text-xs font-extrabold text-[#FACC15] tabular-nums whitespace-nowrap sm:text-sm">
                      {item.price > 0 ? `${item.price.toLocaleString()} ETB` : 'Price TBD'}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveItem(item);
                      }}
                      aria-label={`View details and add ${item.name}`}
                      className="chunky-btn chunky-shadow-sm inline-flex items-center gap-1 rounded-full border border-[#090604] bg-[#EA580C] px-2.5 py-1 text-[11px] font-extrabold text-white whitespace-nowrap shrink-0 hover:bg-[#DC4E07] sm:px-3 sm:text-xs"
                    >
                      <Plus className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Sticky Desktop Side Order Panel */}
        <aside
          aria-label="Your Order Summary"
          className="hidden lg:sticky lg:top-20 lg:col-span-5 lg:flex lg:max-h-[calc(100vh-6rem)] lg:flex-col lg:overflow-hidden lg:rounded-2xl lg:border lg:border-[#362A23] lg:bg-[#1A1411] lg:shadow-[0_5px_0_#090604] xl:col-span-4"
        >
          <div className="flex items-center justify-between border-b border-[#2E241E] bg-[#0E0A08] px-4 py-3 text-[#F5EFE8]">
            <div>
              <h2 className="font-display text-base font-extrabold">Your Order</h2>
              <p className="text-[11px] text-[#A89B91] tabular-nums">
                {totalItems} {totalItems === 1 ? 'item' : 'items'} · Own kitchen delivery
              </p>
            </div>
            <span className="rounded-full bg-[#FACC15] px-2.5 py-0.5 font-display text-xs font-extrabold text-[#140F0C] tabular-nums">
              {grandTotal.toLocaleString()} ETB
            </span>
          </div>

          <CartPanelContent onProceedToCheckout={onProceedToCheckout} />
        </aside>
      </div>

      {/* Item Details & Customization Pop-up Modal (displays description on click) */}
      <CustomizationModal
        item={activeItem}
        onClose={() => setActiveItem(null)}
        onConfirm={(item, qty, removed, notes) => {
          addToCart(item, qty, removed, notes);
        }}
      />
    </div>
  );
}
