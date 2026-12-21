export type UserRole = 'customer' | 'seller' | 'admin';

export type ProductCategory =
  | 'Electronics'
  | 'Clothing'
  | 'Grocery'
  | 'Food'
  | 'Handicrafts'
  | 'Home products';

export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled';

export type PaymentMethod = 'UPI QR (Demo)' | 'Cash on Delivery (Demo)' | 'Card (Demo)';

export type PageRoute =
  | 'home'
  | 'marketplace'
  | 'assistant'
  | 'analytics'
  | 'learning'
  | 'about'
  | 'auth'
  | 'seller'
  | 'admin'
  | 'orders';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  location: string;
  businessId?: string;
  createdAt: string;
  isDemo: boolean;
}

export interface Business {
  id: string;
  ownerId: string;
  name: string;
  category: ProductCategory;
  ownerName: string;
  location: string;
  phone: string;
  email: string;
  description: string;
  establishedYear: number;
  rating: number;
  visits: number;
  status: 'Verified' | 'Pending' | 'Suspended';
  isDemo: boolean;
  bannerImage: string;
}

export interface Product {
  id: string;
  businessId: string;
  name: string;
  category: ProductCategory;
  price: number; // INR
  stock: number;
  unit: string;
  description: string;
  image: string;
  contactEmail?: string;
  contactPhone?: string;
  views: number;
  salesCount: number;
  rating: number;
  flagged: boolean;
  flagReason?: string;
  createdAt: string;
  isDemo: boolean;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  businessId: string;
  businessName: string;
  sellerEmail?: string;
  sellerPhone?: string;
  category: ProductCategory;
  price: number;
  quantity: number;
  image: string;
}

export interface OrderEmailNotification {
  id: string;
  recipientRole: 'customer' | 'seller';
  recipientEmail: string;
  recipientName: string;
  businessId?: string;
  businessName?: string;
  subject: string;
  summary: string;
  itemNames: string[];
  amount: number;
  attachmentName?: string;
  attachmentHtml?: string;
  deliveryMode: 'smtp' | 'n8n' | 'preview';
  status: 'sent' | 'preview' | 'failed';
  error?: string;
  sentAt: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerEmail?: string;
  customerPhone: string;
  deliveryAddress: string;
  city: string;
  pincode: string;
  paymentMethod: PaymentMethod;
  paymentRef: string;
  status: OrderStatus;
  subtotal: number;
  deliveryFee: number;
  total: number;
  items: OrderItem[];
  emailNotifications?: OrderEmailNotification[];
  createdAt: string;
  estimatedDeliveryDate?: string;
  isDemo: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface StepProgress {
  completedChecklist: string[];
  quizScore: number | null;
  quizAnswers: Record<string, number>;
  isCompleted: boolean;
}

export interface LearningProgress {
  steps: Record<number, StepProgress>;
  language: 'en' | 'hi';
}

export interface ActivityEvent {
  id: string;
  actor: string;
  role: UserRole | 'system';
  action: string;
  timestamp: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  text: string;
}

export interface ShopMatch {
  productId: string;
  productName: string;
  category: string;
  price: number;
  stock: number;
  unit: string;
  image: string;
  rating: number;
  businessId: string;
  businessName: string;
  businessLocation: string;
  businessPhone: string;
  businessRating: number;
  isDemo: boolean;
  matchReason: string;
  mapsUrl: string;
}

export interface AssistantMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  shops?: ShopMatch[];
  followUpSuggestions?: string[];
  error?: boolean;
  createdAt: string;
}

