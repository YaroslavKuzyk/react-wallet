import { Transaction } from '../types/transaction';
import transactionsData from '../data/transactions.json';

export interface CardData {
  balance: number;
  limit: number;
  available: number;
}

export class TransactionService {
  static getTransactions(): Transaction[] {
    return transactionsData.transactions as Transaction[];
  }

  static getCardData(): CardData {
    const { balance, limit } = transactionsData.cardBalance;
    return {
      balance,
      limit,
      available: limit - balance
    };
  }
}
