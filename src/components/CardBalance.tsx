interface CardBalanceProps {
  balance: number;
  available: number;
  limit: number;
}

export default function CardBalance({ balance, available, limit }: CardBalanceProps) {
  return (
    <div className="card-balance">
      <div className="balance-header">
        <span className="balance-label">Card Balance</span>
      </div>
      <div className="balance-amount">${balance.toFixed(2)}</div>
      <div className="balance-details">
        <div className="balance-item">
          <span className="balance-item-label">Available</span>
          <span className="balance-item-value">${available.toFixed(2)}</span>
        </div>
        <div className="balance-item">
          <span className="balance-item-label">Limit</span>
          <span className="balance-item-value">${limit.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
