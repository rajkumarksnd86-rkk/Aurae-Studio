import React from 'react';
import { CategoryType } from '../types';

interface CategoryNavProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  categoryCounts: Record<string, number>;
}

const CATEGORY_ITEMS: { name: string; label: string; iconUrl: string }[] = [
  { name: 'All', label: 'All Catalog', iconUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=200' },
  { name: 'Rings', label: 'Diamond Rings', iconUrl: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=200' },
  { name: 'Necklaces', label: 'Chokers & Chains', iconUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=200' },
  { name: 'Earrings', label: 'Studs & Drops', iconUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=200' },
  { name: 'Bracelets', label: 'Tennis Bracelets', iconUrl: 'https://images.unsplash.com/photo-1611591475281-8d2813298c41?auto=format&fit=crop&q=80&w=200' },
  { name: 'Pendants', label: 'Solitaire Pendants', iconUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=200' },
  { name: 'Mangalsutras', label: 'Modern Mangalsutra', iconUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=200' },
];

export const CategoryNav: React.FC<CategoryNavProps> = ({
  selectedCategory,
  onSelectCategory,
  categoryCounts
}) => {
  return (
    <div className="bg-[#121014] border-b border-zinc-800 py-6 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            Curated Categories
          </h3>
          <span className="text-xs text-zinc-400 font-light">
            Handcrafted luxury pieces
          </span>
        </div>

        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORY_ITEMS.map((cat) => {
            const isSelected = selectedCategory === cat.name;
            const count = categoryCounts[cat.name] || 0;

            return (
              <button
                key={cat.name}
                onClick={() => onSelectCategory(cat.name)}
                className={`flex-shrink-0 flex items-center gap-3 px-4 py-2.5 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#211D26] border-[#D4AF37] text-white shadow-lg shadow-[#D4AF37]/10'
                    : 'bg-[#18161B] border-zinc-800 text-zinc-300 hover:border-zinc-600 hover:text-white'
                }`}
              >
                <img
                  src={cat.iconUrl}
                  alt={cat.label}
                  className="w-8 h-8 rounded-full object-cover border border-[#D4AF37]/30"
                />
                <div className="text-left">
                  <div className="text-xs font-medium tracking-wide leading-tight">
                    {cat.name}
                  </div>
                  <div className="text-[10px] text-zinc-400 font-light">
                    {cat.name === 'All' ? 'View All' : `${count} items`}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
