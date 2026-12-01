/**
 * Shared TypeScript types for Mafs Chicken storefront and ordering system.
 */

export type PageRoute = 'home' | 'menu' | 'checkout';

export type MenuCategory =
  | 'Chicken Meals'
  | 'Sandwiches and Burgers'
  | 'Sides'
  | 'Drinks'
  | 'Desserts';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number; // Currency: Ethiopian Birr (ETB); 0 indicates placeholder price TBD
  description: string;
  imageUrl?: string;
  imageFrameBg?: 'warm' | 'white';
  removableIngredients: string[];
  highlightNote?: string;
  isPlaceholder?: boolean;
}

export interface CartItem {
  cartItemId: string;
  menuItem: MenuItem;
  quantity: number;
  removedIngredients: string[];
  specialNotes: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  dateLabel: string;
  comment: string;
  visitMeta: string;
}

export type PaymentMethod = 'delivery' | 'bank_transfer';

export type BankCode = 'cbe' | 'awash' | 'oromia' | 'abyssinia' | 'dashen';

export interface BankTransferOption {
  code: BankCode;
  name: string;
  shortName: string;
  accountNumber: string;
  accountName: string;
}

export interface LatLngPoint {
  lat: number;
  lng: number;
}

export interface CheckoutDetails {
  fullName: string;
  phoneNumber: string;
  deliveryAddress: string;
  deliveryInstructions: string;
  coordinates?: LatLngPoint;
}

export interface OrderReceipt {
  orderNumber: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  customer: CheckoutDetails;
  paymentMethod: PaymentMethod;
  selectedBankName?: string;
  transactionRef: string;
  placedAt: string;
}
