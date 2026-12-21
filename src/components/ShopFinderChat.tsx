import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ExternalLink,
  Loader2,
  MapPin,
  RotateCcw,
  Send,
  ShoppingCart,
  Sparkles,
  Store,
} from 'lucide-react';
import { useAssistant } from '../context/AssistantContext';
import { usePortal } from '../context/PortalContext';
import { formatINR } from '../data/seedData';
import { ShopMatch } from '../types/portal';
import { MediaImage } from './MediaImage';

interface ShopFinderChatProps {
  compact?: boolean;
  onAfterNavigate?: () => void;
}

const STARTER_PROMPTS = [
  'Where can I buy an Ilkal saree?',
  'Shops selling earbuds or desk lamp',
  'Groundnut chutney pudi near me',
  'Gift ideas under ₹1,500',
  'मुझे कॉटन कुर्ता कहाँ मिलेगा?',
];

export function ShopFinderChat({ compact = false, onAfterNavigate }: ShopFinderChatProps) {
  const { messages, isLoading, sendMessage, clearConversation } = useAssistant();
  const { addToCart, setCartOpen, setSelectedBusinessFilter, setSelectedCategoryFilter, navigate } =
    usePortal();

  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    const text = input;
    setInput('');
    void sendMessage(text);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (input.trim() && !isLoading) {
        const text = input;
        setInput('');
        void sendMessage(text);
      }
    }
  };

  const openShopInMarketplace = (shop: ShopMatch) => {
    setSelectedBusinessFilter(shop.businessId);
    setSelectedCategoryFilter('All');
    navigate('marketplace');
    onAfterNavigate?.();
  };

  const handleAddToCart = (shop: ShopMatch) => {
    addToCart(shop.productId, 1);
    if (!compact) setCartOpen(true);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Scrollable Message Thread */}
      <div className={`flex-1 overflow-y-auto ${compact ? 'px-4 py-4' : 'px-5 sm:px-6 py-6'} space-y-5`}>
        {messages.length === 0 ? (
          <div className={`${compact ? 'py-6' : 'py-10'} max-w-xl mx-auto text-center space-y-4`}>
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center mx-auto border border-blue-100">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Ask Vyapar AI to find local shops
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Enter any product name, category, or need in English, Hindi, or Kannada to see
                matching shops, prices, stock status, and locations.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              {STARTER_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => void sendMessage(prompt)}
                  className="text-left px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-blue-50 hover:text-blue-700 border border-slate-200 hover:border-blue-200 rounded-lg transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-500 pt-2">
              Results come only from live portal listings · Sample Vijayapura businesses are labeled
              DEMO DATA.
            </p>
          </div>
        ) : (
          <>
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`space-y-3 ${isUser ? 'max-w-[85%]' : 'w-full max-w-2xl'}`}>
                    {/* Text Bubble */}
                    <div
                      className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        isUser
                          ? 'bg-blue-600 text-white rounded-br-sm'
                          : msg.error
                            ? 'bg-rose-50 text-rose-900 border border-rose-200 rounded-bl-sm flex items-start gap-2.5'
                            : 'bg-slate-100 text-slate-900 rounded-bl-sm'
                      }`}
                    >
                      {msg.error && (
                        <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      )}
                      <span className="whitespace-pre-wrap">{msg.text}</span>
                    </div>

                    {/* Grounded Shop & Product Cards */}
                    {msg.shops && msg.shops.length > 0 && (
                      <div className="space-y-2.5">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 px-1">
                          Matching Local Shops ({msg.shops.length})
                        </p>
                        <div className={`grid gap-3 ${compact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
                          {msg.shops.map((shop) => (
                            <article
                              key={`${msg.id}-${shop.productId}`}
                              className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs hover:border-blue-300 transition-colors flex flex-col"
                            >
                              <div className="flex gap-3 p-3.5">
                                <div className="w-16 h-16 rounded-lg bg-slate-100 overflow-hidden shrink-0">
                                  <MediaImage
                                    src={shop.image}
                                    alt={shop.productName}
                                    fallbackLabel={shop.productName}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-start justify-between gap-2">
                                    <h4 className="font-display text-sm font-semibold text-slate-900 leading-snug line-clamp-2">
                                      {shop.productName}
                                    </h4>
                                    <span className="font-mono text-sm font-semibold tabular-nums text-blue-700 shrink-0">
                                      {formatINR(shop.price)}
                                    </span>
                                  </div>
                                  <p className="text-xs text-slate-500 mt-0.5 truncate">
                                    {shop.category} · {shop.unit || 'Standard'}
                                  </p>
                                  <p
                                    className={`text-[11px] font-medium mt-1 ${
                                      shop.stock > 0 ? 'text-emerald-700' : 'text-rose-700'
                                    }`}
                                  >
                                    {shop.stock > 0 ? `${shop.stock} in stock` : 'Out of stock'}
                                  </p>
                                </div>
                              </div>

                              <div className="px-3.5 pb-3 space-y-2.5 flex-1 flex flex-col justify-between">
                                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 space-y-1 text-xs">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900 truncate">
                                      <Store className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                                      <span className="truncate">{shop.businessName}</span>
                                    </span>
                                    {shop.isDemo && (
                                      <span className="text-[10px] font-mono font-medium text-amber-800 shrink-0">
                                        DEMO
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-slate-600 flex items-center gap-1 truncate">
                                    <MapPin className="w-3 h-3 shrink-0 text-slate-400" />
                                    <span className="truncate">{shop.businessLocation}</span>
                                  </p>
                                  <p className="text-[11px] text-slate-500 leading-snug pt-0.5">
                                    {shop.matchReason}
                                  </p>
                                </div>

                                <div className="flex items-center gap-2 pt-0.5">
                                  <button
                                    type="button"
                                    disabled={shop.stock === 0}
                                    onClick={() => handleAddToCart(shop)}
                                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                                  >
                                    <ShoppingCart className="w-3.5 h-3.5" />
                                    Add
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => openShopInMarketplace(shop)}
                                    className="px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                                  >
                                    View Shop
                                  </button>
                                  <a
                                    href={shop.mapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Open ${shop.businessLocation} in Google Maps`}
                                    className="inline-flex items-center justify-center gap-1 px-2 py-1.5 text-xs font-medium text-slate-700 border border-slate-200 hover:border-blue-400 hover:text-blue-700 rounded-lg transition-colors"
                                  >
                                    <ExternalLink className="w-3.5 h-3.5" />
                                    {!compact && <span>Maps</span>}
                                  </a>
                                </div>
                              </div>
                            </article>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Follow-up Suggestion Chips */}
                    {msg.followUpSuggestions && msg.followUpSuggestions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {msg.followUpSuggestions.map((s) => (
                          <button
                            key={s}
                            type="button"
                            disabled={isLoading}
                            onClick={() => void sendMessage(s)}
                            className="px-2.5 py-1 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-100 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2.5 px-4 py-3 rounded-2xl rounded-bl-sm bg-slate-100 text-sm text-slate-700">
                  <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />
                  <span>Searching local shops and matching products…</span>
                </div>
              </div>
            )}
          </>
        )}
        <div ref={endRef} />
      </div>

      {/* Composer */}
      <form
        onSubmit={handleSubmit}
        className={`border-t border-slate-200 bg-slate-50 ${compact ? 'p-3' : 'p-4'}`}
      >
        <div className="flex items-end gap-2">
          <textarea
            ref={inputRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a product (e.g., Ilkal saree, desk lamp, spices)..."
            aria-label="Ask Vyapar AI to find shops for a product"
            disabled={isLoading}
            className="flex-1 resize-none max-h-28 px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:border-blue-600 disabled:bg-slate-100"
          />
          {messages.length > 0 && (
            <button
              type="button"
              onClick={clearConversation}
              title="Clear chat"
              aria-label="Clear chat conversation"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl text-slate-500 bg-white border border-slate-300 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            aria-label="Send message"
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl text-white bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 transition-colors cursor-pointer shrink-0"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </div>
        <p className="text-[11px] text-slate-500 mt-2">
          Press Enter to send · Powered by Vyapar AI using your portal&apos;s live product catalog
        </p>
      </form>
    </div>
  );
}
