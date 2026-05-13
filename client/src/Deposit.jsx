import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "./Deposit.css";
import { API_BASE_URL } from "./config";

function Deposit() {
  const [account, setAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) { alert("You're not logged in!"); navigate("/login"); return; }
    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/api/user/deposit`,
        { account, amount: parseFloat(amount) },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (response.data.success) {
        setSuccess(true);
        setTimeout(() => navigate("/dashboard"), 2000);
      } else {
        alert(response.data.message || "Deposit failed");
      }
    } catch {
      alert("An error occurred while depositing money.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="txn-page">
      <div className="txn-card">
        {success ? (
          <div className="txn-success">
            <div className="txn-success-icon">✅</div>
            <h2>Deposit Successful!</h2>
            <p>Your balance has been updated. Redirecting to dashboard...</p>
          </div>
        ) : (
          <>
            <div className="txn-card-icon deposit-icon">⬆️</div>
            <h1>Deposit Money</h1>
            <p className="txn-subtitle">Add funds securely to your account</p>

            <form onSubmit={handleSubmit} className="txn-form">
              <div className="form-group">
                <label htmlFor="dep-account">Account Number</label>
                <input
                  id="dep-account"
                  type="text"
                  className="bank-input"
                  value={account}
                  onChange={(e) => setAccount(e.target.value)}
                  placeholder="Enter account number"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="dep-amount">Amount (Rs)</label>
                <input
                  id="dep-amount"
                  type="number"
                  className="bank-input"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter amount to deposit"
                  min="1"
                  required
                />
              </div>
              <button type="submit" className="btn-gold txn-submit-btn" disabled={loading}>
                {loading && <span className="btn-spinner"></span>}
                {loading ? "Processing..." : "Deposit Funds →"}
              </button>
            </form>

            <Link to="/dashboard" className="txn-back-link">← Back to Dashboard</Link>
          </>
        )}
      </div>
    </div>
  );
}

export default Deposit;