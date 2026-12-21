import { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Globe2,
  MapPin,
  Search,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Store,
  TrendingUp,
  Users,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { useAssistant } from '../context/AssistantContext';
import { formatINR, MEDIA_ASSETS } from '../data/seedData';
import { MediaImage } from '../components/MediaImage';

export function HomePage() {
  const {
    businesses,
    products,
    orders,
    navigate,
    addToCart,
    setCartOpen,
    setSelectedBusinessFilter,
    setSelectedCategoryFilter,
    loginDemoRole,
  } = usePortal();
  const { openWithQuery } = useAssistant();
  const [aiQuery, setAiQuery] = useState('');

  const handleAiSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = aiQuery.trim();
    if (!q) {
      navigate('assistant');
      return;
    }
    setAiQuery('');
    openWithQuery(q, true);
  };

  // Dynamically feature up to 6 active products from the catalog
  const featuredProducts = products.filter((p) => !p.flagged).slice(0, 6);

  const openShop = (bizId: string) => {
    setSelectedBusinessFilter(bizId);
    setSelectedCategoryFilter('All');
    navigate('marketplace');
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-6 pt-10 pb-14 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-xs font-medium tracking-wide text-blue-700">
              Vijayapura Demo Portal · Digital Commerce &amp; Analytics
            </p>
            <h1 className="font-display text-[clamp(2.2rem,4vw,3.35rem)] font-bold tracking-tight text-slate-900 leading-[1.1] text-balance">
              Empowering Local Businesses Through Digital Growth
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Promote your products, connect with more customers and understand your market with
              one simple digital platform.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('auth')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedBusinessFilter(null);
                  setSelectedCategoryFilter('All');
                  navigate('marketplace');
                }}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Marketplace
              </button>
            </div>

            {/* Instant Vyapar AI Product-to-Shop Search */}
            <form
              onSubmit={handleAiSearch}
              className="mt-2 p-2 bg-slate-50 border border-slate-200 rounded-xl flex flex-col sm:flex-row gap-2 max-w-xl"
            >
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={aiQuery}
                  onChange={(e) => setAiQuery(e.target.value)}
                  placeholder="Ask Vyapar AI: e.g., where to buy Ilkal saree?"
                  aria-label="Enter a product to find local shops with Vyapar AI"
                  className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:border-blue-600"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Find Shops
              </button>
            </form>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
              <MediaImage
                src={MEDIA_ASSETS.hero}
                alt="Local Indian business owner holding a tablet showing digital market analytics inside a boutique retail shop"
                fallbackLabel="Local Business Digital Portal"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Metric Strip Below Hero Split */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12 pt-8 border-t border-slate-200">
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-slate-900">
              {businesses.length}
            </p>
            <p className="text-sm text-slate-600 mt-1">Demo local businesses</p>
          </div>
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-slate-900">
              {products.length}
            </p>
            <p className="text-sm text-slate-600 mt-1">Catalog products in INR</p>
          </div>
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-slate-900">
              {orders.length}
            </p>
            <p className="text-sm text-slate-600 mt-1">Sample orders tracked</p>
          </div>
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-slate-900">
              5 Steps
            </p>
            <p className="text-sm text-slate-600 mt-1">English &amp; Hindi learning guide</p>
          </div>
        </div>

        {/* Quick Teacher Demonstration Toolbar */}
        <div className="mt-8 p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-slate-900">
              DEMO MODE — Quick Role Preview
            </p>
            <p className="text-xs text-slate-600 mt-0.5">
              Switch immediately into any user workspace to demonstrate buyer, seller, or admin
              workflows.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => loginDemoRole('customer')}
              className="px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:border-blue-600 hover:text-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Demo Customer
            </button>
            <button
              type="button"
              onClick={() => loginDemoRole('seller')}
              className="px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:border-blue-600 hover:text-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Demo Seller
            </button>
            <button
              type="button"
              onClick={() => loginDemoRole('admin')}
              className="px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:border-violet-600 hover:text-violet-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Demo Admin
            </button>
          </div>
        </div>
      </section>

      {/* Three Main Objectives */}
      <section className="border-t border-slate-200 bg-slate-50">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 py-16">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Three core objectives driving local growth
            </h2>
            <p className="text-slate-600 mt-3 leading-relaxed">
              Many small shops rely solely on foot traffic. Localbizportal bridges offline
              reputation with online discovery and clear sales insights.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
                <Store className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Promote Local Businesses
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Help neighbourhood shops build clean digital storefronts, display verified store
                profiles, and present products clearly to nearby buyers.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-violet-50 text-violet-700 flex items-center justify-center">
                <BarChart3 className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Provide Market Analysis
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Turn everyday order and visit counts into readable charts showing revenue trends,
                category demand, and top-performing products.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Increase Customer Reach
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Connect sellers beyond street walk-ins through searchable categories, demo UPI
                checkout, and guided bilingual online onboarding.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Local Businesses */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Featured local businesses
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Sample shops from Vijayapura for demonstration · Clearly labeled as demo businesses
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSelectedBusinessFilter(null);
              navigate('marketplace');
            }}
            className="text-sm font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            View all shops
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {businesses.length === 0 ? (
          <div className="py-12 px-6 text-center border border-dashed border-slate-300 rounded-xl bg-slate-50 space-y-2">
            <Store className="w-8 h-8 text-slate-400 mx-auto stroke-[1.5]" />
            <p className="text-sm font-semibold text-slate-900">No shops added yet</p>
            <p className="text-xs text-slate-600 max-w-md mx-auto">
              All previous sample shops have been removed. Add your new shops to display them here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {businesses.slice(0, 6).map((biz) => (
              <button
                key={biz.id}
                type="button"
                onClick={() => openShop(biz.id)}
                className="group text-left bg-white border border-slate-200 rounded-xl overflow-hidden card-hover hover:border-slate-300 cursor-pointer flex flex-col"
              >
                <div className="aspect-[16/9] bg-slate-100 overflow-hidden">
                  <MediaImage
                    src={biz.bannerImage}
                    alt={`${biz.name} showcase`}
                    fallbackLabel={biz.name}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="text-xs text-slate-500 flex items-center gap-1.5">
                    <span>{biz.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>Local Business</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 mt-1.5 group-hover:text-blue-700 transition-colors">
                    {biz.name}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 line-clamp-2 flex-1">
                    {biz.description}
                  </p>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1 truncate">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      {biz.location}
                    </span>
                    <span className="font-mono tabular-nums font-medium text-slate-700 shrink-0">
                      {biz.rating.toFixed(1)} / 5
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Popular Products */}
      <section className="border-t border-slate-200 bg-slate-50">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Popular products
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Handpicked local items priced in INR from verified demo storefronts
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedBusinessFilter(null);
                setSelectedCategoryFilter('All');
                navigate('marketplace');
              }}
              className="text-sm font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Browse full catalog
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {featuredProducts.length === 0 ? (
            <div className="py-12 px-6 text-center border border-dashed border-slate-300 rounded-xl bg-white space-y-2">
              <p className="text-sm font-semibold text-slate-900">No products listed yet</p>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                Products will appear here once new shops and their catalogs are added.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.map((product) => {
                const biz = businesses.find((b) => b.id === product.businessId);
                return (
                  <article
                    key={product.id}
                    className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col card-hover"
                  >
                    <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                      <MediaImage
                        src={product.image}
                        alt={product.name}
                        fallbackLabel={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <p className="text-xs text-slate-500">
                        {product.category} · {biz?.name ?? 'Local Shop'}
                      </p>
                      <h3 className="font-display text-base font-semibold text-slate-900 mt-1.5">
                        {product.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">{product.unit}</p>
                      <div className="mt-auto pt-4 flex items-center justify-between gap-3">
                        <span className="font-mono text-base font-semibold tabular-nums text-slate-900">
                          {formatINR(product.price)}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            addToCart(product.id);
                            setCartOpen(true);
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Why Digital Boost + How It Works + Expected Outcomes */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Why local businesses need a digital boost
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Independent retailers offer authentic regional goods and trusted personal service, yet
              often stay invisible to shoppers searching online.
            </p>
            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              <div className="py-4 flex gap-4">
                <Globe2 className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">Beyond walk-in limits</h3>
                  <p className="text-sm text-slate-600 mt-0.5">
                    Stay discoverable 24/7 across the entire city instead of one street corner.
                  </p>
                </div>
              </div>
              <div className="py-4 flex gap-4">
                <TrendingUp className="w-5 h-5 text-violet-700 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">Data-backed decisions</h3>
                  <p className="text-sm text-slate-600 mt-0.5">
                    Replace guesswork with real view counts, order histories, and category charts.
                  </p>
                </div>
              </div>
              <div className="py-4 flex gap-4">
                <ShieldCheck className="w-5 h-5 text-slate-700 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">Lower platform lock-in</h3>
                  <p className="text-sm text-slate-600 mt-0.5">
                    Build direct local customer trust with zero excessive marketplace commissions.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              How the platform works
            </h2>
            <ol className="space-y-5">
              <li className="pb-5 border-b border-slate-200">
                <p className="text-xs font-mono font-medium text-blue-700">01. Register &amp; Learn</p>
                <h3 className="font-display text-base font-semibold text-slate-900 mt-1">
                  Set up a seller profile and complete the 5-step guide
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Owners follow bilingual English/Hindi checklists on Udyam, GST, photography,
                  platforms, UPI, and marketing.
                </p>
              </li>
              <li className="pb-5 border-b border-slate-200">
                <p className="text-xs font-mono font-medium text-blue-700">02. List &amp; Sell</p>
                <h3 className="font-display text-base font-semibold text-slate-900 mt-1">
                  Publish products and accept local orders
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Customers search, filter by category, review seller info, and complete checkout
                  through clearly labeled demo payment flows.
                </p>
              </li>
              <li>
                <p className="text-xs font-mono font-medium text-blue-700">03. Track &amp; Grow</p>
                <h3 className="font-display text-base font-semibold text-slate-900 mt-1">
                  Analyze revenue, views, and category demand
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Interactive Recharts dashboards turn orders and visits into clear growth
                  comparisons for sellers and administrators.
                </p>
              </li>
            </ol>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('learning')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 cursor-pointer"
              >
                Start the 5-step Learning Centre
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Expected Outcomes Band */}
      <section className="bg-slate-900 text-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 py-16">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-10 border-b border-slate-800">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                Expected project outcomes
              </h2>
              <p className="text-slate-300 mt-2 text-sm sm:text-base">
                Practical benefits demonstrated through our working college project prototype.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('about')}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Read Project Details
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 pt-10 text-sm">
            {[
              'Better online visibility for neighbourhood shops',
              'Increased customer reach beyond walk-in traffic',
              'Digital literacy for first-time online owners',
              'Clear understanding of product and category trends',
              'Reduced dependence on large third-party platforms',
            ].map((outcome, i) => (
              <div key={outcome} className="space-y-2">
                <p className="font-mono text-xs text-blue-300">0{i + 1}</p>
                <p className="text-slate-200 leading-relaxed">{outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
