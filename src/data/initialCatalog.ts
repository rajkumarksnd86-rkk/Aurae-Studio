import { Product, StoreSettings, Order } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'aur-001',
    title: 'The Solitaire Aura Ring',
    category: 'Rings',
    price: 48500,
    metal: '18K Yellow Gold',
    purity: '18K',
    gemstone: 'Natural Diamond',
    occasion: 'Engagement',
    stock: 12,
    sku: 'AUR-RNG-001',
    rating: 4.9,
    reviewsCount: 42,
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'An iconic 0.75-carat round brilliant diamond set atop a fluid 18K solid yellow gold band. Engineered for maximum fire and light refraction.',
    specifications: {
      metalWeight: '3.80 grams',
      stoneCarat: '0.75 ct',
      stoneClarity: 'VVS1 / E-F Color',
      certification: 'SGL / IGI Certified',
      dimensions: 'Band Width: 2.1mm'
    },
    isFeatured: true,
    isBestseller: true,
    createdAt: '2026-01-15T10:00:00Z'
  },
  {
    id: 'aur-002',
    title: 'Verdant Empress Emerald Ring',
    category: 'Rings',
    price: 64000,
    metal: '18K Yellow Gold',
    purity: '18K',
    gemstone: 'Emerald',
    occasion: 'Anniversary',
    stock: 5,
    sku: 'AUR-RNG-002',
    rating: 4.8,
    reviewsCount: 19,
    images: [
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'A vivid Zambian emerald cradled in a handcrafted 18K yellow gold halo, accented with pave-set natural micro-diamonds.',
    specifications: {
      metalWeight: '4.20 grams',
      stoneCarat: '1.20 ct Emerald + 0.25 ct Diamond',
      stoneClarity: 'AAA Grade Zambian Emerald',
      certification: 'SGL Certified',
      dimensions: 'Crown Size: 10mm x 8mm'
    },
    isFeatured: true,
    isNewArrival: true,
    createdAt: '2026-02-01T10:00:00Z'
  },
  {
    id: 'aur-003',
    title: 'Celeste Diamond Choker Necklace',
    category: 'Necklaces',
    price: 125000,
    metal: '18K Rose Gold',
    purity: '18K',
    gemstone: 'Natural Diamond',
    occasion: 'Wedding',
    stock: 3,
    sku: 'AUR-NCK-001',
    rating: 5.0,
    reviewsCount: 14,
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Cascading floral motifs handcrafted in 18K rose gold, encrusted with 142 ethically sourced round brilliant diamonds.',
    specifications: {
      metalWeight: '18.50 grams',
      stoneCarat: '2.40 ct total diamonds',
      stoneClarity: 'VVS / VS',
      certification: 'IGI International Certificate',
      dimensions: 'Length: 16 inches + 2 inch extension'
    },
    isFeatured: true,
    isBestseller: true,
    createdAt: '2026-01-20T10:00:00Z'
  },
  {
    id: 'aur-004',
    title: 'Lumière South Sea Pearl Drop Earrings',
    category: 'Earrings',
    price: 32000,
    metal: '18K Yellow Gold',
    purity: '18K',
    gemstone: 'South Sea Pearl',
    occasion: 'Everyday Luxury',
    stock: 8,
    sku: 'AUR-ERG-001',
    rating: 4.7,
    reviewsCount: 28,
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Lustrous 10mm South Sea white pearls suspended from delicate 18K yellow gold studs adorned with diamond accents.',
    specifications: {
      metalWeight: '3.10 grams',
      stoneCarat: '0.12 ct Diamonds',
      stoneClarity: 'Pearl Luster: AAA Top Grade',
      certification: 'Aurae Certificate of Authenticity',
      dimensions: 'Drop length: 22mm'
    },
    isNewArrival: true,
    createdAt: '2026-02-10T10:00:00Z'
  },
  {
    id: 'aur-005',
    title: 'Sapphire Royal Halo Tennis Bracelet',
    category: 'Bracelets',
    price: 89000,
    metal: '925 Sterling Silver',
    purity: '925 Silver',
    gemstone: 'Blue Sapphire',
    occasion: 'Party',
    stock: 6,
    sku: 'AUR-BRC-001',
    rating: 4.9,
    reviewsCount: 31,
    images: [
      'https://images.unsplash.com/photo-1611591475281-8d2813298c41?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'A continuous band of velvety Ceylon blue sapphires individually set in polished rhodium-plated sterling silver.',
    specifications: {
      metalWeight: '12.40 grams',
      stoneCarat: '6.50 ct total Blue Sapphire',
      stoneClarity: 'Natural Deep Royal Blue',
      certification: 'GIA Gem Lab Verified',
      dimensions: 'Length: 7.0 inches'
    },
    isFeatured: false,
    createdAt: '2026-01-05T10:00:00Z'
  },
  {
    id: 'aur-006',
    title: 'Aethel Modern Diamond Mangalsutra',
    category: 'Mangalsutras',
    price: 54000,
    metal: '18K Yellow Gold',
    purity: '18K',
    gemstone: 'Natural Diamond',
    occasion: 'Wedding',
    stock: 10,
    sku: 'AUR-MNG-001',
    rating: 4.9,
    reviewsCount: 56,
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'A contemporary blend of sacred black spinach beads and a geometric diamond pendant in 18K solid gold.',
    specifications: {
      metalWeight: '5.20 grams',
      stoneCarat: '0.45 ct Diamonds',
      stoneClarity: 'VVS-VS / GH Color',
      certification: 'BIS Hallmarked 750 Gold',
      dimensions: 'Chain Length: 18 inches'
    },
    isBestseller: true,
    createdAt: '2026-01-18T10:00:00Z'
  },
  {
    id: 'aur-007',
    title: 'Elysian Diamond Solitaire Pendant',
    category: 'Pendants',
    price: 36500,
    metal: '18K Yellow Gold',
    purity: '18K',
    gemstone: 'Natural Diamond',
    occasion: 'Gifting',
    stock: 15,
    sku: 'AUR-PND-001',
    rating: 4.8,
    reviewsCount: 37,
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'A timeless 0.40 ct brilliant cut diamond floating on an ultra-slim 18K yellow gold Singapore link chain.',
    specifications: {
      metalWeight: '2.80 grams',
      stoneCarat: '0.40 ct',
      stoneClarity: 'VVS2 / E Color',
      certification: 'SGL Certified',
      dimensions: 'Chain Length: 16-18 inches adjustable'
    },
    isNewArrival: true,
    createdAt: '2026-02-05T10:00:00Z'
  },
  {
    id: 'aur-008',
    title: 'Rouge Passion Ruby Cocktail Ring',
    category: 'Rings',
    price: 72000,
    metal: '18K Rose Gold',
    purity: '18K',
    gemstone: 'Ruby',
    occasion: 'Party',
    stock: 4,
    sku: 'AUR-RNG-003',
    rating: 4.9,
    reviewsCount: 22,
    images: [
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'A striking oval-cut Burmese ruby framed by vintage-inspired marquise and round diamond sunburst accents.',
    specifications: {
      metalWeight: '4.80 grams',
      stoneCarat: '1.80 ct Ruby + 0.35 ct Diamonds',
      stoneClarity: 'Pigeon Blood Red Ruby',
      certification: 'IGI Gem Lab Certificate',
      dimensions: 'Crown height: 12mm'
    },
    isFeatured: true,
    createdAt: '2026-01-28T10:00:00Z'
  },
  {
    id: 'aur-009',
    title: 'Aurae Minimalist Stackable Gold Bands',
    category: 'Rings',
    price: 19500,
    metal: '14K Yellow Gold',
    purity: '14K',
    gemstone: 'Cubic Zirconia',
    occasion: 'Everyday Luxury',
    stock: 25,
    sku: 'AUR-RNG-004',
    rating: 4.6,
    reviewsCount: 88,
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Set of 3 slender 14K gold textured stackable rings designed for light, everyday elegance.',
    specifications: {
      metalWeight: '3.20 grams (Set of 3)',
      stoneCarat: 'Micro pavé accent stones',
      certification: 'BIS Hallmarked',
      dimensions: 'Width per band: 1.2mm'
    },
    isBestseller: true,
    createdAt: '2026-01-02T10:00:00Z'
  },
  {
    id: 'aur-010',
    title: 'Serenade Solitaire Platinum Band',
    category: 'Rings',
    price: 58000,
    metal: 'Platinum',
    purity: '950 Platinum',
    gemstone: 'Moissanite',
    occasion: 'Engagement',
    stock: 7,
    sku: 'AUR-RNG-005',
    rating: 4.9,
    reviewsCount: 17,
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Pure 950 Platinum band highlighting a 1.0 ct brilliant forever-one moissanite stone in a knife-edge setting.',
    specifications: {
      metalWeight: '5.80 grams 950 Platinum',
      stoneCarat: '1.0 ct Moissanite',
      stoneClarity: 'VVS1 / DEF Colorless',
      certification: 'GRA Certificate',
      dimensions: 'Band Width: 2.5mm'
    },
    createdAt: '2026-02-02T10:00:00Z'
  }
];

export const DEFAULT_STORE_SETTINGS: StoreSettings = {
  storeName: 'Aurae Studio',
  bannerTitle: 'ELEGANCE UNVEILED • NEW COLLECTION 2026',
  bannerSubtitle: 'Handcrafted High Jewellery in 18K Solid Gold, Platinum & Certified Diamonds',
  heroImage: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1600',
  freeShippingThreshold: 30000,
  taxPercentage: 3.0, // 3% GST on Gold/Diamond Jewellery
  paymentMethods: {
    creditCard: true,
    upi: true,
    netBanking: true,
    cod: true
  },
  ownerNotificationEmail: 'Rajkumar.k.snd86@gmail.com'
};

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'AUR-ORD-8821',
    customer: {
      name: 'Priya Sharma',
      email: 'priya.sharma@example.com',
      phone: '+91 98765 43210',
      address: '402, Lotus Towers, Jubilee Hills',
      city: 'Hyderabad',
      state: 'Telangana',
      pincode: '500033'
    },
    items: [
      {
        productId: 'aur-001',
        title: 'The Solitaire Aura Ring',
        price: 48500,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800',
        selectedSize: 'US 7 (17.3mm)',
        metal: '18K Yellow Gold'
      }
    ],
    subtotal: 48500,
    tax: 1455,
    shipping: 0,
    totalAmount: 49955,
    currency: 'INR',
    paymentMethod: 'upi',
    paymentStatus: 'paid',
    status: 'Processing',
    createdAt: '2026-08-05T14:30:00Z',
    trackingNumber: 'DEL-AURA-99201'
  },
  {
    id: 'AUR-ORD-8820',
    customer: {
      name: 'Vikramaditya Roy',
      email: 'v.roy@example.com',
      phone: '+91 91234 56789',
      address: '7B, Park Street Mansions',
      city: 'Kolkata',
      state: 'West Bengal',
      pincode: '700016'
    },
    items: [
      {
        productId: 'aur-004',
        title: 'Lumière South Sea Pearl Drop Earrings',
        price: 32000,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800',
        metal: '18K Yellow Gold'
      }
    ],
    subtotal: 32000,
    tax: 960,
    shipping: 0,
    totalAmount: 32960,
    currency: 'INR',
    paymentMethod: 'credit_card',
    paymentStatus: 'paid',
    status: 'Shipped',
    createdAt: '2026-08-04T11:15:00Z',
    trackingNumber: 'BLUE-AURA-88123'
  }
];

// Helper currency rate conversions (relative to INR base)
export const CURRENCY_RATES = {
  INR: { symbol: '₹', rate: 1, code: 'INR' },
  USD: { symbol: '$', rate: 0.012, code: 'USD' },
  EUR: { symbol: '€', rate: 0.011, code: 'EUR' },
  GBP: { symbol: '£', rate: 0.0095, code: 'GBP' }
};

export function formatPrice(priceInINR: number, currency: keyof typeof CURRENCY_RATES = 'INR'): string {
  const conf = CURRENCY_RATES[currency] || CURRENCY_RATES.INR;
  const converted = Math.round(priceInINR * conf.rate);
  return `${conf.symbol}${converted.toLocaleString('en-US')}`;
}
