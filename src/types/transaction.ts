export type TransactionType = 'Payment' | 'Credit';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  name: string;
  description: string;
  date: string;
  pending?: boolean;
  authorizedUser?: string;
  icon: string;
  iconBgColor: string;
}

export interface CardBalance {
  limit: number;
  balance: number;
  available: number;
}
