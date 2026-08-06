import React from 'react';
import { Sparkles, ArrowRight, Shield, Award, RefreshCw } from 'lucide-react';
import { StoreSettings } from '../types';

interface HeroBannerProps {
  settings: StoreSettings;
  onExploreClick: () => void;
  onOpenAiAdvisor: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ settings, onExploreClick, onOpenAiAdvisor }) => {
  return (
    <div className="relative overflow-hidden bg-[#0D0C0E] border-b border-[#D4AF37]/20">
      {/* Hero Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={settings.heroImage || 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1600'}
          alt="Aurae Studio High Jewellery"
          className="w-full h-full object-cover object-center opacity-40 mix-blend-luminosity scale-105 transition-transform duration-10000"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0C0E] via-[#0D0C0E]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C0E] via-transparent to-transparent" />
      </div>

      {/* Hero Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 flex flex-col justify-center">
        <div className="max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D4AF37]/40 bg-[#1A181C]/90 text-[#E5C158] text-xs font-medium tracking-widest uppercase backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{settings.bannerTitle || 'Aurae High Jewellery 2026'}</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif tracking-tight text-[#FAF8F5] leading-none">
            Masterpieces Crafted in <span className="italic font-light text-[#D4AF37]">Pure Solitude</span>
          </h2>

          <p className="text-zinc-300 text-sm sm:text-base font-light leading-relaxed max-w-xl">
            {settings.bannerSubtitle || 'Discover 18K Solid Gold, Platinum and Certified Conflict-Free Natural Diamonds, tailored with architectural precision for the modern connoisseur.'}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              onClick={onExploreClick}
              className="px-7 py-3.5 rounded-full bg-[#D4AF37] text-[#0D0C0E] font-semibold text-xs tracking-widest uppercase hover:bg-[#E5C158] transition-all shadow-xl shadow-[#D4AF37]/20 flex items-center gap-2 group cursor-pointer"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onOpenAiAdvisor}
              className="px-6 py-3.5 rounded-full bg-[#1A181C]/80 border border-[#D4AF37]/40 text-[#FAF8F5] font-medium text-xs tracking-widest uppercase hover:border-[#D4AF37] hover:bg-[#242028] transition-all flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span>Consult AI Advisor</span>
            </button>
          </div>
        </div>

        {/* Value Proposition Badges */}
        <div className="mt-16 pt-8 border-t border-zinc-800/80 grid grid-cols-2 md:grid-cols-4 gap-6 text-zinc-300">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#18161A] border border-[#D4AF37]/20 text-[#D4AF37]">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-white tracking-wide">100% Certified</h4>
              <p className="text-[11px] text-zinc-400 font-light">SGL & IGI Verified Stones</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#18161A] border border-[#D4AF37]/20 text-[#D4AF37]">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-white tracking-wide">BIS Hallmarked</h4>
              <p className="text-[11px] text-zinc-400 font-light">Pure 18K / 14K Solid Gold</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#18161A] border border-[#D4AF37]/20 text-[#D4AF37]">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-white tracking-wide">Lifetime Exchange</h4>
              <p className="text-[11px] text-zinc-400 font-light">Assured Buyback Guarantee</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#18161A] border border-[#D4AF37]/20 text-[#D4AF37]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-white tracking-wide">Custom Engraving</h4>
              <p className="text-[11px] text-zinc-400 font-light">Complimentary Personalization</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
