import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { CategoryNav } from './components/CategoryNav';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { FilterSidebar } from './components/FilterSidebar';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { AccountModal } from './components/AccountModal';
import { AIChatAgent } from './components/AIChatAgent';
import { AdminDashboard } from './components/Admin/AdminDashboard';
import { NotificationToast } from './components/NotificationToast';

import {
  Product,
  CartItem,
  Order,
  StoreSettings,
  FilterState,
  User,
  Currency
} from './types';
import { DEFAULT_STORE_SETTINGS, INITIAL_PRODUCTS } from './data/initialCatalog';
import { Sparkles, SlidersHorizontal, Package, RefreshCw } from 'lucide-react';

export default function App() {
  // State
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>([]);
  const [settings, setSettings] = useState<StoreSettings>(DEFAULT_STORE_SETTINGS);
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>('INR');

  // Customer State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [user, setUser] = useState<User>({
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    phone: '+91 98765 43210',
    isLoggedIn: true,
    savedAddresses: []
  });

  // Filter State
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: 'All',
    metal: 'All',
    gemstone: 'All',
    purity: 'All',
    occasion: 'All',
    minPrice: 10000,
    maxPrice: 200000,
    inStockOnly: false,
    sortBy: 'featured'
  });

  // Modal & Drawer Toggles
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [appliedDiscountPercent, setAppliedDiscountPercent] = useState(0);

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load live products & settings from Express API
  const fetchProductsAndSettings = async () => {
    try {
      const prodRes = await fetch('/api/products');
      if (prodRes.ok) {
        const prodData = await prodRes.json();
        if (prodData.products) setProducts(prodData.products);
      }

      const setRes = await fetch('/api/admin/settings');
      if (setRes.ok) {
        const setData = await setRes.json();
        setSettings(setData);
      }

      const ordRes = await fetch('/api/orders');
      if (ordRes.ok) {
        const ordData = await ordRes.json();
        if (Array.isArray(ordData)) setOrders(ordData);
      }
    } catch (err) {
      console.warn('Backend API connection note, utilizing initialized catalog:', err);
    }
  };

  useEffect(() => {
    fetchProductsAndSettings();
  }, []);

  // Filter Products Logic
  const filteredProducts = products.filter((p) => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const match =
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.metal.toLowerCase().includes(q) ||
        p.gemstone.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q);
      if (!match) return false;
    }

    if (filters.category !== 'All' && p.category !== filters.category) return false;
    if (filters.metal !== 'All' && p.metal !== filters.metal) return false;
    if (filters.gemstone !== 'All' && p.gemstone !== filters.gemstone) return false;
    if (filters.purity !== 'All' && p.purity !== filters.purity) return false;
    if (filters.occasion !== 'All' && p.occasion !== filters.occasion) return false;
    if (p.price > filters.maxPrice) return false;
    if (filters.inStockOnly && p.stock <= 0) return false;

    return true;
  }).sort((a, b) => {
    if (filters.sortBy === 'price-asc') return a.price - b.price;
    if (filters.sortBy === 'price-desc') return b.price - a.price;
    if (filters.sortBy === 'rating') return b.rating - a.rating;
    if (filters.sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
  });

  // Calculate Category Item Counts
  const categoryCounts: Record<string, number> = {
    All: products.length
  };
  products.forEach((p) => {
    categoryCounts[p.category] = (categoryCounts[p.category] || 0) + 1;
  });

  // Wishlist Toggle Handler
  const handleToggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        setToastMessage(`Removed ${product.title} from Wishlist`);
        return prev.filter((item) => item.id !== product.id);
      } else {
        setToastMessage(`Added ${product.title} to Wishlist`);
        return [...prev, product];
      }
    });
  };

  // Add To Cart Handler
  const handleAddToCart = (product: Product, selectedSize?: string, engravingText?: string) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        if (selectedSize) updated[existingIndex].selectedSize = selectedSize;
        if (engravingText) updated[existingIndex].engravingText = engravingText;
        return updated;
      } else {
        return [
          ...prev,
          {
            product,
            quantity: 1,
            selectedSize: selectedSize || (product.category === 'Rings' ? 'US 7' : undefined),
            engravingText
          }
        ];
      }
    });
    setToastMessage(`Added ${product.title} to Bag`);
  };

  // Direct Buy Now Handler
  const handleBuyNow = (product: Product, selectedSize?: string, engravingText?: string) => {
    handleAddToCart(product, selectedSize, engravingText);
    setCartDrawerOpen(false);
    setCheckoutModalOpen(true);
  };

  // Update Cart Item Quantity
  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  // Save for Later Transfer to Wishlist
  const handleSaveForLater = (item: CartItem) => {
    handleToggleWishlist(item.product);
    handleUpdateCartQuantity(item.product.id, -item.quantity);
  };

  // Admin Actions
  const handleAdminSaveProduct = async (productData: Partial<Product>) => {
    try {
      const method = productData.id ? 'PUT' : 'POST';
      const url = productData.id ? `/api/products/${productData.id}` : '/api/products';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
      });

      if (res.ok) {
        await fetchProductsAndSettings();
        setToastMessage('Product Catalog Updated');
      }
    } catch (err) {
      console.error('Failed to save product in admin:', err);
    }
  };

  const handleAdminDeleteProduct = async (id: string) => {
    if (!confirm('Are you sure you want to remove this item from catalog?')) return;
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (res.ok) {
        await fetchProductsAndSettings();
        setToastMessage('Product deleted');
      }
    } catch (err) {
      console.error('Failed to delete product in admin:', err);
    }
  };

  const handleAdminUpdateOrderStatus = async (orderId: string, status: Order['status']) => {
    try {
      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        await fetchProductsAndSettings();
        setToastMessage(`Order ${orderId} status set to ${status}`);
      }
    } catch (err) {
      console.error('Failed to update order status:', err);
    }
  };

  const handleAdminSaveSettings = async (newSettings: StoreSettings) => {
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSettings)
      });
      if (res.ok) {
        setSettings(newSettings);
        setToastMessage('Store Settings Saved');
      }
    } catch (err) {
      console.error('Failed to save settings:', err);
    }
  };

  if (isAdminMode) {
    return (
      <AdminDashboard
        products={products}
        orders={orders}
        settings={settings}
        currency={selectedCurrency}
        onCloseAdmin={() => setIsAdminMode(false)}
        onRefreshData={fetchProductsAndSettings}
        onSaveProduct={handleAdminSaveProduct}
        onDeleteProduct={handleAdminDeleteProduct}
        onUpdateOrderStatus={handleAdminUpdateOrderStatus}
        onSaveSettings={handleAdminSaveSettings}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#0D0C0E] text-[#FAF8F5] flex flex-col font-sans selection:bg-[#D4AF37] selection:text-[#0D0C0E]">
      {/* Toast Notification */}
      <NotificationToast message={toastMessage} onClose={() => setToastMessage(null)} />

      {/* Main Storefront Header */}
      <Header
        cartCount={cart.reduce((s, i) => s + i.quantity, 0)}
        wishlistCount={wishlist.length}
        selectedCurrency={selectedCurrency}
        onSelectCurrency={setSelectedCurrency}
        onOpenCart={() => setCartDrawerOpen(true)}
        onOpenWishlist={() => setAccountModalOpen(true)}
        onOpenAccount={() => setAccountModalOpen(true)}
        onOpenAdmin={() => setIsAdminMode(true)}
        onToggleFilter={() => setFilterDrawerOpen(true)}
        onSearchChange={(search) => setFilters((f) => ({ ...f, search }))}
        searchQuery={filters.search}
        isAdminMode={isAdminMode}
        onToggleAiChat={() => setAiChatOpen(!aiChatOpen)}
      />

      {/* Hero Banner Component */}
      <HeroBanner
        settings={settings}
        onExploreClick={() => {
          const el = document.getElementById('catalog-grid');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenAiAdvisor={() => setAiChatOpen(true)}
      />

      {/* Category Visual Nav Bar */}
      <CategoryNav
        selectedCategory={filters.category}
        onSelectCategory={(category) => setFilters((f) => ({ ...f, category }))}
        categoryCounts={categoryCounts}
      />

      {/* Main Catalog Showcase */}
      <main id="catalog-grid" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* Catalog Header Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Aurae Fine Collection
            </span>
            <h2 className="text-2xl font-serif font-bold text-white tracking-wide">
              {filters.category === 'All' ? 'All Masterpieces' : filters.category} ({filteredProducts.length})
            </h2>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            <button
              onClick={() => setFilterDrawerOpen(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-700 bg-[#161418] hover:border-[#D4AF37] text-xs font-medium text-zinc-200"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Filter & Sort</span>
            </button>

            <select
              value={filters.sortBy}
              onChange={(e) => setFilters((f) => ({ ...f, sortBy: e.target.value as any }))}
              className="bg-[#161418] border border-zinc-700 rounded-full text-xs text-zinc-200 py-2 px-3 focus:outline-none focus:border-[#D4AF37] cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">New Arrivals</option>
            </select>
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-[#141216] border border-zinc-800 rounded-3xl space-y-4">
            <Package className="w-12 h-12 mx-auto stroke-1 text-zinc-600" />
            <h3 className="text-base font-serif text-white">No items found matching your filters.</h3>
            <p className="text-xs text-zinc-400 font-light">
              Try adjusting your price range, metal, or category filters.
            </p>
            <button
              onClick={() =>
                setFilters({
                  search: '',
                  category: 'All',
                  metal: 'All',
                  gemstone: 'All',
                  purity: 'All',
                  occasion: 'All',
                  minPrice: 10000,
                  maxPrice: 200000,
                  inStockOnly: false,
                  sortBy: 'featured'
                })
              }
              className="px-6 py-2.5 rounded-full bg-[#D4AF37] text-[#0D0C0E] font-bold text-xs uppercase"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                currency={selectedCurrency}
                isWishlisted={wishlist.some((w) => w.id === product.id)}
                onToggleWishlist={handleToggleWishlist}
                onQuickView={setQuickViewProduct}
                onAddToCart={handleAddToCart}
                onBuyNow={handleBuyNow}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modals & Drawers */}
      <FilterSidebar
        isOpen={filterDrawerOpen}
        onClose={() => setFilterDrawerOpen(false)}
        filters={filters}
        onFilterChange={(newF) => setFilters((f) => ({ ...f, ...newF }))}
        onResetFilters={() =>
          setFilters({
            search: '',
            category: 'All',
            metal: 'All',
            gemstone: 'All',
            purity: 'All',
            occasion: 'All',
            minPrice: 10000,
            maxPrice: 200000,
            inStockOnly: false,
            sortBy: 'featured'
          })
        }
        totalResults={filteredProducts.length}
      />

      <ProductModal
        product={quickViewProduct}
        currency={selectedCurrency}
        isWishlisted={quickViewProduct ? wishlist.some((w) => w.id === quickViewProduct.id) : false}
        onClose={() => setQuickViewProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
      />

      <CartDrawer
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        items={cart}
        currency={selectedCurrency}
        settings={settings}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={(id) => handleUpdateCartQuantity(id, -999)}
        onSaveForLater={handleSaveForLater}
        onProceedToCheckout={(discount) => {
          setAppliedDiscountPercent(discount);
          setCartDrawerOpen(false);
          setCheckoutModalOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={checkoutModalOpen}
        onClose={() => setCheckoutModalOpen(false)}
        cartItems={cart}
        currency={selectedCurrency}
        settings={settings}
        user={user}
        appliedDiscountPercent={appliedDiscountPercent}
        onOrderPlacedSuccess={() => {
          setCart([]);
          fetchProductsAndSettings();
        }}
      />

      <AccountModal
        isOpen={accountModalOpen}
        onClose={() => setAccountModalOpen(false)}
        user={user}
        currency={selectedCurrency}
        wishlistProducts={wishlist}
        onRemoveFromWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onUpdateUser={(u) => setUser((prev) => ({ ...prev, ...u }))}
      />

      {/* Floating AI Sales Agent Widget */}
      <AIChatAgent
        isOpen={aiChatOpen}
        onToggle={() => setAiChatOpen(!aiChatOpen)}
        currency={selectedCurrency}
        onAddToCart={handleAddToCart}
        onQuickView={setQuickViewProduct}
        onFilterCategory={(category) => {
          setFilters((f) => ({ ...f, category }));
          setAiChatOpen(false);
          const el = document.getElementById('catalog-grid');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Footer */}
      <footer className="bg-[#080709] border-t border-zinc-800/80 text-zinc-400 py-12 px-4 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-xs">
          <div className="space-y-3">
            <h3 className="text-base font-serif font-bold text-white tracking-widest uppercase">
              AURAE STUDIO
            </h3>
            <p className="font-light text-zinc-400 leading-relaxed">
              Curated luxury jewellery handcrafted with 18K solid gold, 950 platinum and certified diamonds.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold text-white uppercase tracking-wider text-[11px] text-[#D4AF37]">
              Customer Service
            </h4>
            <ul className="space-y-1.5 font-light">
              <li><a href="#" className="hover:text-white">Complimentary Ring Sizing</a></li>
              <li><a href="#" className="hover:text-white">15-Day Insured Returns</a></li>
              <li><a href="#" className="hover:text-white">Lifetime Exchange Policy</a></li>
              <li><a href="#" className="hover:text-white">BIS Hallmark Verification</a></li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold text-white uppercase tracking-wider text-[11px] text-[#D4AF37]">
              Categories
            </h4>
            <ul className="space-y-1.5 font-light">
              <li><button onClick={() => setFilters((f) => ({ ...f, category: 'Rings' }))} className="hover:text-white">Solitaire Rings</button></li>
              <li><button onClick={() => setFilters((f) => ({ ...f, category: 'Necklaces' }))} className="hover:text-white">Chokers & Necklaces</button></li>
              <li><button onClick={() => setFilters((f) => ({ ...f, category: 'Earrings' }))} className="hover:text-white">Pearl & Diamond Drops</button></li>
              <li><button onClick={() => setFilters((f) => ({ ...f, category: 'Mangalsutras' }))} className="hover:text-white">Modern Mangalsutra</button></li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold text-white uppercase tracking-wider text-[11px] text-[#D4AF37]">
              Concierge Contact
            </h4>
            <p className="font-light">Email: concierge@auraestudio.com</p>
            <p className="font-light">Toll Free: +91 1800-AURAE-STUDIO</p>
            <p className="font-light text-[11px] text-zinc-500 pt-2">© 2026 Aurae Studio High Jewellery. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
