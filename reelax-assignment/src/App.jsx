import Navbar from "./components/Navbar";
import BillingForm from "./components/BillingForm";
import OrderSummary from "./components/OrderSummary";

function App() {
  return (
    <div className="app">
      <Navbar />

      <div className="back-link">
        ← Back to plans
      </div>

      <div className="main-container">
        <BillingForm />
        <OrderSummary />
      </div>
    </div>
  );
}

export default App;