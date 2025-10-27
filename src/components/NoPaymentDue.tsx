export default function NoPaymentDue() {
  return (
    <div className="no-payment-due">
      <div className="no-payment-icon">✓</div>
      <div className="no-payment-text">
        <div className="no-payment-title">No Payment Due</div>
        <div className="no-payment-subtitle">You've paid your balance.</div>
      </div>
    </div>
  );
}
