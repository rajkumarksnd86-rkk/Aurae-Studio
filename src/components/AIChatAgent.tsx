import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, ShoppingBag, Eye, Bot, User, ArrowRight, MessageSquare, RefreshCw } from 'lucide-react';
import { ChatMessage, Product, Currency } from '../types';
import { formatPrice } from '../data/initialCatalog';

interface AIChatAgentProps {
  isOpen: boolean;
  onToggle: () => void;
  currency: Currency;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onFilterCategory: (category: string) => void;
}

const PRESET_PROMPTS = [
  '✨ Recommend an 18K Gold Solitaire Ring under ₹50,000',
  '🎁 What is the best anniversary gift in diamonds?',
  '💎 Show me top rated Emerald & Ruby jewellery',
  '📜 What are your return & lifetime exchange terms?'
];

export const AIChatAgent: React.FC<AIChatAgentProps> = ({
  isOpen,
  onToggle,
  currency,
  onAddToCart,
  onQuickView,
  onFilterCategory,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      sender: 'agent',
      text: 'Namaste & Welcome to Aurae Studio! I am your personal AI Concierge. I can search our live high jewellery catalog, assist with gold purity & diamond selection, match outfits, and help you find the ideal gift. How may I guide you today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      quickActions: [
        { label: 'View Engagement Rings', action: 'filter_category', payload: 'Rings' },
        { label: 'Explore Chokers', action: 'filter_category', payload: 'Necklaces' }
      ]
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          conversationHistory: messages.map(m => ({ role: m.sender, content: m.text }))
        })
      });

      const data = await res.json();

      const agentMsg: ChatMessage = {
        id: `agent-${Date.now()}`,
        sender: 'agent',
        text: data.text || 'I would be delighted to assist you in discovering the perfect piece from Aurae Studio.',
        recommendedProducts: data.recommendedProducts || [],
        quickActions: data.quickActions || [],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, agentMsg]);
    } catch (err: any) {
      console.error('AI Sales Agent chat error:', err);
      setMessages(prev => [
        ...prev,
        {
          id: `agent-err-${Date.now()}`,
          sender: 'agent',
          text: 'I am temporarily experiencing a connectivity hiccup. Please explore our categories or try again in a moment.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      {/* Floating Trigger Bubble Button (Bottom Right) */}
      {!isOpen && (
        <button
          onClick={onToggle}
          className="fixed bottom-6 right-6 z-40 px-4 py-3.5 rounded-full bg-[#0D0C0E] border-2 border-[#D4AF37] text-white shadow-2xl shadow-[#D4AF37]/30 hover:scale-105 transition-all flex items-center gap-2.5 group cursor-pointer"
          title="Aurae AI Concierge Advisor"
        >
          <div className="relative">
            <Sparkles className="w-5 h-5 text-[#D4AF37] animate-pulse" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border border-black animate-ping" />
          </div>
          <span className="text-xs font-serif font-semibold uppercase tracking-wider text-[#FAF8F5] group-hover:text-[#D4AF37]">
            AI Concierge
          </span>
        </button>
      )}

      {/* Slide-Over Drawer Chat Widget */}
      {isOpen && (
        <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-[#121014] text-[#FAF8F5] shadow-2xl flex flex-col border-l border-[#D4AF37]/30 animate-fadeIn">
          {/* Header */}
          <div className="p-4 bg-[#18161C] border-b border-zinc-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#D4AF37]/30 to-[#1A181C] border border-[#D4AF37] flex items-center justify-center text-[#D4AF37]">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-serif font-bold text-white tracking-wider uppercase flex items-center gap-1.5">
                  Aurae AI Concierge <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                </h3>
                <p className="text-[10px] text-zinc-400 font-light">
                  Powered by Live Catalog Grounding
                </p>
              </div>
            </div>

            <button
              onClick={onToggle}
              className="p-2 text-zinc-400 hover:text-white rounded-full bg-[#211E26] border border-zinc-700"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Preset Quick Prompts Scrollbar */}
          <div className="bg-[#18161C]/50 px-3 py-2 border-b border-zinc-800/80 overflow-x-auto flex gap-2 scrollbar-none">
            {PRESET_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt.replace(/^✨ |^🎁 |^💎 |^📜 /, ''))}
                className="px-3 py-1 rounded-full bg-[#1F1C24] border border-zinc-700 hover:border-[#D4AF37] text-[11px] text-zinc-300 hover:text-white flex-shrink-0 transition-all cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'agent' && (
                  <div className="w-7 h-7 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37] flex-shrink-0 mt-1">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div className={`max-w-[85%] space-y-2`}>
                  <div
                    className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#D4AF37] text-[#0D0C0E] font-medium rounded-br-xs shadow-md'
                        : 'bg-[#18161C] text-zinc-200 border border-zinc-800 rounded-bl-xs'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {/* Inline Catalog Recommended Products Cards */}
                  {msg.recommendedProducts && msg.recommendedProducts.length > 0 && (
                    <div className="space-y-2 pt-1">
                      <div className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-wider">
                        Recommended Catalog Items:
                      </div>
                      <div className="grid grid-cols-1 gap-2">
                        {msg.recommendedProducts.map((p) => (
                          <div
                            key={p.id}
                            className="p-2.5 rounded-xl bg-[#1A181E] border border-[#D4AF37]/30 flex items-center justify-between gap-3 group hover:border-[#D4AF37] transition-all"
                          >
                            <img
                              src={p.images[0]}
                              alt={p.title}
                              className="w-12 h-12 rounded-lg object-cover border border-zinc-700"
                            />

                            <div className="flex-1 min-w-0">
                              <h5 className="text-[11px] font-serif font-semibold text-white truncate">
                                {p.title}
                              </h5>
                              <p className="text-[10px] text-zinc-400">
                                {p.metal} • <strong className="text-[#D4AF37]">{formatPrice(p.price, currency)}</strong>
                              </p>
                            </div>

                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => onQuickView(p)}
                                className="p-1.5 rounded-lg bg-[#25222C] text-zinc-300 hover:text-white"
                                title="View Details"
                              >
                                <Eye className="w-3.5 h-3.5 text-[#D4AF37]" />
                              </button>
                              <button
                                onClick={() => onAddToCart(p)}
                                className="px-2.5 py-1 rounded-lg bg-[#D4AF37] text-[#0D0C0E] text-[10px] font-bold uppercase"
                                title="Add to Bag"
                              >
                                + Bag
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Quick Action Links */}
                  {msg.quickActions && msg.quickActions.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {msg.quickActions.map((qa, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            if (qa.action === 'filter_category') {
                              onFilterCategory(qa.payload);
                            }
                          }}
                          className="px-2.5 py-1 rounded-full bg-[#211E26] border border-zinc-700 hover:border-[#D4AF37] text-[10px] text-[#E5C158] font-medium"
                        >
                          {qa.label} →
                        </button>
                      ))}
                    </div>
                  )}

                  <span className="text-[9px] text-zinc-500 block text-right px-1">
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2 items-center text-xs text-zinc-400 p-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#D4AF37]" />
                <span className="font-light italic text-[11px]">Aurae Concierge is searching live inventory...</span>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Input Box */}
          <div className="p-3 bg-[#18161C] border-t border-zinc-800">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask about rings, prices, gold purity..."
                className="flex-1 bg-[#211E26] border border-zinc-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#D4AF37]"
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                className="p-2.5 rounded-xl bg-[#D4AF37] text-[#0D0C0E] font-bold hover:bg-[#E5C158] transition-all disabled:opacity-40 cursor-pointer"
              >
                <Send className="w-4 h-4 fill-current" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
