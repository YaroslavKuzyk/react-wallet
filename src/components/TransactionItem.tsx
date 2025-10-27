import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Transaction } from '../types/transaction';
import { formatTransactionDate } from '../utils/dateFormat';
import { getIcon } from '../config/iconMap';

interface TransactionItemProps {
  transaction: Transaction;
  onClick: (transaction: Transaction) => void;
}

export default function TransactionItem({ transaction, onClick }: TransactionItemProps) {
  const handleClick = () => onClick(transaction);

  return (
    <div className="transaction-item" onClick={handleClick}>
      <div
        className="transaction-icon"
        style={{ backgroundColor: transaction.iconBgColor }}
      >
        <FontAwesomeIcon icon={getIcon(transaction.icon)} />
      </div>
      <div className="transaction-details">
        <div className="transaction-name">{transaction.name}</div>
        <div className="transaction-description">
          {transaction.pending && (
            <span className="transaction-pending">Pending • </span>
          )}
          {transaction.authorizedUser && (
            <span className="transaction-user">
              {transaction.authorizedUser} •{' '}
            </span>
          )}
          {transaction.description}
        </div>
      </div>
      <div className="transaction-right">
        <div
          className={`transaction-amount ${
            transaction.type === 'Payment' ? 'payment' : 'credit'
          }`}
        >
          {transaction.type === 'Payment' ? '+' : '-'}$
          {transaction.amount.toFixed(2)}
        </div>
        <div className="transaction-date">
          {formatTransactionDate(transaction.date)}
        </div>
      </div>
    </div>
  );
}
