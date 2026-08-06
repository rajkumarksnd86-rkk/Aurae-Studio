import React, { useState } from 'react';
import {
  Store,
  Package,
  ShoppingBag,
  Sliders,
  Plus,
  Edit,
  Trash2,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  RefreshCw,
  Search,
  DollarSign,
  ShieldCheck,
  Truck,
  Settings,
  X,
  Eye
} from 'lucide-react';
import { Product, Order, StoreSettings, Currency } from '../../types';
import { formatPrice } from '../../data/initialCatalog';

interface AdminDashboardProps {
  products: Product[];
  orders: Order[];
  settings: StoreSettings;
  currency: Currency;
  onCloseAdmin: () => void;
  onRefreshData: () => void;
  onSaveProduct: (productData: Partial<Product>) => Promise<void>;
  onDeleteProduct: (id: string) => Promise<void>;
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => Promise<void>;
  onSaveSettings: (settings: StoreSettings) => Promise<void>;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  products,
  orders,
  settings,
  currency,
  onCloseAdmin,
  onRefreshData,
  onSaveProduct,
  onDeleteProduct,
  onUpdateOrderStatus,
  onSaveSettings,
}) => {
  const [activeTab, setActiveTab] = useState<'analytics' | 'products' | 'orders' | 'settings'>('analytics');
  const [searchQuery, setSearchQuery] = useState('');

  // Add/Edit Product Modal State
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [showProductModal, setShowProductModal] = useState(false);

  // Settings Local Form State
  const [localSettings, setLocalSettings] = useState<StoreSettings>({ ...settings });
  const [savingSettings, setSavingSettings] = useState(false);

  // Stats
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const totalOrdersCount = orders.length;
  const avgOrderValue = totalOrdersCount > 0 ? Math.round(totalRevenue / totalOrdersCount) : 0;
  const lowStockProducts = products.filter(p => p.stock <= 5);

  const filteredProducts = products.filter(p =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenAddProduct = () => {
    setEditingProduct({
      title: '',
      category: 'Rings',
      price: 25000,
      metal: '18K Yellow Gold',
      purity: '18K',
      gemstone: 'Natural Diamond',
      occasion: 'Everyday Luxury',
      stock: 10,
      sku: `AUR-SKU-${Math.floor(100 + Math.random() * 900)}`,
      description: 'Handcrafted luxury jewelry piece from Aurae Studio.',
      images: ['https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800'],
      specifications: {
        metalWeight: '3.8 grams',
        certification: 'BIS Hallmarked'
      }
    });
    setShowProductModal(true);
  };

  const handleOpenEditProduct = (p: Product) => {
    setEditingProduct({ ...p });
    setShowProductModal(true);
  };

  const handleSubmitProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    await onSaveProduct(editingProduct);
    setShowProductModal(false);
    setEditingProduct(null);
  };

  const handleSaveStoreSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    await onSaveSettings(localSettings);
    setSavingSettings(false);
    alert('Store Settings Saved Successfully!');
  };

  return (
    <div className="min-h-screen bg-[#0A090B] text-[#FAF8F5] flex flex-col font-sans">
      {/* Seller Central Header Bar */}
      <header className="bg-[#141216] border-b border-zinc-800 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Store className="w-6 h-6 text-[#D4AF37]" />
            <h1 className="text-lg font-serif font-bold text-white tracking-wider uppercase">
              AURAE SELLER CENTRAL
            </h1>
          </div>
          <span className="hidden sm:inline px-2.5 py-0.5 rounded-full bg-[#211E26] border border-zinc-700 text-xs text-zinc-300 font-mono">
            Merchant ID: AUR-MERCHANT-8810
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onRefreshData}
            className="p-2 rounded-lg bg-[#1E1B22] text-zinc-300 hover:text-white border border-zinc-700 text-xs flex items-center gap-1"
            title="Refresh Live Database"
          >
            <RefreshCw className="w-4 h-4 text-[#D4AF37]" />
            <span className="hidden sm:inline">Sync Data</span>
          </button>

          <button
            onClick={onCloseAdmin}
            className="px-4 py-2 rounded-full bg-[#D4AF37] text-[#0D0C0E] font-bold text-xs uppercase tracking-wider hover:bg-[#E5C158] transition-all cursor-pointer"
          >
            Return to Storefront
          </button>
        </div>
      </header>

      {/* Admin Layout Body */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Sidebar Nav */}
        <aside className="w-full md:w-64 bg-[#121014] border-r border-zinc-800 p-4 space-y-1">
          <button
            onClick={() => setActiveTab('analytics')}
            className={`w-full p-3 rounded-xl text-xs font-semibold flex items-center gap-3 transition-colors ${
              activeTab === 'analytics'
                ? 'bg-[#211E26] text-[#D4AF37] border border-[#D4AF37]/50'
                : 'text-zinc-400 hover:text-white hover:bg-[#18161C]'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Sales & Analytics</span>
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`w-full p-3 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
              activeTab === 'products'
                ? 'bg-[#211E26] text-[#D4AF37] border border-[#D4AF37]/50'
                : 'text-zinc-400 hover:text-white hover:bg-[#18161C]'
            }`}
          >
            <div className="flex items-center gap-3">
              <Package className="w-4 h-4" />
              <span>Product Inventory</span>
            </div>
            <span className="text-[10px] bg-zinc-800 px-2 py-0.5 rounded-full text-zinc-300">
              {products.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full p-3 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
              activeTab === 'orders'
                ? 'bg-[#211E26] text-[#D4AF37] border border-[#D4AF37]/50'
                : 'text-zinc-400 hover:text-white hover:bg-[#18161C]'
            }`}
          >
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-4 h-4" />
              <span>Orders & Fulfillment</span>
            </div>
            <span className="text-[10px] bg-zinc-800 px-2 py-0.5 rounded-full text-zinc-300">
              {orders.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full p-3 rounded-xl text-xs font-semibold flex items-center gap-3 transition-colors ${
              activeTab === 'settings'
                ? 'bg-[#211E26] text-[#D4AF37] border border-[#D4AF37]/50'
                : 'text-zinc-400 hover:text-white hover:bg-[#18161C]'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Storefront Settings</span>
          </button>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-6 overflow-y-auto space-y-6">
          {/* TAB 1: ANALYTICS & OVERVIEW */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <h2 className="text-xl font-serif font-semibold text-white uppercase tracking-wider">
                Seller Performance Overview
              </h2>

              {/* Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 rounded-2xl bg-[#141216] border border-zinc-800 space-y-2">
                  <div className="flex justify-between items-center text-xs text-zinc-400 font-light">
                    <span>Gross Sales Revenue</span>
                    <DollarSign className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                  <div className="text-2xl font-bold text-white">
                    {formatPrice(totalRevenue, currency)}
                  </div>
                  <div className="text-[10px] text-emerald-400 font-medium">
                    +18.4% vs last month
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#141216] border border-zinc-800 space-y-2">
                  <div className="flex justify-between items-center text-xs text-zinc-400 font-light">
                    <span>Total Orders Placed</span>
                    <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                  <div className="text-2xl font-bold text-white">{totalOrdersCount}</div>
                  <div className="text-[10px] text-zinc-400">100% Verified Transactions</div>
                </div>

                <div className="p-5 rounded-2xl bg-[#141216] border border-zinc-800 space-y-2">
                  <div className="flex justify-between items-center text-xs text-zinc-400 font-light">
                    <span>Average Order Value</span>
                    <TrendingUp className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                  <div className="text-2xl font-bold text-white">
                    {formatPrice(avgOrderValue, currency)}
                  </div>
                  <div className="text-[10px] text-zinc-400">Luxury Segment Basket</div>
                </div>

                <div className="p-5 rounded-2xl bg-[#141216] border border-zinc-800 space-y-2">
                  <div className="flex justify-between items-center text-xs text-zinc-400 font-light">
                    <span>Low Stock Warnings</span>
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="text-2xl font-bold text-amber-400">
                    {lowStockProducts.length} Items
                  </div>
                  <div className="text-[10px] text-zinc-400">Action Required</div>
                </div>
              </div>

              {/* Low Stock Table Warning */}
              {lowStockProducts.length > 0 && (
                <div className="bg-[#141216] border border-amber-500/30 rounded-2xl p-5 space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-amber-400 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" /> Low Stock Inventory Alert
                  </h3>
                  <div className="space-y-2 text-xs">
                    {lowStockProducts.map(p => (
                      <div key={p.id} className="flex justify-between items-center p-2 rounded-xl bg-[#1D1B20]">
                        <span className="font-medium text-white">{p.title} ({p.sku})</span>
                        <span className="text-amber-400 font-bold">{p.stock} remaining</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: PRODUCT INVENTORY MANAGEMENT */}
          {activeTab === 'products' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-xl font-serif font-semibold text-white uppercase tracking-wider">
                  Product Catalog ({products.length})
                </h2>

                <div className="flex gap-3 w-full sm:w-auto">
                  <div className="relative flex-1 sm:w-64">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search SKU, name..."
                      className="w-full bg-[#18161C] border border-zinc-800 rounded-xl py-2 pl-8 pr-3 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                    <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-2.5 top-2.5" />
                  </div>

                  <button
                    onClick={handleOpenAddProduct}
                    className="px-4 py-2 rounded-xl bg-[#D4AF37] text-[#0D0C0E] font-bold text-xs uppercase flex items-center gap-1.5 hover:bg-[#E5C158] transition-all cursor-pointer flex-shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Item</span>
                  </button>
                </div>
              </div>

              {/* Product Inventory Table */}
              <div className="bg-[#141216] border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-zinc-300">
                    <thead className="bg-[#18161C] text-[#D4AF37] uppercase tracking-wider text-[10px] font-semibold">
                      <tr>
                        <th className="p-3.5">Product</th>
                        <th className="p-3.5">Category</th>
                        <th className="p-3.5">Metal / Purity</th>
                        <th className="p-3.5">Price</th>
                        <th className="p-3.5">Stock</th>
                        <th className="p-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800/60">
                      {filteredProducts.map((p) => (
                        <tr key={p.id} className="hover:bg-[#1D1B20]">
                          <td className="p-3.5 flex items-center gap-3">
                            <img src={p.images[0]} alt={p.title} className="w-10 h-10 rounded-lg object-cover border border-zinc-700" />
                            <div>
                              <div className="font-semibold text-white">{p.title}</div>
                              <div className="text-[10px] text-zinc-500">SKU: {p.sku}</div>
                            </div>
                          </td>
                          <td className="p-3.5">{p.category}</td>
                          <td className="p-3.5">{p.metal}</td>
                          <td className="p-3.5 font-bold text-white">{formatPrice(p.price, currency)}</td>
                          <td className="p-3.5">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${p.stock > 5 ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-amber-950 text-amber-400 border border-amber-800'}`}>
                              {p.stock} in stock
                            </span>
                          </td>
                          <td className="p-3.5 text-right space-x-2">
                            <button
                              onClick={() => handleOpenEditProduct(p)}
                              className="p-1.5 rounded-lg bg-[#25222C] text-zinc-300 hover:text-white border border-zinc-700"
                              title="Edit Item"
                            >
                              <Edit className="w-3.5 h-3.5 text-[#D4AF37]" />
                            </button>
                            <button
                              onClick={() => onDeleteProduct(p.id)}
                              className="p-1.5 rounded-lg bg-[#25222C] text-zinc-300 hover:text-red-400 border border-zinc-700"
                              title="Delete Item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ORDERS & FULFILLMENT MANAGEMENT */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <h2 className="text-xl font-serif font-semibold text-white uppercase tracking-wider">
                Fulfillment Central ({orders.length} Orders)
              </h2>

              <div className="bg-[#141216] border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-zinc-300">
                    <thead className="bg-[#18161C] text-[#D4AF37] uppercase tracking-wider text-[10px] font-semibold">
                      <tr>
                        <th className="p-3.5">Order ID</th>
                        <th className="p-3.5">Customer & Shipping Contact</th>
                        <th className="p-3.5">Total Paid</th>
                        <th className="p-3.5">Payment</th>
                        <th className="p-3.5">Fulfillment Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800/60">
                      {orders.map((ord) => (
                        <tr key={ord.id} className="hover:bg-[#1D1B20]">
                          <td className="p-3.5 font-mono text-[#D4AF37] font-bold">{ord.id}</td>
                          <td className="p-3.5">
                            <div className="font-semibold text-white">{ord.customer.name}</div>
                            <div className="text-[10px] text-zinc-400">{ord.customer.email} | {ord.customer.phone}</div>
                            <div className="text-[10px] text-zinc-500">{ord.customer.address}, {ord.customer.pincode}</div>
                          </td>
                          <td className="p-3.5 font-bold text-white">{formatPrice(ord.totalAmount, currency)}</td>
                          <td className="p-3.5 uppercase text-[10px] font-mono text-zinc-300">{ord.paymentMethod}</td>
                          <td className="p-3.5">
                            <select
                              value={ord.status}
                              onChange={(e) => onUpdateOrderStatus(ord.id, e.target.value as any)}
                              className="bg-[#211E26] border border-zinc-700 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                            >
                              <option value="Pending">Pending</option>
                              <option value="Processing">Processing</option>
                              <option value="Shipped">Shipped</option>
                              <option value="Delivered">Delivered</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: STOREFRONT & SITE CONTROL SETTINGS */}
          {activeTab === 'settings' && (
            <form onSubmit={handleSaveStoreSettings} className="space-y-6 max-w-2xl bg-[#141216] border border-zinc-800 rounded-2xl p-6">
              <h2 className="text-xl font-serif font-semibold text-white uppercase tracking-wider border-b border-zinc-800 pb-3">
                Storefront & Payment Controls
              </h2>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="text-zinc-300 font-medium block mb-1">Store Name</label>
                  <input
                    type="text"
                    value={localSettings.storeName}
                    onChange={(e) => setLocalSettings({ ...localSettings, storeName: e.target.value })}
                    className="w-full bg-[#18161B] border border-zinc-800 rounded-xl p-2.5 text-white"
                  />
                </div>

                <div>
                  <label className="text-zinc-300 font-medium block mb-1">Hero Banner Title</label>
                  <input
                    type="text"
                    value={localSettings.bannerTitle}
                    onChange={(e) => setLocalSettings({ ...localSettings, bannerTitle: e.target.value })}
                    className="w-full bg-[#18161B] border border-zinc-800 rounded-xl p-2.5 text-white"
                  />
                </div>

                <div>
                  <label className="text-zinc-300 font-medium block mb-1">Hero Banner Subtitle</label>
                  <textarea
                    rows={2}
                    value={localSettings.bannerSubtitle}
                    onChange={(e) => setLocalSettings({ ...localSettings, bannerSubtitle: e.target.value })}
                    className="w-full bg-[#18161B] border border-zinc-800 rounded-xl p-2.5 text-white"
                  />
                </div>

                <div>
                  <label className="text-zinc-300 font-medium block mb-1">Owner Transactional Notification Email</label>
                  <input
                    type="email"
                    value={localSettings.ownerNotificationEmail}
                    onChange={(e) => setLocalSettings({ ...localSettings, ownerNotificationEmail: e.target.value })}
                    className="w-full bg-[#18161B] border border-zinc-800 rounded-xl p-2.5 text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-zinc-300 font-medium block mb-1">GST Tax Rate (%)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={localSettings.taxPercentage}
                      onChange={(e) => setLocalSettings({ ...localSettings, taxPercentage: Number(e.target.value) })}
                      className="w-full bg-[#18161B] border border-zinc-800 rounded-xl p-2.5 text-white"
                    />
                  </div>

                  <div>
                    <label className="text-zinc-300 font-medium block mb-1">Free Shipping Threshold (₹)</label>
                    <input
                      type="number"
                      value={localSettings.freeShippingThreshold}
                      onChange={(e) => setLocalSettings({ ...localSettings, freeShippingThreshold: Number(e.target.value) })}
                      className="w-full bg-[#18161B] border border-zinc-800 rounded-xl p-2.5 text-white"
                    />
                  </div>
                </div>

                {/* Active Payment Method Toggles */}
                <div className="space-y-2 pt-2 border-t border-zinc-800">
                  <label className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider block">
                    Enabled Payment Gateways
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="flex items-center gap-2 text-zinc-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={localSettings.paymentMethods.upi}
                        onChange={(e) => setLocalSettings({
                          ...localSettings,
                          paymentMethods: { ...localSettings.paymentMethods, upi: e.target.checked }
                        })}
                        className="w-4 h-4 accent-[#D4AF37]"
                      />
                      <span>UPI & QR Payments</span>
                    </label>

                    <label className="flex items-center gap-2 text-zinc-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={localSettings.paymentMethods.creditCard}
                        onChange={(e) => setLocalSettings({
                          ...localSettings,
                          paymentMethods: { ...localSettings.paymentMethods, creditCard: e.target.checked }
                        })}
                        className="w-4 h-4 accent-[#D4AF37]"
                      />
                      <span>Credit / Debit Cards</span>
                    </label>

                    <label className="flex items-center gap-2 text-zinc-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={localSettings.paymentMethods.netBanking}
                        onChange={(e) => setLocalSettings({
                          ...localSettings,
                          paymentMethods: { ...localSettings.paymentMethods, netBanking: e.target.checked }
                        })}
                        className="w-4 h-4 accent-[#D4AF37]"
                      />
                      <span>Net Banking</span>
                    </label>

                    <label className="flex items-center gap-2 text-zinc-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={localSettings.paymentMethods.cod}
                        onChange={(e) => setLocalSettings({
                          ...localSettings,
                          paymentMethods: { ...localSettings.paymentMethods, cod: e.target.checked }
                        })}
                        className="w-4 h-4 accent-[#D4AF37]"
                      />
                      <span>Cash on Delivery (COD)</span>
                    </label>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={savingSettings}
                className="w-full py-3.5 rounded-full bg-[#D4AF37] text-[#0D0C0E] font-bold text-xs uppercase tracking-widest hover:bg-[#E5C158] transition-all shadow-xl shadow-[#D4AF37]/20 cursor-pointer"
              >
                {savingSettings ? 'Saving...' : 'Save Settings Changes'}
              </button>
            </form>
          )}
        </main>
      </div>

      {/* Add / Edit Product Modal */}
      {showProductModal && editingProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#141216] border border-[#D4AF37]/40 rounded-3xl p-6 max-w-xl w-full text-white space-y-4">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
              <h3 className="text-base font-serif font-bold text-[#D4AF37] uppercase">
                {editingProduct.id ? 'Edit Product' : 'Add New Product to Catalog'}
              </h3>
              <button onClick={() => setShowProductModal(false)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitProduct} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-zinc-300 block mb-1">Title *</label>
                  <input
                    type="text"
                    required
                    value={editingProduct.title || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, title: e.target.value })}
                    className="w-full bg-[#18161B] border border-zinc-800 rounded-xl p-2 text-white"
                  />
                </div>

                <div>
                  <label className="text-zinc-300 block mb-1">SKU *</label>
                  <input
                    type="text"
                    required
                    value={editingProduct.sku || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, sku: e.target.value })}
                    className="w-full bg-[#18161B] border border-zinc-800 rounded-xl p-2 text-white"
                  />
                </div>

                <div>
                  <label className="text-zinc-300 block mb-1">Price (INR ₹) *</label>
                  <input
                    type="number"
                    required
                    value={editingProduct.price || 0}
                    onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                    className="w-full bg-[#18161B] border border-zinc-800 rounded-xl p-2 text-white"
                  />
                </div>

                <div>
                  <label className="text-zinc-300 block mb-1">Stock Quantity *</label>
                  <input
                    type="number"
                    required
                    value={editingProduct.stock ?? 10}
                    onChange={(e) => setEditingProduct({ ...editingProduct, stock: Number(e.target.value) })}
                    className="w-full bg-[#18161B] border border-zinc-800 rounded-xl p-2 text-white"
                  />
                </div>

                <div>
                  <label className="text-zinc-300 block mb-1">Category</label>
                  <select
                    value={editingProduct.category || 'Rings'}
                    onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value as any })}
                    className="w-full bg-[#18161B] border border-zinc-800 rounded-xl p-2 text-white"
                  >
                    <option value="Rings">Rings</option>
                    <option value="Necklaces">Necklaces</option>
                    <option value="Earrings">Earrings</option>
                    <option value="Bracelets">Bracelets</option>
                    <option value="Pendants">Pendants</option>
                    <option value="Mangalsutras">Mangalsutras</option>
                  </select>
                </div>

                <div>
                  <label className="text-zinc-300 block mb-1">Metal</label>
                  <input
                    type="text"
                    value={editingProduct.metal || '18K Yellow Gold'}
                    onChange={(e) => setEditingProduct({ ...editingProduct, metal: e.target.value as any })}
                    className="w-full bg-[#18161B] border border-zinc-800 rounded-xl p-2 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-zinc-300 block mb-1">Image URL</label>
                <input
                  type="text"
                  value={editingProduct.images?.[0] || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, images: [e.target.value] })}
                  className="w-full bg-[#18161B] border border-zinc-800 rounded-xl p-2 text-white"
                />
              </div>

              <div>
                <label className="text-zinc-300 block mb-1">Description</label>
                <textarea
                  rows={2}
                  value={editingProduct.description || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                  className="w-full bg-[#18161B] border border-zinc-800 rounded-xl p-2 text-white"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowProductModal(false)}
                  className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-[#D4AF37] text-[#0D0C0E] font-bold uppercase"
                >
                  Save Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
