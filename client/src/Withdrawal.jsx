import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "./Deposit.css";
import { API_BASE_URL } from "./config";

function Withdrawal() {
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
      const response = await axios.post(
        `${API_BASE_URL}/api/user/withdrawal`,
        { account, amount: parseFloat(amount) },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (response.data.success) {
        setSuccess(true);
        setTimeout(() => navigate("/dashboard"), 2000);
      } else {
        alert(response.data.message || "Withdrawal failed");
      }
    } catch {
      alert("An error occurred while withdrawing money.");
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
            <h2>Withdrawal Successful!</h2>
            <p>Your balance has been updated. Redirecting to dashboard...</p>
          </div>
        ) : (
          <>
            <div className="txn-card-icon withdraw-icon">⬇️</div>
            <h1>Withdraw Money</h1>
            <p className="txn-subtitle">Withdraw funds from your account securely</p>

            <form onSubmit={handleSubmit} className="txn-form">
              <div className="form-group">
                <label htmlFor="wd-account">Account Number</label>
                <input
                  id="wd-account"
                  type="text"
                  className="bank-input"
                  value={account}
                  onChange={(e) => setAccount(e.target.value)}
                  placeholder="Enter account number"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="wd-amount">Amount (Rs)</label>
                <input
                  id="wd-amount"
                  type="number"
                  className="bank-input"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter amount to withdraw"
                  min="1"
                  max="50000"
                  required
                />
                <span style={{fontSize:'0.76rem',color:'var(--text-muted)',marginTop:'4px'}}>Maximum withdrawal: Rs 50,000 per transaction</span>
              </div>
              <button type="submit" className="btn-gold txn-submit-btn withdraw-btn" disabled={loading}>
                {loading && <span className="btn-spinner"></span>}
                {loading ? "Processing..." : "Withdraw Funds →"}
              </button>
            </form>

            <Link to="/dashboard" className="txn-back-link">← Back to Dashboard</Link>
          </>
        )}
      </div>
    </div>
  );
}

export default Withdrawal;