import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Transaction } from '../types/transaction';
import { getIcon } from '../config/iconMap';

interface TransactionSummaryProps {
  transaction: Transaction;
}

export default function TransactionSummary({ transaction }: TransactionSummaryProps) {
  return (
    <div className="detail-main">
      <div
        className="detail-icon-large"
        style={{ backgroundColor: transaction.iconBgColor }}
      >
        <FontAwesomeIcon icon={getIcon(transaction.icon)} />
      </div>

      <div className="detail-merchant-name">{transaction.name}</div>

      <div
        className={`detail-amount ${
          transaction.type === 'Payment' ? 'payment' : 'credit'
        }`}
      >
        {transaction.type === 'Payment' ? '+' : '-'}$
        {transaction.amount.toFixed(2)}
      </div>

      {transaction.pending && (
        <div className="detail-status pending">Pending</div>
      )}
      {!transaction.pending && (
        <div className="detail-status completed">Completed</div>
      )}
    </div>
  );
}
