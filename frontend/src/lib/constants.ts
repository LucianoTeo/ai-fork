import { RoleOption } from '@/types/auth';

export const ROLE_OPTIONS: RoleOption[] = [
  {
    value: 'seller',
    label: 'Seller',
    description: 'Sell products and manage your store'
  },
  {
    value: 'broker',
    label: 'Broker',
    description: 'Connect buyers and sellers, earn commissions'
  },
  {
    value: 'client',
    label: 'Client',
    description: 'Browse and purchase products'
  }
];

export const APP_NAME = 'MultiVendor E-Commerce';
export const APP_DESCRIPTION = 'Connect, sell, and grow your business'; 