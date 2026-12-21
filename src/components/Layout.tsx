import React, { useState } from 'react';
import { CheckCircle2, Info, Menu, RotateCcw, X, AlertCircle } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { PageRoute } from '../types/portal';
import { PWAInstallButton } from './PWAInstallButton';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const {
    route,
    navigate,
    currentUser,
    logout,
    toasts,
    dismissToast,
    resetDemoData,
  } = usePortal();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const dashboardTarget: PageRoute = !currentUser
    ? 'auth'
    : currentUser.role === 'seller'
      ? 'seller'
      : currentUser.role === 'admin'
        ? 'admin'
        : 'orders';

  const dashboardLabel = !currentUser
    ? 'Dashboard'
    : currentUser.role === 'seller'
      ? 'Seller Hub'
      : currentUser.role === 'admin'
        ? 'Admin'
        : 'My Orders';

  const navItems: Array<{ label: string; target: PageRoute; active: boolean }> = [
    { label: 'Marketplace', target: 'marketplace', active: route === 'marketplace' },
    { label: 'Vyapar AI', target: 'assistant', active: route === 'assistant' },
    { label: 'Analytics', target: 'analytics', active: route === 'analytics' },
    { label: 'Learning', target: 'learning', active: route === 'learning' },
    { label: 'About', target: 'about', active: route === 'about' },
    {
      label: dashboardLabel,
      target: dashboardTarget,
      active: route === 'seller' || route === 'admin' || route === 'orders',
    },
  ];

  const handleNav = (target: PageRoute) => {
    navigate(target);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Localbizportal
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item.target)}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  item.active
                    ? 'border-blue-600 text-slate-900 font-semibold'
                    : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            {currentUser ? (
              <button
                type="button"
                onClick={logout}
                className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Sign Out
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleNav('auth')}
                className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Get Started
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-5 py-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item.target)}
                className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  item.active
                    ? 'bg-blue-50 text-blue-700 font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2 border-t border-slate-100 space-y-2">
              {currentUser ? (
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2.5 px-4 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                >
                  Sign Out ({currentUser.name})
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleNav('auth')}
                  className="w-full py-2.5 px-4 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
                >
                  Get Started
                </button>
              )}
              <div className="pt-1 flex justify-center">
                <PWAInstallButton compact />
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 mt-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-200">
            <div className="md:col-span-2 space-y-3">
              <div className="font-display text-lg font-bold text-slate-900">
                Localbizportal
              </div>
              <p className="text-sm text-slate-600 max-w-md leading-relaxed">
                Local Business Promotion &amp; Market Analytics Portal. Second-year engineering
                project built at BLDEA&apos;s V P Dr PG Halakatti College of Engineering &amp;
                Technology, Vijayapur.
              </p>
              <p className="text-xs text-slate-500">
                DEMO MODE · Sample businesses, orders, and payments are simulated locally in your
                browser for demonstration purposes.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-900">Platform</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>
                  <button type="button" onClick={() => handleNav('marketplace')} className="hover:text-blue-700 cursor-pointer">
                    Marketplace
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleNav('assistant')} className="hover:text-blue-700 cursor-pointer">
                    Vyapar AI Shop Finder
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleNav('analytics')} className="hover:text-blue-700 cursor-pointer">
                    Market Analytics
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleNav('learning')} className="hover:text-blue-700 cursor-pointer">
                    Go Online in 5 Steps
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleNav('about')} className="hover:text-blue-700 cursor-pointer">
                    About Project
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-900">Demo Controls</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>
                  <button type="button" onClick={() => handleNav('auth')} className="hover:text-blue-700 cursor-pointer">
                    Sign In / Switch Role
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleNav('orders')} className="hover:text-blue-700 cursor-pointer">
                    Order History
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={resetDemoData}
                    className="inline-flex items-center gap-1.5 text-slate-600 hover:text-blue-700 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Demo Data
                  </button>
                </li>
                <li>
                  <PWAInstallButton />
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
            <span>Mentor: Mrs. Poornima Mamadapur · Department of CSE (AI &amp; ML) / ISE</span>
            <span>Localbizportal © {new Date().getFullYear()} · Demo Prototype</span>
          </div>
        </div>
      </footer>

      {/* Toast Notifications */}
      {toasts.length > 0 && (
        <div
          aria-live="polite"
          className="fixed bottom-20 right-4 sm:right-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0"
        >
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className="pointer-events-auto flex items-start gap-3 px-4 py-3 rounded-lg bg-slate-900 text-white text-sm shadow-lg"
            >
              {toast.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />}
              {toast.type === 'error' && <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />}
              {toast.type === 'info' && <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />}
              <span className="flex-1 leading-snug">{toast.text}</span>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
