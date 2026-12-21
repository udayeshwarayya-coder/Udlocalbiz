import { Maximize2, MessageSquareText, Sparkles, X } from 'lucide-react';
import { useAssistant } from '../context/AssistantContext';
import { usePortal } from '../context/PortalContext';
import { ShopFinderChat } from './ShopFinderChat';

export function FloatingAssistant() {
  const { widgetOpen, setWidgetOpen } = useAssistant();
  const { route, navigate } = usePortal();

  // Hide the floating launcher while already on the dedicated Vyapar AI page
  if (route === 'assistant') return null;

  return (
    <>
      {/* Slide-up Floating Chat Panel */}
      {widgetOpen && (
        <div
          role="dialog"
          aria-label="Vyapar AI shop finder chat"
          className="fixed bottom-20 right-4 sm:right-6 z-40 w-[calc(100vw-2rem)] sm:w-[410px] h-[560px] max-h-[calc(100vh-7rem)] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
        >
          <div className="px-4 py-3 bg-slate-900 text-white flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-sm font-semibold truncate">Vyapar AI</h2>
                <p className="text-[11px] text-slate-300 truncate">
                  Find Vijayapura shops by product
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                title="Open full page"
                aria-label="Open Vyapar AI full page"
                onClick={() => {
                  setWidgetOpen(false);
                  navigate('assistant');
                }}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                title="Close chat"
                aria-label="Close Vyapar AI chat"
                onClick={() => setWidgetOpen(false)}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 min-h-0">
            <ShopFinderChat compact onAfterNavigate={() => setWidgetOpen(false)} />
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setWidgetOpen(!widgetOpen)}
        aria-label={widgetOpen ? 'Close Vyapar AI' : 'Open Vyapar AI shop finder'}
        className="fixed bottom-5 right-4 sm:right-6 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all cursor-pointer"
      >
        {widgetOpen ? (
          <>
            <X className="w-4 h-4" />
            <span className="text-sm font-semibold">Close</span>
          </>
        ) : (
          <>
            <MessageSquareText className="w-4 h-4" />
            <span className="text-sm font-semibold">Ask Vyapar AI</span>
          </>
        )}
      </button>
    </>
  );
}
