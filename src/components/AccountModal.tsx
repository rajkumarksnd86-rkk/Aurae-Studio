import React, { useState, useEffect } from 'react';
import { X, User as UserIcon, Package, MapPin, Heart, Phone, Mail, Clock, CheckCircle, Truck } from 'lucide-react';
import { User, Order, Product, Currency } from '../types';
import { formatPrice } from '../data/initialCatalog';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User;
  currency: Currency;
  wishlistProducts: Product[];
  onRemoveFromWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onUpdateUser: (user: Partial<User>) => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  isOpen,
  onClose,
  user,
  currency,
  wishlistProducts,
  onRemoveFromWishlist,
  onAddToCart,
  onUpdateUser,
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'orders' | 'wishlist' | 'addresses' | 'login'>('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  // Passwordless OTP Login State
  const [mobileOrEmail, setMobileOrEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');

  // Fetch customer order history
  useEffect(() => {
    if (user.email) {
      setLoadingOrders(true);
      fetch(`/api/orders?email=${encodeURIComponent(user.email)}`)
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data)) setOrders(data);
        })
        .catch((err) => console.error('Failed to load user orders', err))
        .finally(() => setLoadingOrders(false));
    }
  }, [user.email]);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mobileOrEmail) return;
    setOtpSent(true);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode === '1234' || otpCode.length === 4) {
      onUpdateUser({
        name: mobileOrEmail.includes('@') ? mobileOrEmail.split('@')[0] : 'Valued Customer',
        email: mobileOrEmail.includes('@') ? mobileOrEmail : 'customer@auraestudio.com',
        phone: mobileOrEmail.includes('@') ? '+91 98765 43210' : mobileOrEmail,
        isLoggedIn: true,
      });
      setActiveTab('orders');
      setOtpSent(false);
    } else {
      alert('Enter 1234 to verify test OTP');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-md flex justify-center items-center p-4 sm:p-6 animate-fadeIn">
      <div className="w-full max-w-2xl bg-[#121014] text-[#FAF8F5] rounded-3xl border border-[#D4AF37]/30 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="p-6 bg-[#18161C] border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37]">
              <UserIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-serif font-semibold text-white">
                {user.isLoggedIn ? user.name : 'Account & Orders'}
              </h3>
              <p className="text-xs text-zinc-400 font-light">
                {user.isLoggedIn ? user.email : 'Login via OTP to track orders'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-white rounded-full bg-[#211E26] border border-zinc-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="bg-[#18161C] px-6 border-b border-zinc-800 flex gap-4 text-xs font-medium">
          <button
            onClick={() => setActiveTab('orders')}
            className={`py-3 border-b-2 flex items-center gap-2 transition-colors ${
              activeTab === 'orders' ? 'border-[#D4AF37] text-[#D4AF37]' : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Order History ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('wishlist')}
            className={`py-3 border-b-2 flex items-center gap-2 transition-colors ${
              activeTab === 'wishlist' ? 'border-[#D4AF37] text-[#D4AF37]' : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>Wishlist ({wishlistProducts.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('addresses')}
            className={`py-3 border-b-2 flex items-center gap-2 transition-colors ${
              activeTab === 'addresses' ? 'border-[#D4AF37] text-[#D4AF37]' : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>Saved Addresses</span>
          </button>

          {!user.isLoggedIn && (
            <button
              onClick={() => setActiveTab('login')}
              className={`py-3 border-b-2 flex items-center gap-2 ml-auto transition-colors ${
                activeTab === 'login' ? 'border-[#D4AF37] text-[#D4AF37]' : 'border-transparent text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <span>Login / Signup</span>
            </button>
          )}
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {/* Order History Tab */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              {loadingOrders ? (
                <p className="text-xs text-zinc-400 text-center py-8">Loading order history...</p>
              ) : orders.length === 0 ? (
                <div className="text-center py-12 text-zinc-500 space-y-2">
                  <Package className="w-10 h-10 mx-auto text-zinc-600 stroke-1" />
                  <p className="text-xs text-zinc-400">No previous orders found for {user.email || 'this account'}.</p>
                </div>
              ) : (
                orders.map((ord) => (
                  <div key={ord.id} className="p-4 rounded-2xl bg-[#18161C] border border-zinc-800 space-y-3">
                    <div className="flex justify-between items-center border-b border-zinc-800 pb-2 text-xs">
                      <div>
                        <span className="font-mono text-[#D4AF37] font-semibold">{ord.id}</span>
                        <span className="text-zinc-500 text-[10px] ml-2">
                          {new Date(ord.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#E5C158] uppercase">
                        {ord.status}
                      </span>
                    </div>

                    <div className="space-y-1 text-xs">
                      {ord.items.map((it) => (
                        <div key={it.productId} className="flex justify-between text-zinc-300">
                          <span>{it.title} x{it.quantity}</span>
                          <span className="font-medium text-white">{formatPrice(it.price * it.quantity, currency)}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-zinc-800 flex justify-between items-center text-xs">
                      <div className="text-zinc-400 text-[11px]">
                        Tracking: <span className="font-mono text-zinc-200">{ord.trackingNumber || 'Processing'}</span>
                      </div>
                      <div className="font-bold text-white">
                        Total: <span className="text-[#D4AF37]">{formatPrice(ord.totalAmount, currency)}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Wishlist Tab */}
          {activeTab === 'wishlist' && (
            <div className="space-y-3">
              {wishlistProducts.length === 0 ? (
                <div className="text-center py-12 text-zinc-500">
                  <Heart className="w-10 h-10 mx-auto text-zinc-600 stroke-1" />
                  <p className="text-xs text-zinc-400 mt-2">Your wishlist is empty.</p>
                </div>
              ) : (
                wishlistProducts.map((p) => (
                  <div key={p.id} className="p-3 rounded-2xl bg-[#18161C] border border-zinc-800 flex items-center justify-between gap-4">
                    <img src={p.images[0]} alt={p.title} className="w-14 h-14 rounded-xl object-cover border border-zinc-700" />
                    <div className="flex-1">
                      <h4 className="text-xs font-serif font-semibold text-white">{p.title}</h4>
                      <p className="text-[11px] text-[#D4AF37]">{formatPrice(p.price, currency)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onAddToCart(p)}
                        className="px-3 py-1.5 rounded-xl bg-[#D4AF37] text-[#0D0C0E] text-xs font-semibold uppercase"
                      >
                        Add to Bag
                      </button>
                      <button
                        onClick={() => onRemoveFromWishlist(p)}
                        className="p-1.5 text-zinc-500 hover:text-red-400"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Saved Addresses Tab */}
          {activeTab === 'addresses' && (
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-[#18161C] border border-zinc-800 space-y-1 text-xs">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-white">Primary Residence (Default)</span>
                  <span className="text-[10px] bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#E5C158] px-2 py-0.5 rounded-full">Default</span>
                </div>
                <p className="text-zinc-300">{user.name}</p>
                <p className="text-zinc-400">402, Lotus Towers, Jubilee Hills, Hyderabad - 500033</p>
                <p className="text-zinc-400">Mobile: {user.phone}</p>
              </div>
            </div>
          )}

          {/* Passwordless Mobile/Email OTP Login Tab */}
          {activeTab === 'login' && (
            <div className="max-w-sm mx-auto py-6 space-y-4 text-center">
              <h4 className="text-sm font-serif font-semibold text-white uppercase tracking-wider">
                Passwordless OTP Authentication
              </h4>

              {!otpSent ? (
                <form onSubmit={handleSendOtp} className="space-y-3">
                  <input
                    type="text"
                    required
                    value={mobileOrEmail}
                    onChange={(e) => setMobileOrEmail(e.target.value)}
                    placeholder="Enter Mobile (+91) or Email"
                    className="w-full bg-[#18161B] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#D4AF37]"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-[#D4AF37] text-[#0D0C0E] font-bold text-xs uppercase tracking-wider hover:bg-[#E5C158]"
                  >
                    Send One-Time Passcode (OTP)
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} className="space-y-3">
                  <p className="text-xs text-zinc-400">
                    OTP sent to <strong className="text-white">{mobileOrEmail}</strong> (Use test code: <strong className="text-[#D4AF37]">1234</strong>)
                  </p>
                  <input
                    type="text"
                    maxLength={4}
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    placeholder="Enter 4-digit OTP"
                    className="w-full bg-[#18161B] border border-zinc-800 rounded-xl px-4 py-2.5 text-center font-mono text-sm tracking-widest text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-[#D4AF37] text-[#0D0C0E] font-bold text-xs uppercase tracking-wider hover:bg-[#E5C158]"
                  >
                    Verify & Login
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
