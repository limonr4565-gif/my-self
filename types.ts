
export type Language = 'bn' | 'en';

export enum UserStatus {
  ACTIVE = 'ACTIVE',
  BLOCKED = 'BLOCKED'
}

export interface User {
  id: string;
  name: string;
  address: string;
  phone: string;
  username: string;
  password: string;
  status: UserStatus;
}

export interface Product {
  id: string;
  nameBn: string;
  nameEn: string;
  category: string;
  weight: string;
  price: number;
  laborCost: number;
  images: string[];
  isAvailable: boolean;
}

export interface Category {
  id: string;
  nameBn: string;
  nameEn: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export enum OrderStatus {
  PENDING = 'PENDING',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED'
}

export interface Order {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  items: CartItem[];
  totalAmount: number;
  paidAmount: number;
  status: OrderStatus;
  date: string;
  paymentMethod: 'Cash on Delivery' | 'Online Payment';
}

export interface AppState {
  users: User[];
  products: Product[];
  categories: Category[];
  orders: Order[];
  currentUser: User | null;
  isAdmin: boolean;
  language: Language;
  adminUsername?: string;
  adminPassword?: string;
}
