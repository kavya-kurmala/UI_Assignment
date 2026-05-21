function CouponBox() {
  return (
    <div className="coupon-box">

      <div className="coupon-input-row">
        <input
          type="text"
          placeholder="Enter coupon code"
        />

        <button>Apply</button>
      </div>

      <div className="coupon-item active">
        <div>
          <h5>WELCOME20</h5>
          <p>20% off on your first month</p>
        </div>

        <input type="radio" checked readOnly />
      </div>

      <div className="coupon-item">
        <div>
          <h5>ANNUAL50</h5>
          <p>50% off on annual plans</p>
        </div>

        <input type="radio" />
      </div>

    </div>
  );
}

export default CouponBox;