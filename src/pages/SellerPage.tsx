import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Edit2, Package, Plus, Store, Trash2, TrendingUp } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import {
  CATEGORIES,
  CATEGORY_IMAGE_MAP,
  formatDeliveryDate,
  formatINR,
  getEstimatedDeliveryDate,
} from '../data/seedData';
import { OrderStatus, Product, ProductCategory } from '../types/portal';
import { MediaImage } from '../components/MediaImage';

const STATUS_OPTIONS: OrderStatus[] = ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];

export function SellerPage() {
  const {
    currentUser,
    businesses,
    products,
    orders,
    addProduct,
    updateProduct,
    deleteProduct,
    registerSellerShop,
    updateBusiness,
    updateOrderStatus,
    navigate,
  } = usePortal();

  const [tab, setTab] = useState<'overview' | 'products' | 'orders' | 'profile'>('overview');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const [pName, setPName] = useState('');
  const [pCategory, setPCategory] = useState<ProductCategory>('Grocery');
  const [pPrice, setPPrice] = useState('199');
  const [pStock, setPStock] = useState('25');
  const [pUnit, setPUnit] = useState('1 unit');
  const [pDesc, setPDesc] = useState('');
  const [pImage, setPImage] = useState('');

  const myBusiness =
    businesses.find((b) => b.id === currentUser?.businessId || b.ownerId === currentUser?.id) ??
    null;

  const [bizName, setBizName] = useState(myBusiness?.name ?? '');
  const [bizLocation, setBizLocation] = useState(myBusiness?.location ?? '');
  const [bizPhone, setBizPhone] = useState(myBusiness?.phone ?? '');
  const [bizDesc, setBizDesc] = useState(myBusiness?.description ?? '');

  const [newShopName, setNewShopName] = useState('');
  const [newShopCategory, setNewShopCategory] = useState<ProductCategory>('Grocery');
  const [newShopLocation, setNewShopLocation] = useState(currentUser?.location ?? 'Vijayapura');
  const [newShopPhone, setNewShopPhone] = useState(currentUser?.phone ?? '');
  const [newShopDesc, setNewShopDesc] = useState('');
  const [newShopError, setNewShopError] = useState('');

  const myProducts = useMemo(
    () => (myBusiness ? products.filter((p) => p.businessId === myBusiness.id) : []),
    [products, myBusiness]
  );

  const myOrders = useMemo(() => {
    if (!myBusiness) return [];
    return orders.filter((o) => o.items.some((i) => i.businessId === myBusiness.id));
  }, [orders, myBusiness]);

  const sellerRevenue = useMemo(() => {
    if (!myBusiness) return 0;
    return myOrders
      .filter((o) => o.status !== 'Cancelled')
      .reduce(
        (sum, o) =>
          sum +
          o.items
            .filter((i) => i.businessId === myBusiness.id)
            .reduce((s, i) => s + i.price * i.quantity, 0),
        0
      );
  }, [myOrders, myBusiness]);

  if (!currentUser || (currentUser.role !== 'seller' && currentUser.role !== 'admin')) {
    return (
      <div className="max-w-lg mx-auto px-5 py-20 text-center space-y-4">
        <Store className="w-10 h-10 text-blue-600 mx-auto" />
        <h1 className="font-display text-2xl font-bold text-slate-900">Seller Hub</h1>
        <p className="text-sm text-slate-600">
          {currentUser?.role === 'customer'
            ? 'Shop registration and management are available only to accounts registered as a Seller.'
            : 'Sign in with a Seller account to register your shop, manage products, pricing, and customer orders.'}
        </p>
        {!currentUser && (
          <button
            type="button"
            onClick={() => navigate('auth')}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer"
          >
            Sign In as Seller
          </button>
        )}
      </div>
    );
  }

  if (!myBusiness) {
    if (currentUser.role !== 'seller') {
      return (
        <div className="max-w-lg mx-auto px-5 py-20 text-center space-y-3">
          <h1 className="font-display text-2xl font-bold text-slate-900">No Store Linked</h1>
          <p className="text-sm text-slate-600">
            Only seller accounts can register a shop on the portal.
          </p>
        </div>
      );
    }

    const handleRegisterShop = (e: React.FormEvent) => {
      e.preventDefault();
      if (!newShopName.trim()) {
        setNewShopError('Please enter your shop name.');
        return;
      }
      setNewShopError('');
      const res = registerSellerShop({
        name: newShopName,
        category: newShopCategory,
        location: newShopLocation,
        phone: newShopPhone,
        description: newShopDesc,
      });
      if (!res.ok) setNewShopError(res.message);
    };

    return (
      <div className="max-w-xl mx-auto px-5 py-12 space-y-6">
        <div className="space-y-1">
          <p className="text-xs font-medium text-blue-700">Seller Hub</p>
          <h1 className="font-display text-3xl font-bold text-slate-900">Register Your Shop</h1>
          <p className="text-sm text-slate-600">
            Set up your shop details to start listing products in the marketplace.
          </p>
        </div>
        <form
          onSubmit={handleRegisterShop}
          className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
        >
          {newShopError && (
            <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-sm text-rose-800">
              {newShopError}
            </div>
          )}
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Shop Name</label>
            <input
              required
              value={newShopName}
              onChange={(e) => setNewShopName(e.target.value)}
              placeholder="Enter your shop name"
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Category</label>
              <select
                value={newShopCategory}
                onChange={(e) => setNewShopCategory(e.target.value as ProductCategory)}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Phone</label>
              <input
                required
                value={newShopPhone}
                onChange={(e) => setNewShopPhone(e.target.value)}
                placeholder="10-digit mobile number"
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg font-mono"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Location</label>
            <input
              required
              value={newShopLocation}
              onChange={(e) => setNewShopLocation(e.target.value)}
              placeholder="Area, City"
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Description</label>
            <textarea
              rows={3}
              value={newShopDesc}
              onChange={(e) => setNewShopDesc(e.target.value)}
              placeholder="Briefly describe what your shop sells..."
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer"
          >
            Register Shop
          </button>
        </form>
      </div>
    );
  }

  const openNewProduct = () => {
    setEditingId(null);
    setPName('');
    setPCategory(myBusiness.category);
    setPPrice('250');
    setPStock('20');
    setPUnit('1 pack');
    setPDesc('');
    setPImage('');
    setShowForm(true);
  };

  const openEditProduct = (p: Product) => {
    setEditingId(p.id);
    setPName(p.name);
    setPCategory(p.category);
    setPPrice(String(p.price));
    setPStock(String(p.stock));
    setPUnit(p.unit);
    setPDesc(p.description);
    setPImage(p.image);
    setShowForm(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pName.trim()) return;
    const finalImage = pImage.trim() || CATEGORY_IMAGE_MAP[pCategory];
    if (editingId) {
      updateProduct(editingId, {
        name: pName.trim(),
        category: pCategory,
        price: Math.max(1, Number(pPrice) || 1),
        stock: Math.max(0, Math.floor(Number(pStock) || 0)),
        unit: pUnit.trim() || '1 unit',
        description: pDesc.trim() || 'Fresh local listing from Vijayapura.',
        image: finalImage,
      });
    } else {
      addProduct({
        businessId: myBusiness.id,
        name: pName.trim(),
        category: pCategory,
        price: Math.max(1, Number(pPrice) || 1),
        stock: Math.max(0, Math.floor(Number(pStock) || 0)),
        unit: pUnit.trim() || '1 unit',
        description: pDesc.trim() || 'Fresh local listing from Vijayapura.',
        image: finalImage,
      });
    }
    setShowForm(false);
    setEditingId(null);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateBusiness(myBusiness.id, {
      name: (bizName || myBusiness.name).trim(),
      location: (bizLocation || myBusiness.location).trim(),
      phone: (bizPhone || myBusiness.phone).trim(),
      description: (bizDesc || myBusiness.description).trim(),
    });
  };

  const chartData = myProducts.map((p) => ({
    name: p.name.length > 16 ? `${p.name.slice(0, 16)}…` : p.name,
    sales: p.salesCount,
    views: p.views,
  }));

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-blue-700">Seller Hub · DEMO MODE</p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 mt-1">
            {myBusiness.name}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {myBusiness.category} · {myBusiness.location} · Status: {myBusiness.status}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setTab('products');
            openNewProduct();
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          Add Product
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {(
          [
            { id: 'overview', label: 'Overview' },
            { id: 'products', label: `Products (${myProducts.length})` },
            { id: 'orders', label: `Orders (${myOrders.length})` },
            { id: 'profile', label: 'Store Profile' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setTab(item.id);
              if (item.id === 'profile') {
                setBizName(myBusiness.name);
                setBizLocation(myBusiness.location);
                setBizPhone(myBusiness.phone);
                setBizDesc(myBusiness.description);
              }
            }}
            className={`px-4 py-2 text-sm font-medium rounded-lg cursor-pointer transition-colors ${
              tab === item.id
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500">Store Revenue (Orders)</p>
              <p className="font-mono text-2xl font-bold tabular-nums text-slate-900 mt-1">
                {formatINR(sellerRevenue)}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500">Store Visits</p>
              <p className="font-mono text-2xl font-bold tabular-nums text-slate-900 mt-1">
                {myBusiness.visits.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500">Active Listings</p>
              <p className="font-mono text-2xl font-bold tabular-nums text-slate-900 mt-1">
                {myProducts.length}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500">Orders Received</p>
              <p className="font-mono text-2xl font-bold tabular-nums text-slate-900 mt-1">
                {myOrders.length}
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Product Units Sold
              </h2>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#475569' }} />
                  <YAxis tick={{ fontSize: 12, fill: '#475569' }} />
                  <Tooltip />
                  <Bar dataKey="sales" name="Units Sold" fill="#2563eb" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {tab === 'products' && (
        <div className="space-y-6">
          {showForm && (
            <form
              onSubmit={handleSaveProduct}
              className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  {editingId ? 'Edit Product' : 'Add New Product'}
                </h2>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Product Name
                  </label>
                  <input
                    required
                    value={pName}
                    onChange={(e) => setPName(e.target.value)}
                    placeholder="e.g., Cold-Pressed Groundnut Oil"
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Category</label>
                  <select
                    value={pCategory}
                    onChange={(e) => setPCategory(e.target.value as ProductCategory)}
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Unit</label>
                  <input
                    value={pUnit}
                    onChange={(e) => setPUnit(e.target.value)}
                    placeholder="e.g., 1 L bottle"
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Price (INR)
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={pPrice}
                    onChange={(e) => setPPrice(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Stock Count
                  </label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={pStock}
                    onChange={(e) => setPStock(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Image URL (optional)
                  </label>
                  <input
                    value={pImage}
                    onChange={(e) => setPImage(e.target.value)}
                    placeholder="Leave blank for category photo"
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={pDesc}
                  onChange={(e) => setPDesc(e.target.value)}
                  placeholder="Describe quality, origin, and usage so customers and Vyapar AI match it accurately..."
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer"
              >
                {editingId ? 'Save Changes' : 'Publish Product'}
              </button>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {myProducts.map((p) => (
              <div
                key={p.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] bg-slate-100">
                  <MediaImage
                    src={p.image}
                    alt={p.name}
                    fallbackLabel={p.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <p className="text-xs text-slate-500">
                    {p.category} · {p.stock} in stock
                  </p>
                  <h3 className="font-display text-base font-semibold text-slate-900 mt-1">
                    {p.name}
                  </h3>
                  <p className="font-mono text-sm font-semibold text-blue-700 mt-1">
                    {formatINR(p.price)}
                    <span className="font-sans text-xs font-normal text-slate-500 ml-1.5">
                      {p.unit}
                    </span>
                  </p>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEditProduct(p)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteProduct(p.id)}
                      className="inline-flex items-center justify-center gap-1 px-3 py-1.5 text-xs font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div className="space-y-4">
          {myOrders.length === 0 ? (
            <div className="py-16 text-center border border-dashed border-slate-300 rounded-xl">
              <Package className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="text-sm text-slate-600">No orders for this store yet.</p>
            </div>
          ) : (
            myOrders.map((ord) => (
              <div
                key={ord.id}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-sm font-semibold text-slate-900">
                      {ord.orderNumber}
                    </span>
                    <span className="text-xs text-slate-500">· {ord.customerName}</span>
                    <span className="text-xs text-slate-500">· {ord.paymentMethod}</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    {ord.deliveryAddress}, {ord.city} - {ord.pincode}
                  </p>
                  <p className="text-xs text-emerald-700 font-medium">
                    Est. delivery:{' '}
                    {formatDeliveryDate(
                      ord.estimatedDeliveryDate ?? getEstimatedDeliveryDate(ord.createdAt)
                    )}{' '}
                    (4 days after order)
                  </p>
                  <p className="text-xs font-mono font-semibold text-blue-700">
                    Total: {formatINR(ord.total)}
                  </p>
                </div>

                <select
                  value={ord.status}
                  aria-label={`Order status for ${ord.orderNumber}`}
                  onChange={(e) => updateOrderStatus(ord.id, e.target.value as OrderStatus)}
                  className="px-3 py-2 text-xs font-semibold border border-slate-300 rounded-lg bg-white shrink-0"
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'profile' && (
        <form
          onSubmit={handleSaveProfile}
          className="max-w-2xl bg-white border border-slate-200 rounded-xl p-6 space-y-4"
        >
          <h2 className="font-display text-lg font-semibold text-slate-900">Business Profile</h2>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Business Name</label>
            <input
              value={bizName}
              onChange={(e) => setBizName(e.target.value)}
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Location</label>
              <input
                value={bizLocation}
                onChange={(e) => setBizLocation(e.target.value)}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Phone</label>
              <input
                value={bizPhone}
                onChange={(e) => setBizPhone(e.target.value)}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg font-mono"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Description</label>
            <textarea
              rows={3}
              value={bizDesc}
              onChange={(e) => setBizDesc(e.target.value)}
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer"
          >
            Save Store Profile
          </button>
        </form>
      )}
    </div>
  );
}
