export type CategoryType = 'Rings' | 'Necklaces' | 'Earrings' | 'Bracelets' | 'Pendants' | 'Mangalsutras';

export type MetalType = '18K Yellow Gold' | '18K Rose Gold' | '14K Yellow Gold' | '925 Sterling Silver' | 'Platinum';

export type PurityType = '18K' | '14K' | '22K' | '925 Silver' | '950 Platinum';

export type GemstoneType = 'Natural Diamond' | 'Emerald' | 'Blue Sapphire' | 'Ruby' | 'South Sea Pearl' | 'Moissanite' | 'Cubic Zirconia' | 'None';

export type OccasionType = 'Wedding' | 'Everyday Luxury' | 'Engagement' | 'Anniversary' | 'Gifting' | 'Party';

export type Currency = 'INR' | 'USD' | 'EUR' | 'GBP';

export interface ProductSpecifications {
  metalWeight?: string;
  stoneCarat?: string;
  stoneClarity?: string;
  certification?: string;
  dimensions?: string;
}

export interface Product {
  id: string;
  title: string;
  category: CategoryType;
  price: number; // Base price in INR
  metal: MetalType;
  purity: PurityType;
  gemstone: GemstoneType;
  occasion: OccasionType;
  stock: number;
  sku: string;
  rating: number;
  reviewsCount: number;
  images: string[];
  description: string;
  specifications: ProductSpecifications;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  isBestseller?: boolean;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  engravingText?: string;
}

export interface OrderItem {
  productId: string;
  title: string;
  price: number;
  quantity: number;
  image: string;
  selectedSize?: string;
  metal: string;
}

export interface OrderCustomer {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export interface Order {
  id: string;
  customer: OrderCustomer;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  totalAmount: number;
  currency: Currency;
  paymentMethod: 'credit_card' | 'upi' | 'net_banking' | 'cod';
  paymentStatus: 'paid' | 'pending' | 'cod_pending' | 'failed';
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  createdAt: string;
  trackingNumber?: string;
  notes?: string;
}

export interface StoreSettings {
  storeName: string;
  bannerTitle: string;
  bannerSubtitle: string;
  heroImage: string;
  freeShippingThreshold: number; // in INR
  taxPercentage: number;
  paymentMethods: {
    creditCard: boolean;
    upi: boolean;
    netBanking: boolean;
    cod: boolean;
  };
  ownerNotificationEmail: string;
}

export interface FilterState {
  search: string;
  category: string;
  metal: string;
  gemstone: string;
  purity: string;
  occasion: string;
  minPrice: number;
  maxPrice: number;
  inStockOnly: boolean;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  recommendedProducts?: Product[];
  quickActions?: {
    label: string;
    action: 'add_to_cart' | 'view_product' | 'filter_category';
    payload: string;
  }[];
  timestamp: string;
}

export interface SavedAddress {
  id: string;
  title: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface User {
  name: string;
  email: string;
  phone: string;
  isLoggedIn: boolean;
  savedAddresses: SavedAddress[];
}
