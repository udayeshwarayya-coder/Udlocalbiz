import { useMemo, useState } from 'react';
import {
  Mail,
  MapPin,
  Phone,
  Search,
  ShoppingCart,
  Star,
  Store,
  X,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { CATEGORIES, formatINR } from '../data/seedData';
import { ProductCategory } from '../types/portal';
import { MediaImage } from '../components/MediaImage';

export function MarketplacePage() {
  const {
    businesses,
    products,
    reviews,
    selectedBusinessFilter,
    setSelectedBusinessFilter,
    selectedCategoryFilter,
    setSelectedCategoryFilter,
    addToCart,
    setCartOpen,
    incrementProductView,
    addReview,
    navigate,
    currentUser,
  } = usePortal();

  const isSeller = currentUser?.role === 'seller';

  const [search, setSearch] = useState('');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  const activeBusiness = selectedBusinessFilter
    ? businesses.find((b) => b.id === selectedBusinessFilter) ?? null
    : null;

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (p.flagged) return false;
      const biz = businesses.find((b) => b.id === p.businessId);
      if (biz?.status === 'Suspended') return false;
      if (selectedBusinessFilter && p.businessId !== selectedBusinessFilter) return false;
      if (selectedCategoryFilter !== 'All' && p.category !== selectedCategoryFilter) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (biz?.name.toLowerCase().includes(q) ?? false) ||
        (biz?.location.toLowerCase().includes(q) ?? false)
      );
    });
  }, [products, businesses, selectedBusinessFilter, selectedCategoryFilter, search]);

  const selectedProduct = selectedProductId
    ? products.find((p) => p.id === selectedProductId) ?? null
    : null;
  const selectedProductBiz = selectedProduct
    ? businesses.find((b) => b.id === selectedProduct.businessId) ?? null
    : null;
  const selectedProductReviews = selectedProduct
    ? reviews.filter((r) => r.productId === selectedProduct.id)
    : [];

  const handleOpenProduct = (productId: string) => {
    incrementProductView(productId);
    setSelectedProductId(productId);
    setReviewRating(5);
    setReviewComment('');
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct || !reviewComment.trim()) return;
    addReview(selectedProduct.id, reviewRating, reviewComment);
    setReviewComment('');
  };

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-blue-700">Local Marketplace</p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 mt-1">
            {activeBusiness ? activeBusiness.name : 'Discover local shops & products'}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {activeBusiness
              ? `${activeBusiness.category} · ${activeBusiness.location}`
              : `${businesses.length} local shop(s) · ${products.filter((p) => !p.flagged).length} active product listing(s)`}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {activeBusiness && (
            <button
              type="button"
              onClick={() => setSelectedBusinessFilter(null)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              All Shops
            </button>
          )}
          {isSeller && (
            <button
              type="button"
              onClick={() => navigate('seller')}
              className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer"
            >
              {businesses.some((b) => b.ownerId === currentUser?.id || b.id === currentUser?.businessId)
                ? 'Manage My Shop'
                : 'Register a Shop'}
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row gap-3 lg:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products, shops, or locations..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:border-blue-600"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {(['All', ...CATEGORIES] as Array<ProductCategory | 'All'>).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategoryFilter(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                selectedCategoryFilter === cat
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Shop Directory Strip */}
      {businesses.length > 0 && !activeBusiness && (
        <section className="space-y-3">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            Local Shops ({businesses.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {businesses.map((biz) => (
              <button
                key={biz.id}
                type="button"
                onClick={() => setSelectedBusinessFilter(biz.id)}
                className="text-left p-4 bg-white border border-slate-200 hover:border-blue-500 rounded-xl transition-colors cursor-pointer flex flex-col gap-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-base font-semibold text-slate-900 truncate">
                    {biz.name}
                  </span>
                  <span className="font-mono text-xs text-slate-600 shrink-0">
                    {biz.rating.toFixed(1)} / 5
                  </span>
                </div>
                <p className="text-xs text-slate-500">{biz.category}</p>
                <p className="text-xs text-slate-600 flex items-center gap-1 truncate mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  {biz.location}
                </p>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Product Grid or Clean Empty State */}
      {businesses.length === 0 ? (
        <div className="py-20 px-6 text-center border border-dashed border-slate-300 rounded-2xl bg-slate-50 space-y-3">
          <Store className="w-10 h-10 text-slate-400 mx-auto stroke-[1.5]" />
          <h2 className="font-display text-xl font-semibold text-slate-900">
            No shops added yet
          </h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            {isSeller
              ? 'All previous sample shops have been cleared. Register your shop from the Seller Hub to start listing products.'
              : 'All previous sample shops have been cleared. New shops and products will appear here once they are added.'}
          </p>
          {isSeller && (
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('seller')}
                className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer"
              >
                Register a Shop
              </button>
            </div>
          )}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="py-16 text-center border border-dashed border-slate-300 rounded-xl space-y-2">
          <p className="text-base font-medium text-slate-900">No matching products found</p>
          <p className="text-sm text-slate-500">
            Try clearing your search filter or choosing another category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const biz = businesses.find((b) => b.id === product.businessId);
            return (
              <article
                key={product.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col card-hover"
              >
                <button
                  type="button"
                  onClick={() => handleOpenProduct(product.id)}
                  className="aspect-[4/3] bg-slate-100 overflow-hidden cursor-pointer text-left"
                >
                  <MediaImage
                    src={product.image}
                    alt={product.name}
                    fallbackLabel={product.name}
                    className="w-full h-full object-cover"
                  />
                </button>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-xs text-slate-500 truncate">
                    {product.category} · {biz?.name ?? 'Local Shop'}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleOpenProduct(product.id)}
                    className="font-display text-base font-semibold text-slate-900 hover:text-blue-700 mt-1 text-left cursor-pointer"
                  >
                    {product.name}
                  </button>
                  <p className="text-xs text-slate-500 mt-1">{product.unit}</p>
                  <div className="mt-auto pt-4 flex items-center justify-between gap-3">
                    <span className="font-mono text-base font-semibold tabular-nums text-slate-900">
                      {formatINR(product.price)}
                    </span>
                    <button
                      type="button"
                      disabled={product.stock < 1}
                      onClick={() => {
                        addToCart(product.id);
                        setCartOpen(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-blue-700 disabled:bg-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      {product.stock < 1 ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close product details"
            onClick={() => setSelectedProductId(null)}
            className="fixed inset-0 bg-slate-900/50 cursor-pointer"
          />
          <div className="relative bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl z-10 p-6 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-slate-500">
                  {selectedProduct.category} · {selectedProductBiz?.name ?? 'Local Shop'}
                </p>
                <h2 className="font-display text-2xl font-bold text-slate-900 mt-0.5">
                  {selectedProduct.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProductId(null)}
                aria-label="Close modal"
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-100">
                <MediaImage
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  fallbackLabel={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col space-y-3">
                <p className="text-sm text-slate-600 leading-relaxed">
                  {selectedProduct.description}
                </p>
                <p className="font-mono text-2xl font-bold text-slate-900">
                  {formatINR(selectedProduct.price)}
                </p>
                <p className="text-xs text-slate-500">
                  {selectedProduct.unit} · {selectedProduct.stock} in stock
                </p>
                {selectedProductBiz && (
                  <p className="text-xs text-slate-600 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    {selectedProductBiz.location}
                  </p>
                )}
                {(selectedProduct.contactPhone || selectedProductBiz?.phone) && (
                  <p className="text-xs text-slate-600 flex items-center gap-1.5 font-mono">
                    <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    {selectedProduct.contactPhone || selectedProductBiz?.phone}
                  </p>
                )}
                {(selectedProduct.contactEmail || selectedProductBiz?.email) && (
                  <p className="text-xs text-slate-600 flex items-center gap-1.5 truncate">
                    <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">
                      {selectedProduct.contactEmail || selectedProductBiz?.email}
                    </span>
                  </p>
                )}
                <button
                  type="button"
                  disabled={selectedProduct.stock < 1}
                  onClick={() => {
                    addToCart(selectedProduct.id);
                    setSelectedProductId(null);
                    setCartOpen(true);
                  }}
                  className="mt-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 rounded-lg cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Add to Cart
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 space-y-3">
              <h3 className="font-display text-base font-semibold text-slate-900 flex items-center gap-1.5">
                <Star className="w-4 h-4 text-amber-500" />
                Reviews ({selectedProductReviews.length})
              </h3>
              <form onSubmit={handleSubmitReview} className="space-y-2">
                <div className="flex items-center gap-2">
                  <label className="text-xs font-medium text-slate-600">Rating:</label>
                  <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="px-2 py-1 text-xs border border-slate-300 rounded-lg bg-white"
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} Star{n > 1 ? 's' : ''}
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  rows={2}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Write a quick review..."
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
                <button
                  type="submit"
                  className="px-3.5 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-blue-700 rounded-lg cursor-pointer"
                >
                  Submit Review
                </button>
              </form>
              {selectedProductReviews.length > 0 && (
                <ul className="divide-y divide-slate-100">
                  {selectedProductReviews.map((rev) => (
                    <li key={rev.id} className="py-2.5 text-sm">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="font-semibold text-slate-900">{rev.userName}</span>
                        <span>{rev.rating} / 5</span>
                      </div>
                      <p className="text-slate-600 mt-0.5">{rev.comment}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
