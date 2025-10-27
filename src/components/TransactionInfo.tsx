import { Transaction } from '../types/transaction';
import { formatFullDate, formatTime } from '../utils/dateFormat';

interface TransactionInfoProps {
  transaction: Transaction;
}

export default function TransactionInfo({ transaction }: TransactionInfoProps) {
  return (
    <div className="detail-info-section">
      <div className="detail-info-item">
        <span className="detail-info-label">Type</span>
        <span className="detail-info-value">
          {transaction.type === 'Payment' ? 'Payment' : 'Purchase'}
        </span>
      </div>

      <div className="detail-info-item">
        <span className="detail-info-label">Date</span>
        <span className="detail-info-value">
          {formatFullDate(transaction.date)}
        </span>
      </div>

      <div className="detail-info-item">
        <span className="detail-info-label">Time</span>
        <span className="detail-info-value">
          {formatTime(transaction.date)}
        </span>
      </div>

      {transaction.authorizedUser && (
        <div className="detail-info-item">
          <span className="detail-info-label">Authorized User</span>
          <span className="detail-info-value">
            {transaction.authorizedUser}
          </span>
        </div>
      )}

      <div className="detail-info-item">
        <span className="detail-info-label">Description</span>
        <span className="detail-info-value">{transaction.description}</span>
      </div>

      <div className="detail-info-item">
        <span className="detail-info-label">Transaction ID</span>
        <span className="detail-info-value transaction-id">
          {transaction.id.padStart(12, '0')}
        </span>
      </div>
    </div>
  );
}
