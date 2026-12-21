import { Mail, Package, ShoppingBag, Sparkles, Truck } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { formatDeliveryDate, formatINR, getEstimatedDeliveryDate } from '../data/seedData';
import { MediaImage } from '../components/MediaImage';

export function OrdersPage() {
  const { orders, currentUser, navigate } = usePortal();

  const visibleOrders =
    currentUser?.role === 'customer'
      ? orders.filter((o) => o.customerId === currentUser.id)
      : orders;

  return (
    <div className="max-w-[1000px] mx-auto px-5 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-blue-700">Order History · DEMO PAYMENTS</p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 mt-1">
            {currentUser?.role === 'customer' ? 'Your orders' : 'Recent portal orders'}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Track simulated local deliveries, payment reference codes, and email order copies.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => navigate('assistant')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Ask Vyapar AI
          </button>
          <button
            type="button"
            onClick={() => navigate('marketplace')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Shop More
          </button>
        </div>
      </div>

      {visibleOrders.length === 0 ? (
        <div className="py-16 text-center border border-dashed border-slate-300 rounded-xl space-y-3">
          <Package className="w-9 h-9 text-slate-300 mx-auto" />
          <p className="text-base font-medium text-slate-900">No orders yet</p>
          <p className="text-sm text-slate-500">
            Browse the marketplace or ask Vyapar AI to find products from local shops.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleOrders.map((ord) => {
            const customerNote = ord.emailNotifications?.find(
              (n) => n.recipientRole === 'customer'
            );
            const sellerNotes =
              ord.emailNotifications?.filter((n) => n.recipientRole === 'seller') ?? [];

            return (
              <article
                key={ord.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden"
              >
                <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono font-semibold text-slate-900">{ord.orderNumber}</span>
                    <span className="text-slate-500">
                      {new Date(ord.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                    <span className="text-slate-500">{ord.paymentMethod}</span>
                    <span className="font-mono text-slate-400">{ord.paymentRef}</span>
                  </div>
                  <span className="font-semibold text-blue-700">{ord.status}</span>
                </div>

                <div className="p-5 space-y-3">
                  {ord.items.map((item) => (
                    <div key={`${ord.id}-${item.productId}`} className="flex items-center gap-3.5">
                      <MediaImage
                        src={item.image}
                        alt={item.productName}
                        fallbackLabel={item.productName}
                        className="w-14 h-14 rounded-lg object-cover bg-slate-100 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          {item.productName}
                        </p>
                        <p className="text-xs text-slate-500 truncate">
                          {item.businessName} · Qty {item.quantity}
                        </p>
                      </div>
                      <span className="font-mono text-sm font-semibold tabular-nums text-slate-900">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}

                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="space-y-1">
                      <p className="text-slate-500">
                        Deliver to: {ord.customerName}
                        {ord.customerEmail ? ` (${ord.customerEmail})` : ''}, {ord.deliveryAddress},{' '}
                        {ord.city} - {ord.pincode}
                      </p>
                      <p className="inline-flex items-center gap-1.5 text-emerald-700 font-medium">
                        <Truck className="w-3.5 h-3.5" />
                        {ord.status === 'Delivered' ? 'Delivered on/by' : 'Est. delivery'}:{' '}
                        {formatDeliveryDate(
                          ord.estimatedDeliveryDate ?? getEstimatedDeliveryDate(ord.createdAt)
                        )}
                      </p>
                    </div>
                    <span className="font-mono text-sm font-bold tabular-nums text-slate-900">
                      Total: {formatINR(ord.total)}
                    </span>
                  </div>

                  {customerNote?.status === 'sent' && (
                    <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-emerald-700">
                      <Mail className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        Confirmation email sent to {ord.customerEmail} ·{' '}
                        {sellerNotes.filter((n) => n.status === 'sent').length} seller email(s) sent
                      </span>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
