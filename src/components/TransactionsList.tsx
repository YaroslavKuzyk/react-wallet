import { useNavigate } from 'react-router-dom';
import { Transaction } from '../types/transaction';
import { useTransactionData } from '../hooks/useTransactionData';
import CardBalance from './CardBalance';
import NoPaymentDue from './NoPaymentDue';
import DailyPoints from './DailyPoints';
import TransactionItem from './TransactionItem';
import './TransactionsList.css';

export default function TransactionsList() {
  const navigate = useNavigate();
  const { transactions, cardData, dailyPoints } = useTransactionData();

  const handleTransactionClick = (transaction: Transaction) => {
    navigate(`/transaction/${transaction.id}`, { state: { transaction } });
  };

  return (
    <div className="transactions-list">
      <CardBalance
        balance={cardData.balance}
        available={cardData.available}
        limit={cardData.limit}
      />

      <NoPaymentDue />

      <DailyPoints points={dailyPoints} />

      <div className="transactions-section">
        <h2 className="transactions-title">Recent Transactions</h2>
        <div className="transactions">
          {transactions.map((transaction) => (
            <TransactionItem
              key={transaction.id}
              transaction={transaction}
              onClick={handleTransactionClick}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
