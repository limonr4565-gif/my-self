
import { Category, Product, UserStatus } from './types';

export const ADMIN_USERNAME = 'limon@admin@';
export const ADMIN_PASSWORD = 'limon@#$1';

export const INITIAL_CATEGORIES: Category[] = [
  { id: '1', nameBn: 'চাউল', nameEn: 'Rice' },
  { id: '2', nameBn: 'ডাল', nameEn: 'Lentils' },
  { id: '3', nameBn: 'তৈল', nameEn: 'Oil' },
  { id: '4', nameBn: 'মসল্লা', nameEn: 'Spices' },
  { id: '5', nameBn: 'ভূসা মালামাল', nameEn: 'Grains' },
  { id: '6', nameBn: 'ড্রিংকস আইটেম', nameEn: 'Drinks' },
  { id: '7', nameBn: 'কসমেটিক আইটেম', nameEn: 'Cosmetics' }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    nameBn: 'মিনিকেট চাউল',
    nameEn: 'Miniket Rice',
    category: '1',
    weight: '50kg',
    price: 3200,
    laborCost: 20,
    images: ['https://picsum.photos/400/300?random=1'],
    isAvailable: true
  },
  {
    id: 'p2',
    nameBn: 'মশুর ডাল',
    nameEn: 'Masoor Dal',
    category: '2',
    weight: '1kg',
    price: 140,
    laborCost: 5,
    images: ['https://picsum.photos/400/300?random=2'],
    isAvailable: true
  }
];

export const APP_CONFIG = {
  businessName: {
    bn: 'মেসার্স মাস্টার ট্রেডার্স',
    en: 'M/S Master Traders'
  },
  owner: {
    bn: 'প্রো: মো: কবির উদ্দিন কাজী',
    en: 'Prop: Md. Kabir Uddin Kazi'
  },
  address: {
    bn: 'ফরিদগঞ্জ পশ্চিম বাজার, ফরিদগঞ্জ, চাঁদপুর।',
    en: 'Faridganj West Bazar, Faridganj, Chandpur.'
  },
  contact: '01712138594',
  helpline: '01740686663',
  email: 'limonr4565@gmail.com',
  orderNote: {
    bn: 'আপনার অর্ডারকৃত পণ্যের সাথে মালামালের যাতায়েত ভাড়া যুক্ত করা হয়নি। যাতায়েত ভাড়া আপনার সাথে কথা বলে নির্ধারণ করা হবে',
    en: 'Transport cost is not included with your ordered items. It will be decided after talking to you.'
  }
};
