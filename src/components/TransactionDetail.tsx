import { useLocation, useNavigate } from 'react-router-dom';
import { Transaction } from '../types/transaction';
import DetailHeader from './DetailHeader';
import TransactionSummary from './TransactionSummary';
import TransactionInfo from './TransactionInfo';
import TransactionActions from './TransactionActions';
import './TransactionDetail.css';

export default function TransactionDetail() {
  const location = useLocation();
  const navigate = useNavigate();
  const transaction = location.state?.transaction as Transaction;

  if (!transaction) {
    return (
      <div className="transaction-detail">
        <div className="error">Transaction not found</div>
      </div>
    );
  }

  return (
    <div className="transaction-detail">
      <DetailHeader onBack={() => navigate(-1)} title="Transaction Details" />
      <TransactionSummary transaction={transaction} />
      <TransactionInfo transaction={transaction} />
      <TransactionActions />
    </div>
  );
}
