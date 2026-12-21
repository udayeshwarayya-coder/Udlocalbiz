import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Loader2,
  Mail,
  Minus,
  Plus,
  QrCode,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { formatDeliveryDate, formatINR, getEstimatedDeliveryDate } from '../data/seedData';
import { Order, OrderEmailNotification, PaymentMethod } from '../types/portal';
import { MediaImage } from './MediaImage';

type DrawerStep = 'cart' | 'checkout' | 'confirmed';

export function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    cartSubtotal,
    products,
    businesses,
    currentUser,
    updateCartQty,
    removeFromCart,
    placeDemoOrder,
    saveOrderNotifications,
    notify,
    navigate,
  } = usePortal();

  const [step, setStep] = useState<DrawerStep>('cart');
  const [customerName, setCustomerName] = useState(currentUser?.name ?? '');
  const [customerEmail, setCustomerEmail] = useState(currentUser?.email ?? '');
  const [customerPhone, setCustomerPhone] = useState(currentUser?.phone ?? '');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [city, setCity] = useState('Vijayapura');
  const [pincode, setPincode] = useState('586103');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI QR (Demo)');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [dispatchingEmails, setDispatchingEmails] = useState(false);
  const [emailStatus, setEmailStatus] = useState<{
    kind: 'sent' | 'partial' | 'error';
    text: string;
  } | null>(null);

  if (!cartOpen) return null;

  const deliveryFee = cartSubtotal === 0 || cartSubtotal >= 500 ? 0 : 40;
  const total = cartSubtotal + deliveryFee;

  const distinctSellerCount = new Set(
    cart
      .map((ci) => products.find((p) => p.id === ci.productId)?.businessId)
      .filter((id): id is string => Boolean(id))
  ).size;

  const closeDrawer = () => {
    setCartOpen(false);
    if (step === 'confirmed') {
      setStep('cart');
      setConfirmedOrder(null);
      setEmailStatus(null);
    }
  };

  const openCheckout = () => {
    if (!customerName && currentUser?.name) setCustomerName(currentUser.name);
    if (!customerEmail && currentUser?.email) setCustomerEmail(currentUser.email);
    if (!customerPhone && currentUser?.phone) setCustomerPhone(currentUser.phone);
    setFormError('');
    setStep('checkout');
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !customerName.trim() ||
      !customerEmail.trim() ||
      !customerPhone.trim() ||
      !deliveryAddress.trim() ||
      !pincode.trim()
    ) {
      setFormError('Please fill in your name, email, phone number, delivery address, and PIN code.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(customerEmail.trim())) {
      setFormError('Please enter a valid email address to receive your order copy.');
      return;
    }
    if (customerPhone.replace(/\D/g, '').length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setFormError('');
    const created = placeDemoOrder({
      customerName,
      customerEmail,
      customerPhone,
      deliveryAddress,
      city: city || 'Vijayapura',
      pincode,
      paymentMethod,
    });
    if (created) {
      setConfirmedOrder(created);
      setEmailStatus(null);
      setStep('confirmed');
      setDispatchingEmails(true);

      try {
        const response = await fetch('/api/orders/notify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderNumber: created.orderNumber,
            customerName: created.customerName,
            customerEmail: created.customerEmail,
            customerPhone: created.customerPhone,
            deliveryAddress: created.deliveryAddress,
            city: created.city,
            pincode: created.pincode,
            paymentMethod: created.paymentMethod,
            paymentRef: created.paymentRef,
            createdAt: created.createdAt,
            items: created.items.map((item) => ({
              productId: item.productId,
              productName: item.productName,
              businessId: item.businessId,
              businessName: item.businessName,
              sellerEmail: item.sellerEmail || '',
              sellerPhone: item.sellerPhone || '',
              category: item.category,
              price: item.price,
              quantity: item.quantity,
            })),
          }),
        });
        const data = (await response.json().catch(() => ({}))) as {
          deliveryMode?: 'smtp' | 'n8n';
          sentCount?: number;
          failedCount?: number;
          sellerCount?: number;
          notifications?: OrderEmailNotification[];
          error?: string;
        };
        if (response.ok && Array.isArray(data.notifications)) {
          saveOrderNotifications(created.id, data.notifications);
          const failed = data.failedCount ?? 0;
          const sellers = data.sellerCount ?? 1;
          const viaN8n = data.deliveryMode === 'n8n';
          if (failed === 0) {
            setEmailStatus({
              kind: 'sent',
              text: viaN8n
                ? `Order dispatched to n8n email automation for ${created.customerEmail} and ${sellers} seller${sellers === 1 ? '' : 's'}.`
                : `Confirmation email with order copy sent to ${created.customerEmail}, and ${sellers} separate order email${sellers === 1 ? '' : 's'} sent to the seller${sellers === 1 ? '' : 's'}.`,
            });
            notify(viaN8n ? 'Order sent to n8n email automation.' : 'Order confirmation and seller emails sent.');
          } else {
            const firstErr = data.notifications.find((n) => n.status === 'failed')?.error;
            setEmailStatus({
              kind: 'partial',
              text: `Sent ${data.sentCount ?? 0} of ${data.notifications.length} email(s).${firstErr ? ` (${firstErr})` : ''}`,
            });
            notify('Some order emails could not be delivered.', 'error');
          }
        } else {
          const msg =
            data.error ||
            'Email automation is not configured yet. Add N8N_WEBHOOK_URL or SMTP_PASS in Settings > Secrets.';
          setEmailStatus({ kind: 'error', text: msg });
          notify(msg, 'error');
        }
      } catch {
        const msg = 'Order saved, but the email server could not be reached.';
        setEmailStatus({ kind: 'error', text: msg });
        notify(msg, 'error');
      } finally {
        setDispatchingEmails(false);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close shopping cart"
        onClick={closeDrawer}
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px] cursor-pointer"
      />

      {/* Drawer Panel */}
      <aside
        aria-label="Shopping cart and demo checkout"
        className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Back to cart"
                className="p-1.5 -ml-1.5 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-lg font-semibold text-slate-900">
              {step === 'cart'
                ? 'Shopping Cart'
                : step === 'checkout'
                  ? 'Demo Checkout'
                  : 'Order Confirmed'}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close drawer"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'cart' && (
            <>
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <ShoppingBag className="w-10 h-10 text-slate-300 mb-3 stroke-[1.5]" />
                  <p className="text-base font-medium text-slate-900">Your cart is empty</p>
                  <p className="text-sm text-slate-500 mt-1 max-w-xs">
                    Browse products from Vijayapura local demo businesses and add items to try the
                    demo checkout.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      closeDrawer();
                      navigate('marketplace');
                    }}
                    className="mt-5 px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer"
                  >
                    Explore Marketplace
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-xs text-slate-500">
                    Free local delivery on orders of ₹500+ · Est. delivery:{' '}
                    <span className="font-medium text-slate-700">
                      {formatDeliveryDate(getEstimatedDeliveryDate())}
                    </span>{' '}
                    (4 days)
                  </p>
                  <ul className="divide-y divide-slate-100">
                    {cart.map((item) => {
                      const product = products.find((p) => p.id === item.productId);
                      if (!product) return null;
                      const biz = businesses.find((b) => b.id === product.businessId);
                      return (
                        <li key={item.productId} className="py-4 flex gap-4">
                          <MediaImage
                            src={product.image}
                            alt={product.name}
                            fallbackLabel={product.name}
                            className="w-20 h-20 rounded-lg object-cover bg-slate-100 shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-slate-900 truncate">
                              {product.name}
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5 truncate">
                              {biz?.name ?? 'Demo Shop'} · {product.unit}
                            </p>
                            <div className="mt-3 flex items-center justify-between gap-2">
                              <div className="inline-flex items-center border border-slate-200 rounded-lg">
                                <button
                                  type="button"
                                  onClick={() => updateCartQty(item.productId, item.quantity - 1)}
                                  aria-label="Decrease quantity"
                                  className="w-8 h-8 flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span className="w-8 text-center text-sm font-medium tabular-nums">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateCartQty(item.productId, item.quantity + 1)}
                                  aria-label="Increase quantity"
                                  className="w-8 h-8 flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              <div className="flex items-center gap-3">
                                <span className="text-sm font-semibold font-mono tabular-nums text-slate-900">
                                  {formatINR(product.price * item.quantity)}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => removeFromCart(item.productId)}
                                  aria-label="Remove item"
                                  className="text-slate-400 hover:text-rose-600 cursor-pointer"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="demo-checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-5">
              <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-xs leading-relaxed">
                <strong>DEMO PAYMENT ONLY:</strong> No real money is processed or charged. This
                checkout demonstrates the complete order workflow for your project presentation.
              </div>

              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 text-blue-950 text-xs flex items-center gap-2">
                <Truck className="w-4 h-4 text-blue-700 shrink-0" />
                <span>
                  Estimated delivery:{' '}
                  <strong>{formatDeliveryDate(getEstimatedDeliveryDate())}</strong> (4 days after
                  order)
                </span>
              </div>

              {formError && (
                <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-xs">
                  {formError}
                </div>
              )}

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-900">Customer Details</h3>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g., Ananya Deshmukh"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Email Address (for order copy)
                  </label>
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:border-blue-600"
                  />
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2">
                  <Mail className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>
                    After placing this order, <strong>1 confirmation email</strong> (with attached
                    order copy) goes to you and <strong>{distinctSellerCount} separate alert email{distinctSellerCount === 1 ? '' : 's'}</strong> go to each seller in your cart.
                  </span>
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-100">
                <h3 className="text-sm font-semibold text-slate-900">Delivery Address</h3>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Street Address / Landmark
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="House no., road, nearby landmark"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:border-blue-600"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">City</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:border-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">PIN Code</label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg font-mono tabular-nums focus:border-blue-600"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-100">
                <h3 className="text-sm font-semibold text-slate-900">
                  Payment Method (Simulated)
                </h3>
                <div className="space-y-2">
                  {(
                    [
                      { id: 'UPI QR (Demo)', label: 'UPI QR Code (Demo)', icon: QrCode },
                      { id: 'Cash on Delivery (Demo)', label: 'Cash on Delivery (Demo)', icon: Truck },
                      { id: 'Card (Demo)', label: 'Debit / Credit Card (Demo)', icon: CreditCard },
                    ] as const
                  ).map((method) => {
                    const Icon = method.icon;
                    const active = paymentMethod === method.id;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                          active
                            ? 'border-blue-600 bg-blue-50 text-blue-900'
                            : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{method.label}</span>
                      </button>
                    );
                  })}
                </div>

                {paymentMethod === 'UPI QR (Demo)' && (
                  <div className="p-4 rounded-lg border border-slate-200 bg-slate-50 flex flex-col items-center text-center">
                    {/* Crisp Demo UPI QR Graphic */}
                    <div className="w-32 h-32 bg-white p-2.5 rounded-lg border border-slate-200 mb-3">
                      <svg viewBox="0 0 100 100" className="w-full h-full text-slate-900" aria-label="Simulated UPI QR code for demonstration">
                        <rect x="4" y="4" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="6" />
                        <rect x="12" y="12" width="12" height="12" fill="currentColor" />
                        <rect x="68" y="4" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="6" />
                        <rect x="76" y="12" width="12" height="12" fill="currentColor" />
                        <rect x="4" y="68" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="6" />
                        <rect x="12" y="76" width="12" height="12" fill="currentColor" />
                        <rect x="40" y="8" width="6" height="6" fill="currentColor" />
                        <rect x="52" y="8" width="6" height="14" fill="currentColor" />
                        <rect x="40" y="22" width="6" height="12" fill="currentColor" />
                        <rect x="8" y="42" width="12" height="6" fill="currentColor" />
                        <rect x="26" y="42" width="18" height="6" fill="currentColor" />
                        <rect x="50" y="40" width="12" height="12" fill="currentColor" />
                        <rect x="68" y="42" width="26" height="6" fill="currentColor" />
                        <rect x="40" y="60" width="8" height="12" fill="currentColor" />
                        <rect x="54" y="64" width="16" height="8" fill="currentColor" />
                        <rect x="78" y="58" width="14" height="14" fill="currentColor" />
                        <rect x="44" y="82" width="14" height="10" fill="currentColor" />
                        <rect x="66" y="80" width="24" height="12" fill="currentColor" />
                      </svg>
                    </div>
                    <p className="text-xs font-mono text-slate-700">localbizportal.demo@upi</p>
                    <p className="text-xs text-slate-500 mt-1">
                      Sample QR for demonstration — click Confirm Demo Order below to complete.
                    </p>
                  </div>
                )}
              </div>
            </form>
          )}

          {step === 'confirmed' && confirmedOrder && (
            <div className="space-y-5 py-4">
              <div className="text-center space-y-2">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="font-display text-xl font-bold text-slate-900">
                  Order {confirmedOrder.orderNumber} Confirmed
                </h3>
                <p className="text-sm text-slate-600">
                  DEMO PAYMENT recorded successfully. Preparing simulated dispatch.
                </p>
              </div>

              <div className="border-t border-b border-slate-200 py-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Customer</span>
                  <span className="font-medium text-slate-900">{confirmedOrder.customerName}</span>
                </div>
                {confirmedOrder.customerEmail && (
                  <div className="flex justify-between gap-3">
                    <span className="text-slate-500">Email</span>
                    <span className="font-mono text-xs text-slate-700 truncate">
                      {confirmedOrder.customerEmail}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-slate-500">Payment Method</span>
                  <span className="font-medium text-slate-900">{confirmedOrder.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Reference ID</span>
                  <span className="font-mono text-xs text-slate-700">{confirmedOrder.paymentRef}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Estimated Delivery</span>
                  <span className="font-medium text-emerald-700">
                    {formatDeliveryDate(
                      confirmedOrder.estimatedDeliveryDate ??
                        getEstimatedDeliveryDate(confirmedOrder.createdAt)
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Total Paid (Demo)</span>
                  <span className="font-mono font-semibold tabular-nums text-slate-900">
                    {formatINR(confirmedOrder.total)}
                  </span>
                </div>
              </div>

              {dispatchingEmails && (
                <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-700 flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-blue-600 shrink-0" />
                  <span>Sending order confirmation and seller alert emails…</span>
                </div>
              )}

              {!dispatchingEmails && emailStatus && (
                <div
                  className={`p-3.5 rounded-xl border text-xs leading-relaxed flex items-start gap-2 ${
                    emailStatus.kind === 'sent'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : emailStatus.kind === 'partial'
                        ? 'bg-amber-50 border-amber-200 text-amber-900'
                        : 'bg-rose-50 border-rose-200 text-rose-900'
                  }`}
                >
                  <Mail className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{emailStatus.text}</span>
                </div>
              )}

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    closeDrawer();
                    navigate('orders');
                  }}
                  className="w-full py-2.5 px-4 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer"
                >
                  View Order History
                </button>
                <button
                  type="button"
                  onClick={() => {
                    closeDrawer();
                    navigate('marketplace');
                  }}
                  className="w-full py-2.5 px-4 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Summary for Cart / Checkout */}
        {step !== 'confirmed' && cart.length > 0 && (
          <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">{formatINR(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Delivery</span>
                <span className="font-mono tabular-nums">
                  {deliveryFee === 0 ? 'Free' : formatINR(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between font-semibold text-slate-900 pt-1.5 border-t border-slate-200">
                <span>Total (INR)</span>
                <span className="font-mono tabular-nums">{formatINR(total)}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={openCheckout}
                className="w-full py-2.5 px-4 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
              >
                Proceed to Demo Checkout
              </button>
            ) : (
              <button
                type="submit"
                form="demo-checkout-form"
                className="w-full py-2.5 px-4 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
              >
                Confirm Demo Order · {formatINR(total)}
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
