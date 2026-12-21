import {
  ActivityEvent,
  Business,
  Order,
  Product,
  ProductCategory,
  Review,
  User,
} from '../types/portal';

// Generated cohesive studio assets saved in src/assets/images/
export const MEDIA_ASSETS = {
  hero: '/src/assets/images/hero_local_business_1797849992407.jpg',
  handicrafts: '/src/assets/images/product_handicrafts_ilkal_1797849991050.jpg',
  groceryFood: '/src/assets/images/product_grocery_food_1797849993439.jpg',
  electronics: '/src/assets/images/product_electronics_desk_1797849993534.jpg',
  clothing: '/src/assets/images/product_clothing_kurta_1797849992661.jpg',
  homeDecor: '/src/assets/images/product_home_decor_1797849994267.jpg',
};

export const CATEGORIES: ProductCategory[] = [
  'Electronics',
  'Clothing',
  'Grocery',
  'Food',
  'Handicrafts',
  'Home products',
];

export const CATEGORY_IMAGE_MAP: Record<ProductCategory, string> = {
  Electronics: MEDIA_ASSETS.electronics,
  Clothing: MEDIA_ASSETS.clothing,
  Grocery: MEDIA_ASSETS.groceryFood,
  Food: MEDIA_ASSETS.groceryFood,
  Handicrafts: MEDIA_ASSETS.handicrafts,
  'Home products': MEDIA_ASSETS.homeDecor,
};

export const INITIAL_USERS: User[] = [
  {
    id: 'usr-cust-1',
    name: 'Ananya Deshmukh',
    email: 'ananya.demo@localbizportal.in',
    phone: '9845011223',
    role: 'customer',
    location: 'BLDE Road, Vijayapura',
    createdAt: '2026-01-12',
    isDemo: true,
  },
  {
    id: 'usr-cust-2',
    name: 'Rohan Kulkarni',
    email: 'rohan.demo@localbizportal.in',
    phone: '9845022334',
    role: 'customer',
    location: 'Station Road, Vijayapura',
    createdAt: '2026-01-24',
    isDemo: true,
  },
  {
    id: 'usr-cust-3',
    name: 'Priya Joshi',
    email: 'priya.demo@localbizportal.in',
    phone: '9845033445',
    role: 'customer',
    location: 'Adarsh Nagar, Vijayapura',
    createdAt: '2026-02-04',
    isDemo: true,
  },
  {
    id: 'usr-admin-1',
    name: 'Portal Administrator',
    email: 'admin.demo@localbizportal.in',
    phone: '9000000001',
    role: 'admin',
    location: 'Vijayapura HQ (Demo)',
    createdAt: '2026-01-01',
    isDemo: true,
  },
];

// All previous sample shops have been removed. Add only the shops provided by the user.
export const INITIAL_BUSINESSES: Business[] = [];

export const INITIAL_PRODUCTS: Product[] = [];

export const INITIAL_ORDERS: Order[] = [];

export const INITIAL_REVIEWS: Review[] = [];

export const INITIAL_ACTIVITY: ActivityEvent[] = [];

// Historical baseline series labeled clearly as DEMO DATA in the Analytics dashboard
export const MONTHLY_SALES_BASELINE = [
  { month: 'Oct', sales: 18400, previous: 14200, visitors: 1240, orders: 14 },
  { month: 'Nov', sales: 24900, previous: 18400, visitors: 1610, orders: 19 },
  { month: 'Dec', sales: 31200, previous: 24900, visitors: 2040, orders: 26 },
  { month: 'Jan', sales: 28600, previous: 22100, visitors: 1880, orders: 22 },
  { month: 'Feb', sales: 35800, previous: 28600, visitors: 2390, orders: 29 },
  { month: 'Mar', sales: 42150, previous: 35800, visitors: 2840, orders: 34 },
];

export const WEEKLY_SALES_BASELINE = [
  { day: 'Mon', sales: 4200, orders: 4, customers: 38 },
  { day: 'Tue', sales: 5150, orders: 5, customers: 46 },
  { day: 'Wed', sales: 4800, orders: 4, customers: 41 },
  { day: 'Thu', sales: 6900, orders: 6, customers: 57 },
  { day: 'Fri', sales: 8250, orders: 7, customers: 72 },
  { day: 'Sat', sales: 9400, orders: 8, customers: 89 },
  { day: 'Sun', sales: 6450, orders: 5, customers: 63 },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export const DELIVERY_LEAD_DAYS = 4;

export function getEstimatedDeliveryDate(orderDate?: string | Date, days = DELIVERY_LEAD_DAYS): string {
  const base = orderDate ? new Date(orderDate) : new Date();
  const safeBase = Number.isNaN(base.getTime()) ? new Date() : base;
  const delivery = new Date(safeBase.getTime());
  delivery.setDate(delivery.getDate() + days);
  return delivery.toISOString();
}

export function formatDeliveryDate(isoOrDate: string | Date): string {
  const d = typeof isoOrDate === 'string' ? new Date(isoOrDate) : isoOrDate;
  if (Number.isNaN(d.getTime())) return 'In 4 days';
  return d.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

