import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  getEstimatedDeliveryDate,
  INITIAL_ACTIVITY,
  INITIAL_BUSINESSES,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_REVIEWS,
  INITIAL_USERS,
} from '../data/seedData';
import {
  ActivityEvent,
  Business,
  CartItem,
  LearningProgress,
  Order,
  OrderEmailNotification,
  OrderStatus,
  PageRoute,
  PaymentMethod,
  Product,
  ProductCategory,
  Review,
  ToastMessage,
  User,
  UserRole,
} from '../types/portal';

const STORAGE_KEY = 'localbizportal_state_v2';

interface PersistedState {
  users: User[];
  businesses: Business[];
  products: Product[];
  orders: Order[];
  reviews: Review[];
  activity: ActivityEvent[];
  cart: CartItem[];
  currentUserId: string | null;
  learningProgress: LearningProgress;
}

const DEFAULT_LEARNING: LearningProgress = {
  steps: {
    1: { completedChecklist: ['s1-c1'], quizScore: null, quizAnswers: {}, isCompleted: false },
    2: { completedChecklist: [], quizScore: null, quizAnswers: {}, isCompleted: false },
    3: { completedChecklist: [], quizScore: null, quizAnswers: {}, isCompleted: false },
    4: { completedChecklist: [], quizScore: null, quizAnswers: {}, isCompleted: false },
    5: { completedChecklist: [], quizScore: null, quizAnswers: {}, isCompleted: false },
  },
  language: 'en',
};

function getInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as PersistedState;
      if (parsed && Array.isArray(parsed.products) && Array.isArray(parsed.businesses)) {
        return parsed;
      }
    }
  } catch {
    // Fallback safely to seeded demo data if localStorage is unavailable or malformed
  }
  return {
    users: INITIAL_USERS,
    businesses: INITIAL_BUSINESSES,
    products: INITIAL_PRODUCTS,
    orders: INITIAL_ORDERS,
    reviews: INITIAL_REVIEWS,
    activity: INITIAL_ACTIVITY,
    cart: [],
    currentUserId: null,
    learningProgress: DEFAULT_LEARNING,
  };
}

interface PortalContextValue {
  route: PageRoute;
  navigate: (page: PageRoute) => void;
  users: User[];
  businesses: Business[];
  products: Product[];
  orders: Order[];
  reviews: Review[];
  activity: ActivityEvent[];
  cart: CartItem[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  cartCount: number;
  cartSubtotal: number;
  currentUser: User | null;
  learningProgress: LearningProgress;
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  notify: (text: string, type?: ToastMessage['type']) => void;
  selectedBusinessFilter: string | null;
  setSelectedBusinessFilter: (bizId: string | null) => void;
  selectedCategoryFilter: ProductCategory | 'All';
  setSelectedCategoryFilter: (cat: ProductCategory | 'All') => void;

  // Auth / Demo Role Switching
  loginDemoRole: (role: UserRole) => void;
  loginWithEmail: (email: string, role?: UserRole) => boolean;
  registerUser: (data: {
    name: string;
    email: string;
    phone: string;
    role: UserRole;
    location: string;
    businessName?: string;
    businessCategory?: ProductCategory;
  }) => { ok: boolean; message: string };
  logout: () => void;

  // Cart & Checkout
  addToCart: (productId: string, qty?: number) => void;
  updateCartQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  placeDemoOrder: (details: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    deliveryAddress: string;
    city: string;
    pincode: string;
    paymentMethod: PaymentMethod;
  }) => Order | null;
  saveOrderNotifications: (orderId: string, notifications: OrderEmailNotification[]) => void;

  // Product & Reviews
  incrementProductView: (productId: string) => void;
  addReview: (productId: string, rating: number, comment: string) => void;
  addProduct: (input: Omit<Product, 'id' | 'views' | 'salesCount' | 'rating' | 'flagged' | 'createdAt' | 'isDemo'>) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  // Business & Seller
  registerSellerShop: (data: {
    name: string;
    category: ProductCategory;
    location: string;
    phone: string;
    email?: string;
    description: string;
    bannerImage?: string;
  }) => { ok: boolean; message: string };
  updateBusiness: (id: string, updates: Partial<Business>) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;

  // Admin
  toggleProductFlag: (id: string, reason?: string) => void;
  updateBusinessStatus: (id: string, status: Business['status']) => void;

  // Learning Centre
  setLearningLanguage: (lang: 'en' | 'hi') => void;
  toggleChecklistItem: (stepNumber: number, itemId: string) => void;
  submitStepQuiz: (stepNumber: number, answers: Record<string, number>, score: number) => void;
  toggleStepComplete: (stepNumber: number) => void;

  // Demo Reset
  resetDemoData: () => void;
}

const PortalContext = createContext<PortalContextValue | null>(null);

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(getInitialState);
  const [route, setRoute] = useState<PageRoute>('home');
  const [cartOpen, setCartOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [selectedBusinessFilter, setSelectedBusinessFilter] = useState<string | null>(null);
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<ProductCategory | 'All'>('All');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  const notify = (text: string, type: ToastMessage['type'] = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, type, text }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const logActivity = (prev: PersistedState, actor: string, role: ActivityEvent['role'], action: string): ActivityEvent[] => {
    const entry: ActivityEvent = {
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      actor,
      role,
      action,
      timestamp: new Date().toISOString(),
    };
    return [entry, ...prev.activity].slice(0, 40);
  };

  const navigate = (page: PageRoute) => {
    setRoute(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentUser = state.users.find((u) => u.id === state.currentUserId) ?? null;

  const cartCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = state.cart.reduce((sum, item) => {
    const product = state.products.find((p) => p.id === item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const loginDemoRole = (role: UserRole) => {
    const target = state.users.find((u) => u.role === role);
    if (!target) {
      notify(`No ${role} account yet. Use Register to add a new ${role} shop.`, 'info');
      return;
    }
    setState((prev) => ({
      ...prev,
      currentUserId: target.id,
      activity: logActivity(prev, target.name, role, `Switched into ${role} demo session`),
    }));
    notify(`Signed in as ${target.name} (${role.toUpperCase()} DEMO)`, 'info');
    if (role === 'seller') navigate('seller');
    else if (role === 'admin') navigate('admin');
    else navigate('marketplace');
  };

  const loginWithEmail = (email: string, role?: UserRole): boolean => {
    const normalized = email.trim().toLowerCase();
    const matched = state.users.find(
      (u) => u.email.toLowerCase() === normalized && (!role || u.role === role)
    );
    if (!matched) {
      notify('No demo account found for that email and role. Use Register or Quick Demo Access.', 'error');
      return false;
    }
    setState((prev) => ({
      ...prev,
      currentUserId: matched.id,
      activity: logActivity(prev, matched.name, matched.role, `Signed in to ${matched.role} account`),
    }));
    notify(`Welcome back, ${matched.name}!`);
    if (matched.role === 'seller') navigate('seller');
    else if (matched.role === 'admin') navigate('admin');
    else navigate('marketplace');
    return true;
  };

  const registerUser: PortalContextValue['registerUser'] = (data) => {
    const normalizedEmail = data.email.trim().toLowerCase();
    if (state.users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      notify('An account with this email already exists.', 'error');
      return { ok: false, message: 'An account with this email already exists.' };
    }
    const newUserId = `usr-${Date.now()}`;
    const newBizId = data.role === 'seller' ? `biz-${Date.now()}` : undefined;
    const newUser: User = {
      id: newUserId,
      name: data.name.trim(),
      email: normalizedEmail,
      phone: data.phone.trim(),
      role: data.role,
      location: data.location.trim() || 'Vijayapura',
      businessId: newBizId,
      createdAt: new Date().toISOString().slice(0, 10),
      isDemo: true,
    };

    const newBusiness: Business | null =
      data.role === 'seller' && newBizId
        ? {
            id: newBizId,
            ownerId: newUserId,
            name: (data.businessName || `${data.name.trim()}'s Shop`).trim(),
            category: data.businessCategory || 'Grocery',
            ownerName: data.name.trim(),
            location: data.location.trim() || 'Vijayapura',
            phone: data.phone.trim(),
            email: normalizedEmail,
            description: 'Newly registered local business profile in demo mode.',
            establishedYear: new Date().getFullYear(),
            rating: 4.5,
            visits: 1,
            status: 'Verified',
            isDemo: true,
            bannerImage: '/src/assets/images/product_handicrafts_ilkal_1797849991050.jpg',
          }
        : null;

    setState((prev) => ({
      ...prev,
      users: [...prev.users, newUser],
      businesses: newBusiness ? [...prev.businesses, newBusiness] : prev.businesses,
      currentUserId: newUserId,
      activity: logActivity(
        prev,
        newUser.name,
        newUser.role,
        newBusiness
          ? `Registered new seller business "${newBusiness.name}"`
          : `Created new ${newUser.role} demo account`
      ),
    }));

    notify(`Account created for ${newUser.name} (DEMO MODE)`);
    if (data.role === 'seller') navigate('seller');
    else if (data.role === 'admin') navigate('admin');
    else navigate('marketplace');
    return { ok: true, message: 'Account created successfully.' };
  };

  const logout = () => {
    setState((prev) => ({
      ...prev,
      currentUserId: null,
    }));
    notify('Signed out of demo session.', 'info');
    navigate('home');
  };

  const addToCart = (productId: string, qty = 1) => {
    const product = state.products.find((p) => p.id === productId);
    if (!product) return;
    if (product.stock < 1) {
      notify('This product is currently out of stock.', 'error');
      return;
    }
    setState((prev) => {
      const existing = prev.cart.find((c) => c.productId === productId);
      const nextCart = existing
        ? prev.cart.map((c) =>
            c.productId === productId
              ? { ...c, quantity: Math.min(product.stock, c.quantity + qty) }
              : c
          )
        : [...prev.cart, { productId, quantity: Math.min(product.stock, qty) }];
      return { ...prev, cart: nextCart };
    });
    notify(`Added "${product.name}" to cart`);
  };

  const updateCartQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    const product = state.products.find((p) => p.id === productId);
    const maxQty = product ? product.stock : qty;
    setState((prev) => ({
      ...prev,
      cart: prev.cart.map((c) =>
        c.productId === productId ? { ...c, quantity: Math.min(maxQty, qty) } : c
      ),
    }));
  };

  const removeFromCart = (productId: string) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter((c) => c.productId !== productId),
    }));
  };

  const clearCart = () => {
    setState((prev) => ({ ...prev, cart: [] }));
  };

  const placeDemoOrder: PortalContextValue['placeDemoOrder'] = (details) => {
    if (state.cart.length === 0) {
      notify('Your cart is empty.', 'error');
      return null;
    }
    const items = state.cart
      .map((ci) => {
        const p = state.products.find((prod) => prod.id === ci.productId);
        if (!p) return null;
        const b = state.businesses.find((biz) => biz.id === p.businessId);
        return {
          productId: p.id,
          productName: p.name,
          businessId: p.businessId,
          businessName: b?.name ?? 'Local Shop',
          sellerEmail: (p.contactEmail || b?.email || '').trim(),
          sellerPhone: (p.contactPhone || b?.phone || '').trim(),
          category: p.category,
          price: p.price,
          quantity: ci.quantity,
          image: p.image,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const deliveryFee = subtotal >= 500 ? 0 : 40;
    const total = subtotal + deliveryFee;
    const orderNum = `LBP-${1051 + state.orders.length}`;
    const refPrefix =
      details.paymentMethod === 'UPI QR (Demo)'
        ? 'DEMO-UPI'
        : details.paymentMethod === 'Card (Demo)'
          ? 'DEMO-CARD'
          : 'DEMO-COD';

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: orderNum,
      customerId: currentUser?.id ?? 'usr-guest-demo',
      customerName: details.customerName.trim(),
      customerEmail: details.customerEmail.trim().toLowerCase(),
      customerPhone: details.customerPhone.trim(),
      deliveryAddress: details.deliveryAddress.trim(),
      city: details.city.trim(),
      pincode: details.pincode.trim(),
      paymentMethod: details.paymentMethod,
      paymentRef: `${refPrefix}-${Math.floor(100000 + Math.random() * 899999)}`,
      status: 'Confirmed',
      subtotal,
      deliveryFee,
      total,
      items,
      emailNotifications: [],
      createdAt: new Date().toISOString(),
      estimatedDeliveryDate: getEstimatedDeliveryDate(new Date()),
      isDemo: true,
    };

    setState((prev) => {
      const updatedProducts = prev.products.map((p) => {
        const ordered = items.find((i) => i.productId === p.id);
        if (!ordered) return p;
        return {
          ...p,
          stock: Math.max(0, p.stock - ordered.quantity),
          salesCount: p.salesCount + ordered.quantity,
        };
      });
      return {
        ...prev,
        orders: [newOrder, ...prev.orders],
        products: updatedProducts,
        cart: [],
        activity: logActivity(
          prev,
          newOrder.customerName,
          currentUser?.role ?? 'customer',
          `Placed demo order ${orderNum} (₹${total.toLocaleString('en-IN')}) via ${details.paymentMethod}`
        ),
      };
    });

    notify(`Demo order ${orderNum} confirmed!`);
    return newOrder;
  };

  const saveOrderNotifications = (orderId: string, notifications: OrderEmailNotification[]) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.id === orderId ? { ...o, emailNotifications: notifications } : o
      ),
    }));
  };

  const incrementProductView = (productId: string) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) => (p.id === productId ? { ...p, views: p.views + 1 } : p)),
    }));
  };

  const addReview = (productId: string, rating: number, comment: string) => {
    const author = currentUser?.name ?? 'Demo Customer';
    const newRev: Review = {
      id: `rev-${Date.now()}`,
      productId,
      userId: currentUser?.id ?? 'usr-guest-demo',
      userName: author,
      rating,
      comment: comment.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => {
      const nextReviews = [newRev, ...prev.reviews];
      const prodRevs = nextReviews.filter((r) => r.productId === productId);
      const avg = Number(
        (prodRevs.reduce((s, r) => s + r.rating, 0) / prodRevs.length).toFixed(1)
      );
      return {
        ...prev,
        reviews: nextReviews,
        products: prev.products.map((p) => (p.id === productId ? { ...p, rating: avg } : p)),
        activity: logActivity(prev, author, currentUser?.role ?? 'customer', `Submitted a ${rating}-star review`),
      };
    });
    notify('Review submitted. Thank you!');
  };

  const addProduct: PortalContextValue['addProduct'] = (input) => {
    const newProd: Product = {
      ...input,
      id: `prod-${Date.now()}`,
      views: 1,
      salesCount: 0,
      rating: 4.5,
      flagged: false,
      createdAt: new Date().toISOString().slice(0, 10),
      isDemo: true,
    };
    setState((prev) => ({
      ...prev,
      products: [newProd, ...prev.products],
      activity: logActivity(
        prev,
        currentUser?.name ?? 'Seller',
        'seller',
        `Added product "${newProd.name}" (₹${newProd.price.toLocaleString('en-IN')})`
      ),
    }));
    notify(`Product "${newProd.name}" added to your store.`);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) => (p.id === id ? { ...p, ...updates } : p)),
      activity: logActivity(
        prev,
        currentUser?.name ?? 'Seller',
        currentUser?.role ?? 'seller',
        `Updated product details (${updates.name ?? id})`
      ),
    }));
    notify('Product updated.');
  };

  const deleteProduct = (id: string) => {
    const prod = state.products.find((p) => p.id === id);
    setState((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
      cart: prev.cart.filter((c) => c.productId !== id),
      activity: logActivity(
        prev,
        currentUser?.name ?? 'User',
        currentUser?.role ?? 'seller',
        `Removed product "${prod?.name ?? id}"`
      ),
    }));
    notify('Product removed.', 'info');
  };

  const registerSellerShop: PortalContextValue['registerSellerShop'] = (data) => {
    if (!currentUser || currentUser.role !== 'seller') {
      notify('Only registered seller accounts can register a shop.', 'error');
      return { ok: false, message: 'Only registered seller accounts can register a shop.' };
    }
    const cleanName = data.name.trim();
    if (!cleanName) {
      return { ok: false, message: 'Shop name is required.' };
    }
    const newBizId = `biz-${Date.now()}`;
    const newBusiness: Business = {
      id: newBizId,
      ownerId: currentUser.id,
      name: cleanName,
      category: data.category,
      ownerName: currentUser.name,
      location: data.location.trim() || currentUser.location || 'Vijayapura',
      phone: data.phone.trim() || currentUser.phone,
      email: (data.email || currentUser.email).trim().toLowerCase(),
      description: data.description.trim() || 'Local business storefront registered on Localbizportal.',
      establishedYear: new Date().getFullYear(),
      rating: 4.5,
      visits: 1,
      status: 'Verified',
      isDemo: true,
      bannerImage: data.bannerImage?.trim() || '',
    };
    setState((prev) => ({
      ...prev,
      businesses: [...prev.businesses, newBusiness],
      users: prev.users.map((u) =>
        u.id === currentUser.id ? { ...u, businessId: newBizId } : u
      ),
      activity: logActivity(
        prev,
        currentUser.name,
        'seller',
        `Registered shop "${newBusiness.name}"`
      ),
    }));
    notify(`Shop "${newBusiness.name}" registered successfully!`);
    return { ok: true, message: 'Shop registered successfully.' };
  };

  const updateBusiness = (id: string, updates: Partial<Business>) => {
    setState((prev) => ({
      ...prev,
      businesses: prev.businesses.map((b) => (b.id === id ? { ...b, ...updates } : b)),
      activity: logActivity(
        prev,
        currentUser?.name ?? 'Seller',
        currentUser?.role ?? 'seller',
        `Updated business profile "${updates.name ?? id}"`
      ),
    }));
    notify('Business profile saved.');
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    const ord = state.orders.find((o) => o.id === orderId);
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
      activity: logActivity(
        prev,
        currentUser?.name ?? 'Seller',
        currentUser?.role ?? 'seller',
        `Updated order ${ord?.orderNumber ?? orderId} status to ${status}`
      ),
    }));
    notify(`Order ${ord?.orderNumber ?? ''} marked as ${status}.`);
  };

  const toggleProductFlag = (id: string, reason?: string) => {
    const prod = state.products.find((p) => p.id === id);
    if (!prod) return;
    const nextFlag = !prod.flagged;
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === id
          ? { ...p, flagged: nextFlag, flagReason: nextFlag ? reason || 'Flagged by admin for review' : undefined }
          : p
      ),
      activity: logActivity(
        prev,
        currentUser?.name ?? 'Admin',
        'admin',
        nextFlag
          ? `Flagged listing "${prod.name}" for moderation`
          : `Approved and cleared flag on "${prod.name}"`
      ),
    }));
    notify(nextFlag ? 'Listing flagged for review.' : 'Listing approved and restored.');
  };

  const updateBusinessStatus = (id: string, status: Business['status']) => {
    const biz = state.businesses.find((b) => b.id === id);
    setState((prev) => ({
      ...prev,
      businesses: prev.businesses.map((b) => (b.id === id ? { ...b, status } : b)),
      activity: logActivity(
        prev,
        currentUser?.name ?? 'Admin',
        'admin',
        `Set business "${biz?.name ?? id}" status to ${status}`
      ),
    }));
    notify(`Business status updated to ${status}.`);
  };

  const setLearningLanguage = (language: 'en' | 'hi') => {
    setState((prev) => ({
      ...prev,
      learningProgress: { ...prev.learningProgress, language },
    }));
  };

  const toggleChecklistItem = (stepNumber: number, itemId: string) => {
    setState((prev) => {
      const step = prev.learningProgress.steps[stepNumber] ?? {
        completedChecklist: [],
        quizScore: null,
        quizAnswers: {},
        isCompleted: false,
      };
      const exists = step.completedChecklist.includes(itemId);
      const nextList = exists
        ? step.completedChecklist.filter((x) => x !== itemId)
        : [...step.completedChecklist, itemId];
      return {
        ...prev,
        learningProgress: {
          ...prev.learningProgress,
          steps: {
            ...prev.learningProgress.steps,
            [stepNumber]: { ...step, completedChecklist: nextList },
          },
        },
      };
    });
  };

  const submitStepQuiz = (stepNumber: number, answers: Record<string, number>, score: number) => {
    setState((prev) => {
      const step = prev.learningProgress.steps[stepNumber] ?? {
        completedChecklist: [],
        quizScore: null,
        quizAnswers: {},
        isCompleted: false,
      };
      return {
        ...prev,
        learningProgress: {
          ...prev.learningProgress,
          steps: {
            ...prev.learningProgress.steps,
            [stepNumber]: { ...step, quizAnswers: answers, quizScore: score },
          },
        },
      };
    });
    notify(`Quiz submitted: ${score}% score recorded.`);
  };

  const toggleStepComplete = (stepNumber: number) => {
    setState((prev) => {
      const step = prev.learningProgress.steps[stepNumber] ?? {
        completedChecklist: [],
        quizScore: null,
        quizAnswers: {},
        isCompleted: false,
      };
      const nextDone = !step.isCompleted;
      return {
        ...prev,
        learningProgress: {
          ...prev.learningProgress,
          steps: {
            ...prev.learningProgress.steps,
            [stepNumber]: { ...step, isCompleted: nextDone },
          },
        },
      };
    });
    notify(`Step ${stepNumber} progress updated.`);
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      users: INITIAL_USERS,
      businesses: INITIAL_BUSINESSES,
      products: INITIAL_PRODUCTS,
      orders: INITIAL_ORDERS,
      reviews: INITIAL_REVIEWS,
      activity: INITIAL_ACTIVITY,
      cart: [],
      currentUserId: null,
      learningProgress: DEFAULT_LEARNING,
    });
    setSelectedBusinessFilter(null);
    setSelectedCategoryFilter('All');
    notify('All demo data reset to initial sample state.', 'info');
  };

  return (
    <PortalContext.Provider
      value={{
        route,
        navigate,
        users: state.users,
        businesses: state.businesses,
        products: state.products,
        orders: state.orders,
        reviews: state.reviews,
        activity: state.activity,
        cart: state.cart,
        cartOpen,
        setCartOpen,
        cartCount,
        cartSubtotal,
        currentUser,
        learningProgress: state.learningProgress,
        toasts,
        dismissToast,
        notify,
        selectedBusinessFilter,
        setSelectedBusinessFilter,
        selectedCategoryFilter,
        setSelectedCategoryFilter,
        loginDemoRole,
        loginWithEmail,
        registerUser,
        logout,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        placeDemoOrder,
        saveOrderNotifications,
        incrementProductView,
        addReview,
        addProduct,
        updateProduct,
        deleteProduct,
        registerSellerShop,
        updateBusiness,
        updateOrderStatus,
        toggleProductFlag,
        updateBusinessStatus,
        setLearningLanguage,
        toggleChecklistItem,
        submitStepQuiz,
        toggleStepComplete,
        resetDemoData,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) {
    throw new Error('usePortal must be used inside PortalProvider');
  }
  return ctx;
}
