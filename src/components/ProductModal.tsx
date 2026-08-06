import React, { useState } from 'react';
import { X, Heart, ShieldCheck, Truck, RefreshCw, ShoppingBag, Zap, Award, Star, Ruler, Info } from 'lucide-react';
import { Product, Currency } from '../types';
import { formatPrice } from '../data/initialCatalog';

interface ProductModalProps {
  product: Product | null;
  currency: Currency;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product, selectedSize?: string, engravingText?: string) => void;
  onBuyNow: (product: Product, selectedSize?: string, engravingText?: string) => void;
}

const RING_SIZES = ['US 5 (15.7mm)', 'US 6 (16.5mm)', 'US 7 (17.3mm)', 'US 8 (18.1mm)', 'US 9 (18.9mm)'];

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  currency,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
}) => {
  if (!product) return null;

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.category === 'Rings' ? RING_SIZES[2] : '');
  const [engravingText, setEngravingText] = useState('');
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-[#141216] border border-[#D4AF37]/30 rounded-3xl overflow-hidden shadow-2xl text-[#FAF8F5]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#1F1C23] text-zinc-400 hover:text-white hover:border-[#D4AF37] border border-zinc-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left Column: Image Gallery */}
          <div className="p-6 bg-[#0D0C0E] border-b md:border-b-0 md:border-r border-zinc-800 flex flex-col justify-between">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#1A181C] border border-zinc-800">
              <img
                src={product.images[activeImage] || product.images[0]}
                alt={product.title}
                className="w-full h-full object-cover"
              />

              <button
                onClick={() => onToggleWishlist(product)}
                className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md border ${
                  isWishlisted ? 'bg-[#D4AF37] text-[#0D0C0E] border-[#D4AF37]' : 'bg-[#0D0C0E]/70 text-white border-zinc-700'
                }`}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-3 mt-4 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                      activeImage === idx ? 'border-[#D4AF37] scale-105' : 'border-zinc-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Product Specs & Ordering */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#E5C158] text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  {product.category}
                </span>
                <span className="bg-[#1A181C] text-zinc-300 text-[10px] font-medium px-2.5 py-0.5 rounded-full border border-zinc-800">
                  SKU: {product.sku}
                </span>
              </div>

              <h2 className="text-2xl font-serif text-white">{product.title}</h2>

              <div className="flex items-center gap-3">
                <div className="text-2xl font-bold text-[#FAF8F5]">
                  {formatPrice(product.price, currency)}
                </div>
                <span className="text-xs text-zinc-400 font-light">
                  Inclusive of 3% GST & Insured Shipping
                </span>
              </div>

              {/* Rating & Stock */}
              <div className="flex items-center gap-4 text-xs text-zinc-300 border-y border-zinc-800/80 py-2.5">
                <div className="flex items-center gap-1 text-[#D4AF37]">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="font-semibold">{product.rating}</span>
                  <span className="text-zinc-500 font-light">({product.reviewsCount} reviews)</span>
                </div>
                <span className="text-zinc-600">•</span>
                <span className={product.stock > 0 ? 'text-emerald-400 font-medium' : 'text-red-400 font-medium'}>
                  {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
                </span>
              </div>

              <p className="text-xs text-zinc-300 leading-relaxed font-light">
                {product.description}
              </p>

              {/* Specifications Box */}
              <div className="bg-[#18161B] border border-zinc-800 rounded-2xl p-3.5 text-xs space-y-1.5">
                <div className="font-semibold text-[#D4AF37] uppercase tracking-wider text-[11px] mb-1">
                  Technical Specifications
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-zinc-300">
                  <div>Metal: <span className="text-white font-medium">{product.metal}</span></div>
                  <div>Purity: <span className="text-white font-medium">{product.purity}</span></div>
                  <div>Gemstone: <span className="text-white font-medium">{product.gemstone}</span></div>
                  <div>Weight: <span className="text-white font-medium">{product.specifications.metalWeight || 'N/A'}</span></div>
                  {product.specifications.stoneCarat && (
                    <div className="col-span-2">Carat: <span className="text-white font-medium">{product.specifications.stoneCarat}</span></div>
                  )}
                  {product.specifications.certification && (
                    <div className="col-span-2">Cert: <span className="text-white font-medium">{product.specifications.certification}</span></div>
                  )}
                </div>
              </div>

              {/* Ring Size Picker if applicable */}
              {product.category === 'Rings' && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-300 font-medium">Select Ring Size:</span>
                    <button
                      onClick={() => setShowSizeGuide(!showSizeGuide)}
                      className="text-[#D4AF37] hover:underline flex items-center gap-1 text-[11px]"
                    >
                      <Ruler className="w-3 h-3" /> Size Guide
                    </button>
                  </div>

                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {RING_SIZES.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`py-1.5 px-2 rounded-xl text-[11px] font-medium border transition-all ${
                          selectedSize === size
                            ? 'bg-[#D4AF37] text-[#0D0C0E] border-[#D4AF37] font-bold'
                            : 'bg-[#18161B] text-zinc-300 border-zinc-800 hover:border-zinc-600'
                        }`}
                      >
                        {size.split(' ')[0]} {size.split(' ')[1]}
                      </button>
                    ))}
                  </div>

                  {showSizeGuide && (
                    <div className="bg-[#211E26] border border-[#D4AF37]/30 p-3 rounded-xl text-[11px] text-zinc-300 space-y-1">
                      <p className="font-semibold text-[#D4AF37]">How to find your ring size:</p>
                      <p>Wrap a thread tightly around your finger base and measure the mm circumference.</p>
                      <p>US 6 = 51.8mm | US 7 = 54.4mm | US 8 = 57.0mm</p>
                    </div>
                  )}
                </div>
              )}

              {/* Custom Laser Engraving */}
              <div className="space-y-1.5">
                <label className="text-xs text-zinc-300 font-medium flex items-center gap-1">
                  <span>Custom Laser Engraving</span>
                  <span className="text-[10px] text-[#D4AF37]">(Complimentary)</span>
                </label>
                <input
                  type="text"
                  maxLength={20}
                  value={engravingText}
                  onChange={(e) => setEngravingText(e.target.value)}
                  placeholder="e.g., A & S 2026 Forever"
                  className="w-full bg-[#18161B] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-zinc-800 space-y-2">
              <div className="grid grid-cols-2 gap-3">
                <button
                  disabled={product.stock <= 0}
                  onClick={() => {
                    onAddToCart(product, selectedSize, engravingText);
                    onClose();
                  }}
                  className="py-3 rounded-xl bg-[#1D1B20] hover:bg-[#28252D] text-zinc-200 hover:text-white border border-zinc-700 hover:border-[#D4AF37] text-xs font-medium transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
                  <span>Add to Cart</span>
                </button>

                <button
                  disabled={product.stock <= 0}
                  onClick={() => {
                    onBuyNow(product, selectedSize, engravingText);
                    onClose();
                  }}
                  className="py-3 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0D0C0E] font-semibold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#D4AF37]/20 cursor-pointer disabled:opacity-50"
                >
                  <Zap className="w-4 h-4 fill-current" />
                  <span>Direct Checkout</span>
                </button>
              </div>

              <div className="flex items-center justify-around text-[10px] text-zinc-400 pt-2 font-light">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-[#D4AF37]" /> BIS Hallmarked
                </span>
                <span className="flex items-center gap-1">
                  <Truck className="w-3 h-3 text-[#D4AF37]" /> Insured Express Delivery
                </span>
                <span className="flex items-center gap-1">
                  <RefreshCw className="w-3 h-3 text-[#D4AF37]" /> 15-Day Free Return
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
