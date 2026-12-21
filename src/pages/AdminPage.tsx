import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Shield } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { formatDeliveryDate, formatINR, getEstimatedDeliveryDate } from '../data/seedData';
import { Business } from '../types/portal';

export function AdminPage() {
  const {
    currentUser,
    users,
    businesses,
    products,
    orders,
    activity,
    loginDemoRole,
    toggleProductFlag,
    updateBusinessStatus,
  } = usePortal();

  const [tab, setTab] = useState<'businesses' | 'products' | 'users' | 'orders' | 'activity'>(
    'businesses'
  );

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="max-w-lg mx-auto px-5 py-20 text-center space-y-4">
        <Shield className="w-10 h-10 text-violet-700 mx-auto" />
        <h1 className="font-display text-2xl font-bold text-slate-900">Admin Console</h1>
        <p className="text-sm text-slate-600">
          This area is restricted to portal administrators for moderating listings, verifying local
          shops, and monitoring activity.
        </p>
        <button
          type="button"
          onClick={() => loginDemoRole('admin')}
          className="px-5 py-2.5 text-sm font-semibold text-white bg-violet-700 hover:bg-violet-800 rounded-lg cursor-pointer"
        >
          Launch Admin Demo
        </button>
      </div>
    );
  }

  const flaggedCount = products.filter((p) => p.flagged).length;

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-6 py-10 space-y-8">
      <div className="pb-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-violet-700">Administrator Console · DEMO MODE</p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 mt-1">
            Platform moderation &amp; activity
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Verify local shops, review flagged listings, and monitor sample orders.
          </p>
        </div>
        <span className="text-xs font-mono text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-md self-start sm:self-auto">
          {flaggedCount} flagged listing(s)
        </span>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Registered Users</p>
          <p className="font-mono text-2xl font-bold tabular-nums text-slate-900 mt-1">
            {users.length}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Businesses</p>
          <p className="font-mono text-2xl font-bold tabular-nums text-slate-900 mt-1">
            {businesses.length}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Product Listings</p>
          <p className="font-mono text-2xl font-bold tabular-nums text-slate-900 mt-1">
            {products.length}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Orders Monitored</p>
          <p className="font-mono text-2xl font-bold tabular-nums text-slate-900 mt-1">
            {orders.length}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {(
          [
            { id: 'businesses', label: `Businesses (${businesses.length})` },
            { id: 'products', label: `Products (${products.length})` },
            { id: 'users', label: `Users (${users.length})` },
            { id: 'orders', label: `Orders (${orders.length})` },
            { id: 'activity', label: 'Activity Log' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`px-4 py-2 text-sm font-medium rounded-lg cursor-pointer transition-colors ${
              tab === item.id ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'businesses' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs text-slate-600 border-b border-slate-200">
              <tr>
                <th className="px-5 py-3 font-semibold">Business</th>
                <th className="px-5 py-3 font-semibold">Owner</th>
                <th className="px-5 py-3 font-semibold">Category</th>
                <th className="px-5 py-3 font-semibold">Location</th>
                <th className="px-5 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {businesses.map((biz) => (
                <tr key={biz.id}>
                  <td className="px-5 py-3.5 font-semibold text-slate-900">{biz.name}</td>
                  <td className="px-5 py-3.5 text-slate-600">{biz.ownerName}</td>
                  <td className="px-5 py-3.5 text-slate-600">{biz.category}</td>
                  <td className="px-5 py-3.5 text-slate-600">{biz.location}</td>
                  <td className="px-5 py-3.5">
                    <select
                      value={biz.status}
                      aria-label={`Status for ${biz.name}`}
                      onChange={(e) =>
                        updateBusinessStatus(biz.id, e.target.value as Business['status'])
                      }
                      className="px-2.5 py-1.5 text-xs font-medium border border-slate-300 rounded-lg bg-white"
                    >
                      <option value="Verified">Verified</option>
                      <option value="Pending">Pending</option>
                      <option value="Suspended">Suspended</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'products' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs text-slate-600 border-b border-slate-200">
              <tr>
                <th className="px-5 py-3 font-semibold">Product</th>
                <th className="px-5 py-3 font-semibold">Category</th>
                <th className="px-5 py-3 font-semibold text-right">Price</th>
                <th className="px-5 py-3 font-semibold">Moderation</th>
                <th className="px-5 py-3 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((p) => (
                <tr key={p.id}>
                  <td className="px-5 py-3.5">
                    <p className="font-semibold text-slate-900">{p.name}</p>
                    {p.flagReason && (
                      <p className="text-xs text-amber-700 mt-0.5">{p.flagReason}</p>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">{p.category}</td>
                  <td className="px-5 py-3.5 text-right font-mono tabular-nums">
                    {formatINR(p.price)}
                  </td>
                  <td className="px-5 py-3.5">
                    {p.flagged ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-800">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Flagged
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Approved
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => toggleProductFlag(p.id)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer ${
                        p.flagged
                          ? 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                          : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
                      }`}
                    >
                      {p.flagged ? 'Approve Listing' : 'Flag Listing'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'users' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs text-slate-600 border-b border-slate-200">
              <tr>
                <th className="px-5 py-3 font-semibold">Name</th>
                <th className="px-5 py-3 font-semibold">Email</th>
                <th className="px-5 py-3 font-semibold">Role</th>
                <th className="px-5 py-3 font-semibold">Location</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="px-5 py-3.5 font-semibold text-slate-900">{u.name}</td>
                  <td className="px-5 py-3.5 font-mono text-xs text-slate-600">{u.email}</td>
                  <td className="px-5 py-3.5 capitalize text-slate-700">{u.role}</td>
                  <td className="px-5 py-3.5 text-slate-600">{u.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'orders' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs text-slate-600 border-b border-slate-200">
              <tr>
                <th className="px-5 py-3 font-semibold">Order</th>
                <th className="px-5 py-3 font-semibold">Customer</th>
                <th className="px-5 py-3 font-semibold">Payment</th>
                <th className="px-5 py-3 font-semibold">Delivery Date</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map((o) => (
                <tr key={o.id}>
                  <td className="px-5 py-3.5 font-mono text-xs font-semibold text-slate-900">
                    {o.orderNumber}
                  </td>
                  <td className="px-5 py-3.5 text-slate-700">{o.customerName}</td>
                  <td className="px-5 py-3.5 text-slate-600">{o.paymentMethod}</td>
                  <td className="px-5 py-3.5 text-xs text-slate-700 whitespace-nowrap">
                    {formatDeliveryDate(
                      o.estimatedDeliveryDate ?? getEstimatedDeliveryDate(o.createdAt)
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-slate-700">{o.status}</td>
                  <td className="px-5 py-3.5 text-right font-mono tabular-nums font-semibold">
                    {formatINR(o.total)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'activity' && (
        <ul className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
          {activity.map((ev) => (
            <li key={ev.id} className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
              <div>
                <span className="font-semibold text-slate-900">{ev.actor}</span>{' '}
                <span className="text-slate-600">— {ev.action}</span>
              </div>
              <span className="text-xs font-mono text-slate-400 shrink-0">
                {new Date(ev.timestamp).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
