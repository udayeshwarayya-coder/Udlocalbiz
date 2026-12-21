import { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BarChart3, Eye, ShoppingBag, TrendingUp, Users } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import {
  CATEGORIES,
  formatINR,
  MONTHLY_SALES_BASELINE,
  WEEKLY_SALES_BASELINE,
} from '../data/seedData';

const BAR_COLORS = ['#2563eb', '#6d28d9', '#0f172a', '#0284c7', '#4f46e5', '#475569'];

export function AnalyticsPage() {
  const { orders, products, businesses, users } = usePortal();
  const [period, setPeriod] = useState<'monthly' | 'weekly'>('monthly');

  const stats = useMemo(() => {
    const orderRevenue = orders
      .filter((o) => o.status !== 'Cancelled')
      .reduce((sum, o) => sum + o.total, 0);
    const totalViews = products.reduce((sum, p) => sum + p.views, 0);
    const totalVisits = businesses.reduce((sum, b) => sum + b.visits, 0);
    const customerCount = users.filter((u) => u.role === 'customer').length;
    return { orderRevenue, totalViews, totalVisits, customerCount };
  }, [orders, products, businesses, users]);

  const categoryData = useMemo(() => {
    const totals = new Map<string, { category: string; revenue: number; units: number }>();
    for (const cat of CATEGORIES) {
      totals.set(cat, { category: cat, revenue: 0, units: 0 });
    }
    for (const ord of orders) {
      if (ord.status === 'Cancelled') continue;
      for (const item of ord.items) {
        const entry = totals.get(item.category) ?? { category: item.category, revenue: 0, units: 0 };
        entry.revenue += item.price * item.quantity;
        entry.units += item.quantity;
        totals.set(item.category, entry);
      }
    }
    return Array.from(totals.values()).sort((a, b) => b.revenue - a.revenue);
  }, [orders]);

  const popularProducts = useMemo(() => {
    return [...products]
      .sort((a, b) => b.salesCount - a.salesCount)
      .slice(0, 6)
      .map((p) => {
        const biz = businesses.find((b) => b.id === p.businessId);
        return {
          ...p,
          shopName: biz?.name ?? 'Demo Shop',
          revenue: p.price * p.salesCount,
        };
      });
  }, [products, businesses]);

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-6 py-10 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-blue-700 inline-flex items-center gap-1.5">
            <BarChart3 className="w-3.5 h-3.5" />
            Market Analytics · DEMO DATA
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 mt-1">
            Local commerce performance insights
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Live calculations from portal orders and product views combined with clearly labeled
            historical baseline series for presentation.
          </p>
        </div>

        <div className="inline-flex p-1 bg-slate-100 rounded-lg shrink-0 self-start md:self-auto">
          <button
            type="button"
            onClick={() => setPeriod('monthly')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              period === 'monthly' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            Monthly Growth
          </button>
          <button
            type="button"
            onClick={() => setPeriod('weekly')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              period === 'weekly' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            Weekly Activity
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">Portal Order Revenue</span>
            <TrendingUp className="w-4 h-4 text-blue-600" />
          </div>
          <p className="font-mono text-2xl font-bold tabular-nums text-slate-900">
            {formatINR(stats.orderRevenue)}
          </p>
          <p className="text-[11px] text-slate-500">From {orders.length} tracked orders</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">Total Orders</span>
            <ShoppingBag className="w-4 h-4 text-violet-600" />
          </div>
          <p className="font-mono text-2xl font-bold tabular-nums text-slate-900">
            {orders.length}
          </p>
          <p className="text-[11px] text-slate-500">
            {orders.filter((o) => o.status === 'Delivered').length} delivered
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">Registered Customers</span>
            <Users className="w-4 h-4 text-slate-700" />
          </div>
          <p className="font-mono text-2xl font-bold tabular-nums text-slate-900">
            {stats.customerCount}
          </p>
          <p className="text-[11px] text-slate-500">Across {businesses.length} local demo shops</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">Total Product Views</span>
            <Eye className="w-4 h-4 text-blue-700" />
          </div>
          <p className="font-mono text-2xl font-bold tabular-nums text-slate-900">
            {stats.totalViews.toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-slate-500">
            {stats.totalVisits.toLocaleString('en-IN')} storefront visits
          </p>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                {period === 'monthly'
                  ? 'Monthly Sales vs Previous Period'
                  : 'Weekly Sales & Customer Activity'}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Simulated historical trend for demonstration (DEMO DATA)
              </p>
            </div>
            <span className="text-[10px] font-mono text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md shrink-0">
              DEMO DATA
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              {period === 'monthly' ? (
                <AreaChart data={MONTHLY_SALES_BASELINE} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#475569' }} />
                  <YAxis tick={{ fontSize: 12, fill: '#475569' }} tickFormatter={(v) => `₹${Math.round(v / 1000)}k`} />
                  <Tooltip formatter={(val) => [formatINR(Number(val)), '']} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Area
                    type="monotone"
                    dataKey="sales"
                    name="Current Period (₹)"
                    stroke="#2563eb"
                    fill="#dbeafe"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="previous"
                    name="Previous Period (₹)"
                    stroke="#6d28d9"
                    fill="#ede9fe"
                    strokeWidth={2}
                  />
                </AreaChart>
              ) : (
                <BarChart data={WEEKLY_SALES_BASELINE} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#475569' }} />
                  <YAxis tick={{ fontSize: 12, fill: '#475569' }} tickFormatter={(v) => `₹${Math.round(v / 1000)}k`} />
                  <Tooltip formatter={(val) => [formatINR(Number(val)), 'Sales']} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="sales" name="Daily Sales (₹)" fill="#2563eb" radius={[6, 6, 0, 0]} />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Category-wise Revenue
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Calculated directly from active orders in your browser
            </p>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={categoryData}
                layout="vertical"
                margin={{ top: 5, right: 18, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                <XAxis
                  type="number"
                  tick={{ fontSize: 11, fill: '#475569' }}
                  tickFormatter={(v) => `₹${v}`}
                />
                <YAxis
                  type="category"
                  dataKey="category"
                  width={92}
                  tick={{ fontSize: 12, fill: '#334155' }}
                />
                <Tooltip formatter={(val) => [formatINR(Number(val)), 'Revenue']} />
                <Bar dataKey="revenue" radius={[0, 6, 6, 0]}>
                  {categoryData.map((entry, idx) => (
                    <Cell key={entry.category} fill={BAR_COLORS[idx % BAR_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Popular Products Table */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Most Popular Products
            </h2>
            <p className="text-xs text-slate-500">Ranked by total units sold in the portal</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs text-slate-600 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 font-semibold">Product</th>
                <th className="px-6 py-3 font-semibold">Local Shop</th>
                <th className="px-6 py-3 font-semibold">Category</th>
                <th className="px-6 py-3 font-semibold text-right">Price</th>
                <th className="px-6 py-3 font-semibold text-right">Views</th>
                <th className="px-6 py-3 font-semibold text-right">Units Sold</th>
                <th className="px-6 py-3 font-semibold text-right">Est. Revenue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {popularProducts.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="px-6 py-3.5 font-medium text-slate-900">{p.name}</td>
                  <td className="px-6 py-3.5 text-slate-600">{p.shopName}</td>
                  <td className="px-6 py-3.5 text-slate-600">{p.category}</td>
                  <td className="px-6 py-3.5 text-right font-mono tabular-nums">
                    {formatINR(p.price)}
                  </td>
                  <td className="px-6 py-3.5 text-right font-mono tabular-nums text-slate-600">
                    {p.views}
                  </td>
                  <td className="px-6 py-3.5 text-right font-mono tabular-nums font-medium">
                    {p.salesCount}
                  </td>
                  <td className="px-6 py-3.5 text-right font-mono tabular-nums font-semibold text-blue-700">
                    {formatINR(p.revenue)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
