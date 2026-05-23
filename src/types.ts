export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: 'Hoodies' | 'Outerwear' | 'Pants' | 'Accessories';
  collection: string; // e.g. "DROP 001 — OBSIDIAN DISCORD"
  image: string;
  description: string;
  details: string[];
  sizes: string[];
  colors: string[];
  isNew?: boolean;
  sale?: boolean;
  stockQty: number; // For drop-countdown/scarcity aura
  specs: {
    material: string;
    fit: string;
    weight: string;
  };
}

export interface CartItem {
  id: string; // unique hash of productId + size + color
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface Review {
  id: string;
  author: string;
  text: string;
  rating: number; // 1-5
  date: string;
}

export interface CheckoutState {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  paymentMethod: 'card' | 'crypto' | 'applepay' | 'cybercard';
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
  cryptoWallet: string;
  discountCode: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
