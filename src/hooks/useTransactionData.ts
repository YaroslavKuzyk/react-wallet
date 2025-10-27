import { useState, useEffect } from 'react';
import { Transaction } from '../types/transaction';
import { TransactionService, CardData } from '../services/transactionService';
import { calculateDailyPoints } from '../utils/points';

interface UseTransactionDataReturn {
  transactions: Transaction[];
  cardData: CardData;
  dailyPoints: string;
}

export function useTransactionData(): UseTransactionDataReturn {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [cardData, setCardData] = useState<CardData>({
    balance: 0,
    limit: 1500,
    available: 1500
  });
  const [dailyPoints, setDailyPoints] = useState('0');

  useEffect(() => {
    const loadedTransactions = TransactionService.getTransactions();
    const loadedCardData = TransactionService.getCardData();
    const points = calculateDailyPoints();

    setTransactions(loadedTransactions);
    setCardData(loadedCardData);
    setDailyPoints(points);
  }, []);

  return { transactions, cardData, dailyPoints };
}
