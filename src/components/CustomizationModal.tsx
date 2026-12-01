import React, { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import type { MenuItem } from '../types';
import { FoodVisual } from './FoodVisual';

interface CustomizationModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onConfirm: (
    item: MenuItem,
    quantity: number,
    removedIngredients: string[],
    specialNotes: string
  ) => void;
}

/**
 * Keyboard-friendly pop-up modal showing the full item description,
 * quantity selector, removable ingredient checkboxes, and kitchen notes.
 */
export function CustomizationModal({
  item,
  onClose,
  onConfirm,
}: CustomizationModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [removedIngredients, setRemovedIngredients] = useState<string[]>([]);
  const [specialNotes, setSpecialNotes] = useState('');

  useEffect(() => {
    if (item) {
      setQuantity(1);
      setRemovedIngredients([]);
      setSpecialNotes('');
    }
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const toggleIngredient = (ingredient: string) => {
    setRemovedIngredients((prev) =>
      prev.includes(ingredient)
        ? prev.filter((entry) => entry !== ingredient)
        : [...prev, ingredient]
    );
  };

  const lineTotal = item.price * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm(item, quantity, removedIngredients, specialNotes);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#090604]/80 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl border border-[#3E3027] bg-[#1C1511] text-[#F5EFE8] shadow-[0_10px_30px_rgba(0,0,0,0.65)] sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close item details"
          className="chunky-btn absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#3E3027] bg-[#0E0A08]/90 text-[#F5EFE8] hover:bg-[#EA580C]"
        >
          <X className="h-4 w-4" />
        </button>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-y-auto">
          <FoodVisual
            imageUrl={item.imageUrl}
            imageFrameBg={item.imageFrameBg}
            alt={item.name}
            className="h-44 w-full shrink-0 border-b border-[#362A23] sm:h-48"
          />

          <div className="space-y-4 p-4 sm:p-5">
            <div>
              <p className="text-[11px] font-semibold tracking-wide text-[#A89B91]">
                {item.category}
              </p>
              <div className="mt-0.5 flex items-baseline justify-between gap-3">
                <h2
                  id="customize-modal-title"
                  className="font-display text-lg font-extrabold text-[#F5EFE8] sm:text-xl"
                >
                  {item.name}
                </h2>
                <span className="font-display text-sm font-extrabold text-[#FACC15] tabular-nums whitespace-nowrap shrink-0 sm:text-base">
                  {item.price > 0 ? `${item.price.toLocaleString()} ETB` : 'Price TBD'}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#C7B9AD] sm:text-sm">
                {item.description}
              </p>
            </div>

            {item.removableIngredients.length > 0 && (
              <fieldset className="space-y-2 border-t border-[#2E241E] pt-3.5">
                <legend className="font-display text-xs font-bold text-[#F5EFE8] sm:text-sm">
                  Remove ingredients (optional)
                </legend>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {item.removableIngredients.map((ingredient) => {
                    const checked = removedIngredients.includes(ingredient);
                    return (
                      <label
                        key={ingredient}
                        className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
                          checked
                            ? 'border-[#EA580C] bg-[#2F1D14] text-[#FACC15]'
                            : 'border-[#362A23] bg-[#241C18] text-[#D8CBBF] hover:border-[#6D5647]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleIngredient(ingredient)}
                          className="h-3.5 w-3.5 rounded accent-[#EA580C]"
                        />
                        <span>No {ingredient.toLowerCase()}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            )}

            <div className="space-y-1.5 border-t border-[#2E241E] pt-3.5">
              <label
                htmlFor="special-notes-input"
                className="block font-display text-xs font-bold text-[#F5EFE8] sm:text-sm"
              >
                Special notes for our kitchen
              </label>
              <textarea
                id="special-notes-input"
                rows={2}
                value={specialNotes}
                onChange={(e) => setSpecialNotes(e.target.value)}
                placeholder="e.g., Extra crispy, sauce on the side..."
                maxLength={180}
                className="w-full rounded-xl border border-[#3E3027] bg-[#140F0C] px-3 py-2 text-xs text-[#F5EFE8] placeholder:text-[#7D6E63] focus:border-[#EA580C] focus:outline-none sm:text-sm"
              />
            </div>
          </div>

          <div className="sticky bottom-0 flex flex-wrap items-center justify-between gap-3 border-t border-[#2E241E] bg-[#140F0C] px-4 py-3.5 sm:px-5">
            <div className="flex items-center gap-1.5 rounded-full border border-[#3E3027] bg-[#241C18] p-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#F5EFE8] transition-colors hover:bg-[#362A23] disabled:opacity-40"
                disabled={quantity <= 1}
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[1.75rem] text-center font-display text-sm font-extrabold text-[#F5EFE8] tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                aria-label="Increase quantity"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#F5EFE8] transition-colors hover:bg-[#EA580C]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="submit"
              className="chunky-btn chunky-shadow-sm flex-1 rounded-full border border-[#090604] bg-[#EA580C] px-4 py-2.5 text-xs font-extrabold text-white whitespace-nowrap hover:bg-[#DC4E07] sm:text-sm"
            >
              Add to Order ·{' '}
              <span className="tabular-nums">
                {item.price > 0 ? `${lineTotal.toLocaleString()} ETB` : 'Price TBD'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
