import React, { useState } from 'react';
import { Heart, Eye, ShoppingBag, Zap, Star, ShieldCheck } from 'lucide-react';
import { Product, Currency } from '../types';
import { formatPrice } from '../data/initialCatalog';

interface ProductCardProps {
  product: Product;
  currency: Currency;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  currency,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
  onBuyNow,
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const isOutOfStock = product.stock <= 0;

  return (
    <div className="group relative bg-[#141216] rounded-2xl border border-zinc-800/80 hover:border-[#D4AF37]/50 transition-all duration-300 flex flex-col overflow-hidden shadow-md hover:shadow-2xl hover:shadow-[#D4AF37]/10">
      {/* Product Image Stage */}
      <div
        className="relative aspect-square overflow-hidden bg-[#1D1B20] cursor-pointer"
        onClick={() => onQuickView(product)}
        onMouseEnter={() => product.images.length > 1 && setCurrentImageIndex(1)}
        onMouseLeave={() => setCurrentImageIndex(0)}
      >
        <img
          src={product.images[currentImageIndex] || product.images[0]}
          alt={product.title}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isBestseller && (
            <span className="bg-[#D4AF37] text-[#0D0C0E] text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-md">
              Bestseller
            </span>
          )}
          {product.isNewArrival && (
            <span className="bg-[#1A181C]/90 text-[#E5C158] border border-[#D4AF37]/40 text-[10px] font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wider backdrop-blur-md">
              New Arrival
            </span>
          )}
          <span className="bg-[#0D0C0E]/80 text-zinc-300 text-[10px] font-medium px-2 py-0.5 rounded-full backdrop-blur-sm border border-zinc-700/50">
            {product.metal}
          </span>
        </div>

        {/* Top Right Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full border backdrop-blur-md transition-all z-10 cursor-pointer ${
            isWishlisted
              ? 'bg-[#D4AF37] border-[#D4AF37] text-[#0D0C0E]'
              : 'bg-[#0D0C0E]/60 border-zinc-700 text-zinc-300 hover:text-white hover:border-[#D4AF37]'
          }`}
          title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Hover Quick Action Layer */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="flex-1 py-2 rounded-xl bg-[#0D0C0E]/90 text-zinc-200 hover:text-white border border-zinc-700 hover:border-[#D4AF37] text-xs font-medium backdrop-blur-md transition-all flex items-center justify-center gap-1.5 shadow-lg"
          >
            <Eye className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Quick View</span>
          </button>
        </div>

        {/* Out of stock overlay */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-[#0D0C0E]/80 backdrop-blur-xs flex items-center justify-center z-20">
            <span className="bg-red-900/80 border border-red-500/50 text-red-200 text-xs font-semibold px-4 py-1.5 rounded-full tracking-wider uppercase">
              Sold Out
            </span>
          </div>
        )}
      </div>

      {/* Product Content & Details */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Category & Gemstone */}
          <div className="flex items-center justify-between text-[11px] text-zinc-400 font-light mb-1">
            <span>{product.category}</span>
            {product.gemstone !== 'None' && (
              <span className="text-[#E5C158] font-medium">• {product.gemstone}</span>
            )}
          </div>

          {/* Title */}
          <h3
            onClick={() => onQuickView(product)}
            className="text-sm font-serif font-medium text-[#FAF8F5] group-hover:text-[#D4AF37] transition-colors cursor-pointer line-clamp-1"
          >
            {product.title}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mt-1.5">
            <div className="flex items-center text-[#D4AF37]">
              <Star className="w-3 h-3 fill-current" />
              <span className="text-xs font-medium ml-1 text-zinc-200">{product.rating}</span>
            </div>
            <span className="text-[10px] text-zinc-500 font-light">({product.reviewsCount} reviews)</span>
          </div>
        </div>

        {/* Price & Buy Actions */}
        <div className="pt-2 border-t border-zinc-800/80 space-y-2.5">
          <div className="flex items-baseline justify-between">
            <div className="text-base font-semibold text-[#FAF8F5] tracking-tight">
              {formatPrice(product.price, currency)}
            </div>
            <span className="text-[10px] text-zinc-400 font-light flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-[#D4AF37]" /> {product.purity}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              disabled={isOutOfStock}
              onClick={() => onAddToCart(product)}
              className="py-2 rounded-xl bg-[#1D1B20] hover:bg-[#28252D] text-zinc-200 hover:text-white border border-zinc-700 hover:border-[#D4AF37] text-xs font-medium transition-all flex items-center justify-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Add to Cart</span>
            </button>

            <button
              disabled={isOutOfStock}
              onClick={() => onBuyNow(product)}
              className="py-2 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0D0C0E] font-semibold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-1 shadow-md shadow-[#D4AF37]/20 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5 fill-current" />
              <span>Buy Now</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
