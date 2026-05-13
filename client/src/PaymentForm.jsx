import { useLocation, useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "./config";
import "./Deposit.css"; // Reuse transaction styles

function PaymentForm() {
  const location = useLocation();
  const navigate = useNavigate();
  const { productName, productPrice } = location.state || {};

  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("JazzCash");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(`${API_BASE_URL}/api/payment`, {
        name,
        product: productName,
        phoneNumber,
        paymentMethod,
        amount: productPrice,
      });

      if (response.data.success) {
        setSuccess(true);
        setTimeout(() => navigate("/dashboard"), 3000);
      }
    } catch (error) {
      console.error("Payment error:", error);
      alert(error.response?.data?.message || "An error occurred while processing payment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="txn-page">
      <div className="txn-card">
        {success ? (
          <div className="txn-success">
            <div className="txn-success-icon">🎉</div>
            <h2>Order Placed!</h2>
            <p>Your application for <strong>{productName}</strong> has been received. Please follow instructions for manual payment if required.</p>
            <p className="mt-3">Redirecting to dashboard...</p>
          </div>
        ) : (
          <>
            <div className="txn-card-icon deposit-icon">📋</div>
            <h1>Checkout</h1>
            <p className="txn-subtitle">Confirm your application for {productName}</p>

            <form onSubmit={handleSubmit} className="txn-form">
              <div style={{ background: "rgba(184,146,42,0.05)", padding: "16px", borderRadius: "12px", marginBottom: "20px" }}>
                <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                  <strong>Product:</strong> {productName}
                </p>
                <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                  <strong>Price:</strong> {productPrice}
                </p>
              </div>

              <div className="form-group">
                <label>Your Name</label>
                <input 
                  type="text" 
                  className="bank-input"
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  placeholder="Enter your full name"
                  required 
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input 
                  type="text" 
                  className="bank-input"
                  value={phoneNumber} 
                  onChange={(e) => setPhoneNumber(e.target.value)} 
                  placeholder="Enter your phone number"
                  required 
                />
              </div>

              <div className="form-group">
                <label>Preferred Payment Method</label>
                <select 
                  className="bank-input bank-select"
                  value={paymentMethod} 
                  onChange={(e) => setPaymentMethod(e.target.value)}
                >
                  <option value="JazzCash">JazzCash</option>
                  <option value="EasyPaisa">EasyPaisa</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                </select>
              </div>

              <button type="submit" className="btn-gold txn-submit-btn" disabled={loading}>
                {loading && <span className="btn-spinner"></span>}
                {loading ? "Processing..." : "Place Application →"}
              </button>
            </form>

            <Link to="/products" className="txn-back-link">← Back to Products</Link>
          </>
        )}
      </div>
    </div>
  );
}

export default PaymentForm;
