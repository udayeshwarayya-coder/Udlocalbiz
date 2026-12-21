import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { usePortal } from './PortalContext';
import { AssistantMessage, ShopMatch } from '../types/portal';

const ASSISTANT_STORAGE_KEY = 'localbizportal_vyapar_ai_v1';

interface AssistantContextValue {
  messages: AssistantMessage[];
  isLoading: boolean;
  widgetOpen: boolean;
  setWidgetOpen: (open: boolean) => void;
  sendMessage: (rawText: string) => Promise<void>;
  clearConversation: () => void;
  openWithQuery: (query: string, openFullPage?: boolean) => void;
}

const AssistantContext = createContext<AssistantContextValue | null>(null);

function loadStoredMessages(): AssistantMessage[] {
  try {
    const raw = localStorage.getItem(ASSISTANT_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AssistantMessage[];
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignore storage issues safely
  }
  return [];
}

export function AssistantProvider({ children }: { children: React.ReactNode }) {
  const { products, businesses, currentUser, navigate, route } = usePortal();
  const [messages, setMessages] = useState<AssistantMessage[]>(loadStoredMessages);
  const [isLoading, setIsLoading] = useState(false);
  const [widgetOpen, setWidgetOpen] = useState(false);
  const busyRef = useRef(false);

  useEffect(() => {
    try {
      localStorage.setItem(ASSISTANT_STORAGE_KEY, JSON.stringify(messages.slice(-30)));
    } catch {
      // Ignore quota errors
    }
  }, [messages]);

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || busyRef.current) return;

    busyRef.current = true;
    setIsLoading(true);

    const userMsg: AssistantMessage = {
      id: `msg-u-${Date.now()}`,
      role: 'user',
      text,
      createdAt: new Date().toISOString(),
    };

    const historySnapshot = messages
      .filter((m) => !m.error && m.text.trim().length > 0)
      .slice(-8)
      .map((m) => ({
        role: m.role,
        text: m.text,
      }));

    setMessages((prev) => [...prev, userMsg]);

    // Build live catalog snapshot joining products with their businesses
    const bizMap = new Map(businesses.map((b) => [b.id, b]));
    const catalog = products
      .map((p) => {
        const biz = bizMap.get(p.businessId);
        if (!biz) return null;
        return {
          id: p.id,
          name: p.name,
          category: p.category,
          price: p.price,
          stock: p.stock,
          unit: p.unit,
          description: p.description,
          image: p.image,
          rating: p.rating,
          flagged: p.flagged,
          businessId: biz.id,
          businessName: biz.name,
          businessLocation: biz.location,
          businessPhone: biz.phone,
          businessRating: biz.rating,
          businessStatus: biz.status,
          isDemo: p.isDemo || biz.isDemo,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: text,
          role: currentUser?.role ?? 'customer',
          history: historySnapshot,
          catalog,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        shops?: ShopMatch[];
        followUpSuggestions?: string[];
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error || 'Vyapar AI could not complete your request right now.');
      }

      const aiMsg: AssistantMessage = {
        id: `msg-a-${Date.now()}`,
        role: 'assistant',
        text:
          data.reply ||
          'I could not find a confirmed match for that product in our local demo catalog.',
        shops: Array.isArray(data.shops) ? data.shops : [],
        followUpSuggestions: Array.isArray(data.followUpSuggestions)
          ? data.followUpSuggestions
          : [],
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unable to reach Vyapar AI. Please try again.';
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-e-${Date.now()}`,
          role: 'assistant',
          text: message,
          error: true,
          createdAt: new Date().toISOString(),
        },
      ]);
    } finally {
      busyRef.current = false;
      setIsLoading(false);
    }
  };

  const clearConversation = () => {
    setMessages([]);
    try {
      localStorage.removeItem(ASSISTANT_STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
  };

  const openWithQuery = (query: string, openFullPage = true) => {
    if (openFullPage) {
      setWidgetOpen(false);
      if (route !== 'assistant') navigate('assistant');
    } else {
      setWidgetOpen(true);
    }
    void sendMessage(query);
  };

  return (
    <AssistantContext.Provider
      value={{
        messages,
        isLoading,
        widgetOpen,
        setWidgetOpen,
        sendMessage,
        clearConversation,
        openWithQuery,
      }}
    >
      {children}
    </AssistantContext.Provider>
  );
}

export function useAssistant() {
  const ctx = useContext(AssistantContext);
  if (!ctx) {
    throw new Error('useAssistant must be used inside AssistantProvider');
  }
  return ctx;
}
