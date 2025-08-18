// User Types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
  addresses: Address[];
}

export interface Address {
  id: string;
  title: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
  latitude?: number;
  longitude?: number;
}

// Product Types
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  subcategory?: string;
  image: string;
  images?: string[];
  sizes?: ProductSize[];
  isAvailable: boolean;
  isPopular?: boolean;
  rating?: number;
  reviewCount?: number;
  ingredients?: string[];
  allergens?: string[];
  nutritionalInfo?: NutritionalInfo;
}

export interface ProductSize {
  id: string;
  name: string;
  price: number;
  isAvailable: boolean;
}

export interface NutritionalInfo {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  sugar: number;
  fiber?: number;
}

// Cart Types
export interface CartItem {
  id: string;
  product: Product;
  size?: ProductSize;
  quantity: number;
  specialInstructions?: string;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  tax: number;
  deliveryFee: number;
  total: number;
  deliveryOption: string;
  deliveryAddress?: Address;
}

// Order Types
export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  deliveryFee: number;
  total: number;
  status: string;
  paymentMethod: string;
  deliveryOption: string;
  deliveryAddress?: Address;
  specialInstructions?: string;
  createdAt: string;
  updatedAt: string;
  estimatedDeliveryTime?: string;
  actualDeliveryTime?: string;
  qrCode?: string;
}

// Auth Types
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// Modal Types
export interface ModalState {
  isOpen: boolean;
  type: string | null;
  data?: any;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

// Search Types
export interface SearchFilters {
  category?: string;
  priceRange?: [number, number];
  rating?: number;
  availability?: boolean;
}

// Pagination Types
export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
