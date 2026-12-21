import { MapPin, RotateCcw, Sparkles, Store } from 'lucide-react';
import { useAssistant } from '../context/AssistantContext';
import { usePortal } from '../context/PortalContext';
import { CATEGORIES } from '../data/seedData';
import { ShopFinderChat } from '../components/ShopFinderChat';

export function AssistantPage() {
  const { businesses, products, setSelectedBusinessFilter, setSelectedCategoryFilter, navigate } =
    usePortal();
  const { sendMessage, clearConversation, messages, isLoading } = useAssistant();

  const activeProducts = products.filter((p) => !p.flagged);

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-6 py-8 lg:py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-blue-700 inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Vyapar AI · Intelligent Shop Finder
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 mt-1">
            Find local shops for any product
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Tell Vyapar AI what you want to buy in English, Hindi, or Kannada. It matches your
            request against live portal listings and shows shops, INR prices, stock, and maps links.
          </p>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={clearConversation}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            New Conversation
          </button>
        )}
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6 items-start">
        {/* Chat Panel */}
        <section className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs flex flex-col h-[640px] max-h-[75vh]">
          <div className="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-display text-sm font-semibold">Vyapar AI Assistant</h2>
                <p className="text-[11px] text-slate-300">
                  Searching {activeProducts.length} products across {businesses.length} local demo shops
                </p>
              </div>
            </div>
            <span className="text-[11px] font-mono text-amber-300 shrink-0">DEMO CATALOG</span>
          </div>

          <div className="flex-1 min-h-0">
            <ShopFinderChat />
          </div>
        </section>

        {/* Sidebar: Quick Categories & Registered Local Shops */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
            <h2 className="font-display text-sm font-semibold text-slate-900">
              Try asking by category
            </h2>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  disabled={isLoading}
                  onClick={() => void sendMessage(`Show me shops selling ${cat} products`)}
                  className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-blue-500 hover:text-blue-700 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold text-slate-900">
                Registered Shops ({businesses.length})
              </h2>
              <span className="text-[10px] font-mono text-slate-500">DEMO DATA</span>
            </div>
            {businesses.length === 0 ? (
              <p className="text-xs text-slate-500 py-2">
                No shops registered yet. Add your shops to search them with Vyapar AI.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {businesses.map((biz) => {
                  const count = activeProducts.filter((p) => p.businessId === biz.id).length;
                  return (
                    <li key={biz.id} className="py-2.5 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedBusinessFilter(biz.id);
                          setSelectedCategoryFilter('All');
                          navigate('marketplace');
                        }}
                        className="w-full text-left group cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 group-hover:text-blue-700 truncate">
                            <Store className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                            <span className="truncate">{biz.name}</span>
                          </span>
                          <span className="text-[11px] font-mono text-slate-500 shrink-0">
                            {count} items
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1 truncate">
                          <MapPin className="w-3 h-3 shrink-0" />
                          {biz.location}
                        </p>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-xs text-blue-950 leading-relaxed space-y-1">
            <p className="font-semibold">How Vyapar AI works</p>
            <p className="text-blue-900/80">
              Every query is matched strictly against the live product and shop catalog stored in
              Localbizportal—including new items added in the Seller Hub. It never invents shop
              addresses, prices, or stock.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
