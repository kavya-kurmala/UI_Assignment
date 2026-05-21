import CouponBox from "./CouponBox";

function OrderSummary() {
  return (
    <div className="summary-card">

      <h2>Order Summary</h2>

      <div className="plan-box">

        <div>
          <h1>₹4,999</h1>
          <span>/month</span>

          <p>Includes 5,000 credits/mo.</p>
        </div>

        <div className="selected-plan">
          <small>SELECTED PLAN</small>
          <h3>Startup</h3>
        </div>

      </div>

      <button className="growth-btn">
        Upgrade to Growth Plan
      </button>

      <div className="wallet-box">
        <div>
          <h4>Wallet Balance</h4>
          <p>₹500.00 available</p>
        </div>

        <button>Apply</button>
      </div>

      <CouponBox />

      <div className="price-details">

        <div>
          <span>Subtotal</span>
          <strong>₹14,999.00</strong>
        </div>

        <div>
          <span>Tax (18% GST)</span>
          <strong>₹1,079.64</strong>
        </div>

      </div>

      <div className="total-row">
        <span>Total due today</span>
        <h2>16,078.64</h2>
      </div>

      <button className="payment-btn">
        Proceed to Payment
      </button>

    </div>
  );
}

export default OrderSummary;