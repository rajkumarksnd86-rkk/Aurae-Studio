import React, { useState } from 'react';
import { Search, Heart, ShoppingBag, User, ShieldCheck, Sparkles, SlidersHorizontal, ArrowRight, Menu, X } from 'lucide-react';
import { Currency } from '../types';
import { CURRENCY_RATES } from '../data/initialCatalog';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  selectedCurrency: Currency;
  onSelectCurrency: (currency: Currency) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAccount: () => void;
  onOpenAdmin: () => void;
  onToggleFilter: () => void;
  onSearchChange: (search: string) => void;
  searchQuery: string;
  isAdminMode: boolean;
  onToggleAiChat: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  wishlistCount,
  selectedCurrency,
  onSelectCurrency,
  onOpenCart,
  onOpenWishlist,
  onOpenAccount,
  onOpenAdmin,
  onToggleFilter,
  onSearchChange,
  searchQuery,
  isAdminMode,
  onToggleAiChat,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#0D0C0E]/95 backdrop-blur-md text-[#FAF8F5] border-b border-[#D4AF37]/20 shadow-xl">
      {/* Top Announcements Bar */}
      <div className="bg-gradient-to-r from-[#1A181C] via-[#2A2418] to-[#1A181C] text-[#E5C158] text-xs py-1.5 px-4 text-center font-medium tracking-widest border-b border-[#D4AF37]/10 flex items-center justify-between">
        <div className="hidden sm:flex items-center gap-2 text-zinc-400 text-[11px]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>BIS Hallmarked Gold & Certified Diamonds</span>
        </div>
        <div className="mx-auto sm:mx-0 flex items-center gap-2">
          <Sparkles className="w-3 h-3 animate-pulse text-[#D4AF37]" />
          <span>COMPLIMENTARY INSURED EXPRESS DELIVERY ON ORDERS OVER ₹30,000</span>
        </div>
        <div className="hidden lg:flex items-center gap-3 text-xs text-zinc-300">
          <span>Call Us: +91 1800-AURAE-STUDIO</span>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Left: Mobile Menu Trigger & Filter Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-zinc-300 hover:text-white p-2"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <button
            onClick={onToggleFilter}
            className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D4AF37]/30 bg-[#161418] hover:border-[#D4AF37] text-xs font-medium text-zinc-200 transition-all shadow-sm"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Filters & Categories</span>
          </button>
        </div>

        {/* Center: Brand Logo */}
        <div className="text-center flex-1 sm:flex-initial">
          <a href="#" className="inline-block group">
            <h1 className="text-2xl sm:text-3xl font-serif tracking-[0.25em] text-[#FAF8F5] uppercase group-hover:text-[#D4AF37] transition-colors">
              AURAE<span className="text-[#D4AF37] font-sans text-xs ml-1 tracking-widest uppercase font-light">STUDIO</span>
            </h1>
            <p className="text-[9px] tracking-[0.35em] text-[#D4AF37]/80 uppercase -mt-0.5">High Jewellery</p>
          </a>
        </div>

        {/* Right: Search, Currency, Wishlist, Cart, Account, Admin */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Search Bar Input (Desktop) */}
          <div className="hidden md:flex relative items-center w-48 lg:w-64">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search diamonds, rings..."
              className="w-full bg-[#1A181C] border border-zinc-800 rounded-full py-1.5 pl-8 pr-4 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-[#D4AF37] transition-all"
            />
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5" />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 text-zinc-500 hover:text-white text-xs"
              >
                ✕
              </button>
            )}
          </div>

          {/* Currency Switcher Dropdown */}
          <div className="relative group">
            <select
              value={selectedCurrency}
              onChange={(e) => onSelectCurrency(e.target.value as Currency)}
              className="bg-[#1A181C] border border-zinc-800 rounded-full text-xs font-medium text-zinc-300 py-1.5 px-2.5 focus:outline-none focus:border-[#D4AF37] cursor-pointer"
            >
              {(Object.keys(CURRENCY_RATES) as Currency[]).map((c) => (
                <option key={c} value={c} className="bg-[#1A181C] text-zinc-200">
                  {c} ({CURRENCY_RATES[c].symbol})
                </option>
              ))}
            </select>
          </div>

          {/* AI Sales Agent Quick Trigger Button */}
          <button
            onClick={onToggleAiChat}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#D4AF37]/20 to-[#9A7B38]/30 border border-[#D4AF37]/50 text-[#E5C158] hover:text-white hover:border-[#D4AF37] text-xs font-medium transition-all shadow-lg hover:shadow-[#D4AF37]/20"
            title="Ask Aurae AI Concierge"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-spin-slow" />
            <span className="hidden lg:inline">AI Advisor</span>
          </button>

          {/* Wishlist Icon */}
          <button
            onClick={onOpenWishlist}
            className="relative p-2 text-zinc-300 hover:text-[#D4AF37] transition-colors"
            title="Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[#D4AF37] text-[#0D0C0E] text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Icon */}
          <button
            onClick={onOpenCart}
            className="relative p-2 text-zinc-300 hover:text-[#D4AF37] transition-colors"
            title="Shopping Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[#D4AF37] text-[#0D0C0E] text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* Customer Account Icon */}
          <button
            onClick={onOpenAccount}
            className="p-2 text-zinc-300 hover:text-[#D4AF37] transition-colors hidden sm:block"
            title="Account & Orders"
          >
            <User className="w-5 h-5" />
          </button>

          {/* Admin Switch Button */}
          <button
            onClick={onOpenAdmin}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all border ${
              isAdminMode
                ? 'bg-[#D4AF37] text-[#0D0C0E] border-[#D4AF37] shadow-lg shadow-[#D4AF37]/30'
                : 'bg-[#1A181C] text-zinc-300 border-zinc-700 hover:border-[#D4AF37]'
            }`}
            title="Toggle Seller Central Admin Panel"
          >
            {isAdminMode ? 'Seller Admin ✓' : 'Seller Central'}
          </button>
        </div>
      </div>

      {/* Mobile Search & Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-800 bg-[#141216] px-4 py-4 space-y-3 animate-fadeIn">
          <div className="relative w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search diamonds, emeralds, rings..."
              className="w-full bg-[#1A181C] border border-zinc-700 rounded-lg py-2 pl-9 pr-4 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-[#D4AF37]"
            />
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-2.5" />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 text-xs">
            <button
              onClick={() => {
                onToggleFilter();
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-2 p-2.5 rounded-lg border border-zinc-700 bg-[#1C1A1E] text-zinc-200"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#D4AF37]" />
              <span>Categories</span>
            </button>
            <button
              onClick={() => {
                onOpenAccount();
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-2 p-2.5 rounded-lg border border-zinc-700 bg-[#1C1A1E] text-zinc-200"
            >
              <User className="w-4 h-4 text-[#D4AF37]" />
              <span>My Orders</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
