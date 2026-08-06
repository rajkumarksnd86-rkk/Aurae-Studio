import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, Tag, ShieldCheck, ArrowRight, ShoppingBag, Sparkles } from 'lucide-react';
import { CartItem, Currency, StoreSettings } from '../types';
import { formatPrice } from '../data/initialCatalog';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  currency: Currency;
  settings: StoreSettings;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onSaveForLater: (item: CartItem) => void;
  onProceedToCheckout: (appliedDiscount: number) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  currency,
  settings,
  onUpdateQuantity,
  onRemoveItem,
  onSaveForLater,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discountAmount = Math.round(subtotal * (discountPercent / 100));
  const subtotalAfterDiscount = subtotal - discountAmount;
  const taxAmount = Math.round(subtotalAfterDiscount * (settings.taxPercentage / 100));
  const freeShippingThreshold = settings.freeShippingThreshold || 30000;
  const isFreeShipping = subtotalAfterDiscount >= freeShippingThreshold;
  const shippingFee = isFreeShipping ? 0 : 500;
  const grandTotal = subtotalAfterDiscount + taxAmount + shippingFee;

  const shippingProgress = Math.min(100, Math.round((subtotalAfterDiscount / freeShippingThreshold) * 100));

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.trim().toUpperCase() === 'AURAE10') {
      setDiscountPercent(10);
      setCouponSuccess('10% Luxury Coupon Applied!');
      setCouponError('');
    } else {
      setCouponError('Invalid coupon code. Try "AURAE10"');
      setCouponSuccess('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/75 backdrop-blur-sm flex justify-end animate-fadeIn">
      <div className="w-full max-w-md bg-[#121014] text-[#FAF8F5] h-full shadow-2xl flex flex-col border-l border-[#D4AF37]/30">
        {/* Header */}
        <div className="p-6 bg-[#18161C] border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
            <h3 className="text-base font-serif font-semibold text-white tracking-wider">
              Your Aurae Bag ({items.reduce((a, b) => a + b.quantity, 0)})
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-white rounded-full bg-[#211E26] border border-zinc-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Free Shipping Meter */}
        <div className="bg-[#1C1922] px-6 py-3 border-b border-zinc-800">
          <div className="flex justify-between text-xs mb-1.5 font-light">
            <span className="text-zinc-300">
              {isFreeShipping ? (
                <span className="text-[#D4AF37] font-semibold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> You qualify for FREE Insured Express Delivery!
                </span>
              ) : (
                <>Add <span className="text-white font-semibold">{formatPrice(freeShippingThreshold - subtotalAfterDiscount, currency)}</span> for FREE Shipping</>
              )}
            </span>
            <span className="text-[#D4AF37] font-semibold">{shippingProgress}%</span>
          </div>
          <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#9A7B38] to-[#D4AF37] transition-all duration-500"
              style={{ width: `${shippingProgress}%` }}
            />
          </div>
        </div>

        {/* Item List Scroll Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-16 space-y-4 text-zinc-500">
              <ShoppingBag className="w-12 h-12 mx-auto stroke-1 text-zinc-600" />
              <p className="text-sm font-light text-zinc-400">Your shopping bag is empty.</p>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-[#D4AF37] text-[#0D0C0E] font-semibold text-xs uppercase tracking-wider hover:bg-[#E5C158] transition-all"
              >
                Explore High Jewellery
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.product.id}
                className="p-4 rounded-2xl bg-[#18161C] border border-zinc-800 flex gap-4 relative group"
              >
                <img
                  src={item.product.images[0]}
                  alt={item.product.title}
                  className="w-20 h-20 rounded-xl object-cover border border-zinc-700 bg-zinc-900 flex-shrink-0"
                />

                <div className="flex-1 space-y-1">
                  <div className="flex justify-between items-start">
                    <h4 className="text-xs font-serif font-semibold text-white line-clamp-1 pr-4">
                      {item.product.title}
                    </h4>
                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="text-zinc-500 hover:text-red-400 transition-colors p-1"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-[11px] text-zinc-400 font-light">
                    {item.product.metal} {item.selectedSize ? `• ${item.selectedSize}` : ''}
                  </p>

                  {item.engravingText && (
                    <p className="text-[10px] text-[#D4AF37] font-mono italic">
                      Engraved: "{item.engravingText}"
                    </p>
                  )}

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center border border-zinc-700 rounded-lg bg-[#211E26] overflow-hidden">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, -1)}
                        className="px-2 py-1 text-zinc-400 hover:text-white"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-medium text-white">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, 1)}
                        className="px-2 py-1 text-zinc-400 hover:text-white"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="text-xs font-semibold text-white">
                      {formatPrice(item.product.price * item.quantity, currency)}
                    </div>
                  </div>

                  <button
                    onClick={() => onSaveForLater(item)}
                    className="text-[10px] text-zinc-400 hover:text-[#D4AF37] transition-colors pt-1 block"
                  >
                    Save for Later
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary & Checkout CTA */}
        {items.length > 0 && (
          <div className="p-6 bg-[#18161C] border-t border-zinc-800 space-y-4">
            {/* Promo Coupon Form */}
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Coupon (e.g. AURAE10)"
                  className="w-full bg-[#211E26] border border-zinc-700 rounded-xl px-3 py-2 text-xs text-white uppercase placeholder-zinc-500 focus:outline-none focus:border-[#D4AF37]"
                />
                <Tag className="w-3.5 h-3.5 text-zinc-500 absolute right-3 top-2.5" />
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#282430] hover:bg-[#322E3C] border border-zinc-600 text-xs text-zinc-200 font-medium transition-colors"
              >
                Apply
              </button>
            </form>
            {couponSuccess && <p className="text-[11px] text-emerald-400 font-medium">{couponSuccess}</p>}
            {couponError && <p className="text-[11px] text-red-400 font-medium">{couponError}</p>}

            {/* Price Calculations */}
            <div className="space-y-1.5 text-xs text-zinc-300 font-light border-t border-zinc-800 pt-3">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium text-white">{formatPrice(subtotal, currency)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-400 font-medium">
                  <span>10% Luxury Discount</span>
                  <span>-{formatPrice(discountAmount, currency)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Estimated GST ({settings.taxPercentage}%)</span>
                <span>{formatPrice(taxAmount, currency)}</span>
              </div>
              <div className="flex justify-between">
                <span>Insured Express Shipping</span>
                <span>{isFreeShipping ? <span className="text-emerald-400 font-medium">FREE</span> : formatPrice(shippingFee, currency)}</span>
              </div>
              <div className="flex justify-between text-sm font-semibold text-[#FAF8F5] pt-2 border-t border-zinc-800">
                <span>Total Amount</span>
                <span className="text-[#D4AF37] text-base">{formatPrice(grandTotal, currency)}</span>
              </div>
            </div>

            <button
              onClick={() => onProceedToCheckout(discountPercent)}
              className="w-full py-4 rounded-full bg-[#D4AF37] text-[#0D0C0E] font-bold text-xs uppercase tracking-widest hover:bg-[#E5C158] transition-all shadow-xl shadow-[#D4AF37]/20 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="text-center text-[10px] text-zinc-500 flex items-center justify-center gap-1">
              <ShieldCheck className="w-3 h-3 text-[#D4AF37]" /> Encrypted 256-Bit SSL Checkout Security
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
