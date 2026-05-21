function BillingForm() {
  return (
    <div className="billing-card">
      <h2>Review your details</h2>

      <h4>Billing Information</h4>

      <div className="form-grid">

        <div>
          <label>Company Name</label>
          <input type="text" />
        </div>

        <div>
          <label>Email</label>
          <input type="email" />
        </div>

        <div>
          <label>GST Number</label>
          <input type="text" />
        </div>

        <div>
          <label>PAN Number</label>
          <input type="text" />
        </div>

        <div>
          <label>Premise/House no.</label>
          <input type="text" />
        </div>

        <div>
          <label>Street</label>
          <input type="text" />
        </div>

        <div>
          <label>State</label>

          <select>
            <option>Select state</option>
          </select>
        </div>

        <div>
          <label>City</label>

          <select>
            <option>Select city</option>
          </select>
        </div>

        <div>
          <label>Country</label>
          <input type="text" value="India" readOnly />
        </div>

        <div>
          <label>Pin Code</label>
          <input type="text" />
        </div>

      </div>

      <div className="button-group">
        <button className="cancel-btn">
          Cancel
        </button>

        <button className="save-btn">
          Save Details
        </button>
      </div>
    </div>
  );
}

export default BillingForm;