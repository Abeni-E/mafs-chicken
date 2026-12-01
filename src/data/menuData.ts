import type { BankTransferOption, MenuCategory, MenuItem } from '../types';

/**
 * ============================================================================
 * OWNER QUICK-EDIT DATA: RESTAURANT INFO, HOME SPECIALS & MENU PLACEHOLDERS
 * Update prices, descriptions, contact details, or replace placeholder items
 * once your detailed menu is ready. All prices are in Ethiopian Birr (ETB).
 * ============================================================================
 */

export const RESTAURANT_INFO = {
  name: 'Mafs Chicken',
  tagline: 'Golden crunch, bold flavor, delivered straight from our kitchen to your door.',
  phone: '+251 911 234 567',
  address: 'Bole Michael, Addis Ababa',
  defaultMapCenter: { lat: 8.9896, lng: 38.7895 }, // Bole Michael, Addis Ababa
  hours: 'Open Daily · 11:00 AM – 10:30 PM',
  directDeliveryFee: 100, // Placeholder flat own-rider delivery fee in ETB
  heroImage: '/assets/mafs/chicken-tenders.jpg',
  heroImageAlt: 'Mafs Chicken crispy golden fried chicken strips garnished with fresh parsley',
  logoCrest: '/assets/mafs/logo-crest.png',
  social: {
    tiktok: 'https://www.tiktok.com/@maf_chicken?_r=1&_t=ZS-9Bj4uNuvnE6',
    instagram: 'https://www.instagram.com/mafchicken?knvt=dGR3Y2dwZWNha3o4',
  },
};

/**
 * DESIGN-ONLY BANK TRANSFER PLACEHOLDERS
 * Replace these placeholder account numbers with your live business accounts later.
 */
export const BANK_TRANSFER_OPTIONS: BankTransferOption[] = [
  {
    code: 'cbe',
    name: 'Commercial Bank of Ethiopia (CBE)',
    shortName: 'CBE',
    accountNumber: '1000 4829 1049 2',
    accountName: 'Mafs Chicken PLC',
  },
  {
    code: 'awash',
    name: 'Awash Bank',
    shortName: 'Awash Bank',
    accountNumber: '0132 0489 2110 00',
    accountName: 'Mafs Chicken PLC',
  },
  {
    code: 'oromia',
    name: 'Oromia Bank',
    shortName: 'Oromia Bank',
    accountNumber: '1490 2281 0045 1',
    accountName: 'Mafs Chicken PLC',
  },
  {
    code: 'abyssinia',
    name: 'Bank of Abyssinia',
    shortName: 'Abyssinia',
    accountNumber: '8841 2094 5102',
    accountName: 'Mafs Chicken PLC',
  },
  {
    code: 'dashen',
    name: 'Dashen Bank',
    shortName: 'Dashen Bank',
    accountNumber: '5109 3348 2019 4',
    accountName: 'Mafs Chicken PLC',
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  'Chicken Meals',
  'Sandwiches and Burgers',
  'Sides',
  'Drinks',
  'Desserts',
];

/**
 * Home Page Specials — using usable photos provided by the owner.
 */
export const HOME_SPECIALS: MenuItem[] = [
  {
    id: 'special-double-burger',
    name: 'Double Crispy Chicken Burger',
    category: 'Sandwiches and Burgers',
    price: 0,
    description:
      'Double golden-fried chicken fillets stacked on a toasted bun with crisp lettuce and house sauces.',
    imageUrl: '/assets/mafs/double-burger.jpg',
    imageFrameBg: 'warm',
    removableIngredients: ['House sauce', 'Lettuce', 'Ketchup'],
    highlightNote: 'House Special',
    isPlaceholder: true,
  },
  {
    id: 'special-wraps-tray',
    name: 'Chicken Wrap & Fries Platter',
    category: 'Chicken Meals',
    price: 0,
    description:
      'Grilled crispy chicken wrap bites served with golden fries and creamy garlic & chili dips.',
    imageUrl: '/assets/mafs/wraps-tray.jpg',
    imageFrameBg: 'warm',
    removableIngredients: ['Garlic dip', 'Ketchup', 'Pickles'],
    highlightNote: 'Popular Combo',
    isPlaceholder: true,
  },
  {
    id: 'special-orange-juice',
    name: 'Fresh Orange Juice',
    category: 'Drinks',
    price: 0,
    description:
      'Chilled freshly squeezed orange juice served over ice with a fresh orange wheel.',
    imageUrl: '/assets/mafs/orange-drink.jpg',
    imageFrameBg: 'white',
    removableIngredients: ['Ice cubes', 'Orange slice'],
    highlightNote: 'Fresh Pressed',
    isPlaceholder: true,
  },
  {
    id: 'special-strawberry-drink',
    name: 'Strawberry Mint Cooler',
    category: 'Drinks',
    price: 0,
    description:
      'Refreshing chilled strawberry blend topped with fresh mint leaves and ripe berries.',
    imageUrl: '/assets/mafs/strawberry-drink.jpg',
    imageFrameBg: 'white',
    removableIngredients: ['Fresh mint', 'Ice cubes'],
    highlightNote: 'Chilled Favorite',
    isPlaceholder: true,
  },
];

/**
 * Menu & Order Page Placeholders
 * Replace these placeholders when the detailed menu list is ready.
 */
export const MENU_ITEMS: MenuItem[] = [
  // --- CHICKEN MEALS ---
  {
    id: 'placeholder-chicken-1',
    name: 'Chicken Meal Placeholder 1',
    category: 'Chicken Meals',
    price: 0,
    description: 'Placeholder item — detailed dish name, description, and ETB price coming soon.',
    removableIngredients: ['Option 1 (Placeholder)', 'Option 2 (Placeholder)'],
    isPlaceholder: true,
  },
  {
    id: 'placeholder-chicken-2',
    name: 'Chicken Meal Placeholder 2',
    category: 'Chicken Meals',
    price: 0,
    description: 'Placeholder item — detailed dish name, description, and ETB price coming soon.',
    removableIngredients: ['Option 1 (Placeholder)', 'Option 2 (Placeholder)'],
    isPlaceholder: true,
  },
  {
    id: 'placeholder-chicken-3',
    name: 'Chicken Meal Placeholder 3',
    category: 'Chicken Meals',
    price: 0,
    description: 'Placeholder item — detailed dish name, description, and ETB price coming soon.',
    removableIngredients: ['Option 1 (Placeholder)', 'Option 2 (Placeholder)'],
    isPlaceholder: true,
  },

  // --- SANDWICHES AND BURGERS ---
  {
    id: 'placeholder-burger-1',
    name: 'Sandwich & Burger Placeholder 1',
    category: 'Sandwiches and Burgers',
    price: 0,
    description: 'Placeholder item — detailed dish name, description, and ETB price coming soon.',
    removableIngredients: ['Onions (Placeholder)', 'Sauce (Placeholder)', 'Pickles (Placeholder)'],
    isPlaceholder: true,
  },
  {
    id: 'placeholder-burger-2',
    name: 'Sandwich & Burger Placeholder 2',
    category: 'Sandwiches and Burgers',
    price: 0,
    description: 'Placeholder item — detailed dish name, description, and ETB price coming soon.',
    removableIngredients: ['Onions (Placeholder)', 'Sauce (Placeholder)', 'Pickles (Placeholder)'],
    isPlaceholder: true,
  },
  {
    id: 'placeholder-burger-3',
    name: 'Sandwich & Burger Placeholder 3',
    category: 'Sandwiches and Burgers',
    price: 0,
    description: 'Placeholder item — detailed dish name, description, and ETB price coming soon.',
    removableIngredients: ['Onions (Placeholder)', 'Sauce (Placeholder)'],
    isPlaceholder: true,
  },

  // --- SIDES ---
  {
    id: 'placeholder-side-1',
    name: 'Side Placeholder 1',
    category: 'Sides',
    price: 0,
    description: 'Placeholder item — detailed side dish name, description, and ETB price coming soon.',
    removableIngredients: ['Seasoning (Placeholder)', 'Dipping sauce (Placeholder)'],
    isPlaceholder: true,
  },
  {
    id: 'placeholder-side-2',
    name: 'Side Placeholder 2',
    category: 'Sides',
    price: 0,
    description: 'Placeholder item — detailed side dish name, description, and ETB price coming soon.',
    removableIngredients: ['Seasoning (Placeholder)'],
    isPlaceholder: true,
  },

  // --- DRINKS ---
  {
    id: 'placeholder-drink-1',
    name: 'Drink Placeholder 1',
    category: 'Drinks',
    price: 0,
    description: 'Placeholder item — detailed drink name, size, and ETB price coming soon.',
    removableIngredients: ['Ice (Placeholder)'],
    isPlaceholder: true,
  },
  {
    id: 'placeholder-drink-2',
    name: 'Drink Placeholder 2',
    category: 'Drinks',
    price: 0,
    description: 'Placeholder item — detailed drink name, size, and ETB price coming soon.',
    removableIngredients: ['Ice (Placeholder)'],
    isPlaceholder: true,
  },

  // --- DESSERTS ---
  {
    id: 'placeholder-dessert-1',
    name: 'Dessert Placeholder 1',
    category: 'Desserts',
    price: 0,
    description: 'Placeholder item — detailed dessert name, description, and ETB price coming soon.',
    removableIngredients: ['Topping (Placeholder)'],
    isPlaceholder: true,
  },
  {
    id: 'placeholder-dessert-2',
    name: 'Dessert Placeholder 2',
    category: 'Desserts',
    price: 0,
    description: 'Placeholder item — detailed dessert name, description, and ETB price coming soon.',
    removableIngredients: ['Topping (Placeholder)'],
    isPlaceholder: true,
  },
];
