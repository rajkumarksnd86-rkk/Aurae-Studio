import React from 'react';
import { X, RotateCcw, Filter, Check } from 'lucide-react';
import { FilterState } from '../types';

interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onFilterChange: (filters: Partial<FilterState>) => void;
  onResetFilters: () => void;
  totalResults: number;
}

const CATEGORIES = ['All', 'Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Pendants', 'Mangalsutras'];

const METALS = [
  'All',
  '18K Yellow Gold',
  '18K Rose Gold',
  '14K Yellow Gold',
  '925 Sterling Silver',
  'Platinum'
];

const GEMSTONES = [
  'All',
  'Natural Diamond',
  'Emerald',
  'Blue Sapphire',
  'Ruby',
  'South Sea Pearl',
  'Moissanite',
  'Cubic Zirconia'
];

const PURITIES = ['All', '18K', '14K', '22K', '925 Silver', '950 Platinum'];

const OCCASIONS = ['All', 'Wedding', 'Everyday Luxury', 'Engagement', 'Anniversary', 'Gifting', 'Party'];

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  isOpen,
  onClose,
  filters,
  onFilterChange,
  onResetFilters,
  totalResults,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-sm flex justify-end animate-fadeIn">
      <div className="w-full max-w-md bg-[#121014] text-[#FAF8F5] h-full shadow-2xl flex flex-col border-l border-[#D4AF37]/30">
        {/* Header */}
        <div className="p-6 bg-[#18161C] border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-[#D4AF37]" />
            <h3 className="text-sm font-serif font-semibold text-white tracking-widest uppercase">
              Filter Collection ({totalResults})
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onResetFilters}
              className="p-2 text-zinc-400 hover:text-[#D4AF37] text-xs font-medium flex items-center gap-1 transition-colors"
              title="Reset all filters"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
            <button
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-white rounded-full bg-[#211E26] border border-zinc-700"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Filter Controls Scroll Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Sort By */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider">
              Sort By
            </label>
            <select
              value={filters.sortBy}
              onChange={(e) => onFilterChange({ sortBy: e.target.value as any })}
              className="w-full bg-[#1A181C] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-[#D4AF37]"
            >
              <option value="featured">Featured Curations</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Customer Rating</option>
              <option value="newest">Newest Arrivals</option>
            </select>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-[#D4AF37] uppercase tracking-wider">
              <span>Max Price</span>
              <span className="text-white">₹{filters.maxPrice.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min={10000}
              max={200000}
              step={5000}
              value={filters.maxPrice}
              onChange={(e) => onFilterChange({ maxPrice: Number(e.target.value) })}
              className="w-full accent-[#D4AF37] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-zinc-500">
              <span>₹10,000</span>
              <span>₹2,000,000+</span>
            </div>
          </div>

          {/* Category Filter */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider">
              Category
            </label>
            <div className="grid grid-cols-2 gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => onFilterChange({ category: cat })}
                  className={`py-2 px-3 rounded-xl text-xs text-left transition-all border ${
                    filters.category === cat
                      ? 'bg-[#D4AF37] text-[#0D0C0E] border-[#D4AF37] font-bold'
                      : 'bg-[#18161C] text-zinc-300 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Metal Type Filter */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider">
              Metal & Color
            </label>
            <div className="space-y-1.5">
              {METALS.map((metal) => (
                <button
                  key={metal}
                  onClick={() => onFilterChange({ metal })}
                  className={`w-full py-2 px-3 rounded-xl text-xs flex items-center justify-between border transition-all ${
                    filters.metal === metal
                      ? 'bg-[#211E26] text-white border-[#D4AF37]'
                      : 'bg-[#18161C] text-zinc-400 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <span>{metal}</span>
                  {filters.metal === metal && <Check className="w-3.5 h-3.5 text-[#D4AF37]" />}
                </button>
              ))}
            </div>
          </div>

          {/* Gemstone Filter */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider">
              Gemstone
            </label>
            <div className="grid grid-cols-2 gap-2">
              {GEMSTONES.map((gem) => (
                <button
                  key={gem}
                  onClick={() => onFilterChange({ gemstone: gem })}
                  className={`py-2 px-2.5 rounded-xl text-xs text-left transition-all border ${
                    filters.gemstone === gem
                      ? 'bg-[#D4AF37] text-[#0D0C0E] border-[#D4AF37] font-bold'
                      : 'bg-[#18161C] text-zinc-300 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  {gem}
                </button>
              ))}
            </div>
          </div>

          {/* Purity Filter */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider">
              Purity Grade
            </label>
            <div className="flex flex-wrap gap-2">
              {PURITIES.map((p) => (
                <button
                  key={p}
                  onClick={() => onFilterChange({ purity: p })}
                  className={`py-1.5 px-3 rounded-xl text-xs border transition-all ${
                    filters.purity === p
                      ? 'bg-[#D4AF37] text-[#0D0C0E] border-[#D4AF37] font-bold'
                      : 'bg-[#18161C] text-zinc-300 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Occasion Filter */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider">
              Occasion & Gifting
            </label>
            <div className="grid grid-cols-2 gap-2">
              {OCCASIONS.map((occ) => (
                <button
                  key={occ}
                  onClick={() => onFilterChange({ occasion: occ })}
                  className={`py-2 px-2.5 rounded-xl text-xs text-left border transition-all ${
                    filters.occasion === occ
                      ? 'bg-[#D4AF37] text-[#0D0C0E] border-[#D4AF37] font-bold'
                      : 'bg-[#18161C] text-zinc-300 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  {occ}
                </button>
              ))}
            </div>
          </div>

          {/* In Stock Only Checkbox */}
          <div className="pt-2">
            <label className="flex items-center gap-3 text-xs text-zinc-300 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.inStockOnly}
                onChange={(e) => onFilterChange({ inStockOnly: e.target.checked })}
                className="w-4 h-4 accent-[#D4AF37] rounded"
              />
              <span>In Stock Ready to Ship Only</span>
            </label>
          </div>
        </div>

        {/* Footer Apply Button */}
        <div className="p-6 bg-[#18161C] border-t border-zinc-800">
          <button
            onClick={onClose}
            className="w-full py-3.5 rounded-full bg-[#D4AF37] text-[#0D0C0E] font-bold text-xs uppercase tracking-widest hover:bg-[#E5C158] transition-all shadow-xl shadow-[#D4AF37]/20"
          >
            Apply Filters ({totalResults} Results)
          </button>
        </div>
      </div>
    </div>
  );
};
