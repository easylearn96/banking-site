
import { useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import "./Signup.css";
import { API_BASE_URL } from "./config";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [address, setAddress] = useState("");
  const [contact, setContact] = useState("");
  const [initialDeposit, setInitialDeposit] = useState("");
  const [accountType, setAccountType] = useState("savings");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!name || !email || !password || !address || !contact || !initialDeposit || !accountType) {
      setError("All fields are required.");
      return;
    }
    if (isNaN(initialDeposit) || initialDeposit <= 0) {
      setError("Initial deposit must be a positive number.");
      return;
    }
    setLoading(true);
    axios.post(`${API_BASE_URL}/api/user/register`, { name, email, password, address, contact, initialDeposit, accountType })
      .then(() => { navigate("/login"); })
      .catch(err => {
        setError(err.response?.data?.message || "Registration failed. Please try again.");
        setLoading(false);
      });
  };

  return (
    <div className="signup-page">
      <div className="signup-left">
        <div className="signup-left-orb"></div>
        <div className="signup-brand">
          <div className="signup-brand-logo">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path d="M14 2L3 8V10H25V8L14 2Z" fill="#c9a84c"/>
              <rect x="5" y="12" width="3" height="10" fill="#c9a84c"/>
              <rect x="10" y="12" width="3" height="10" fill="#c9a84c"/>
              <rect x="15" y="12" width="3" height="10" fill="#c9a84c"/>
              <rect x="20" y="12" width="3" height="10" fill="#c9a84c"/>
              <rect x="3" y="23" width="22" height="3" fill="#c9a84c"/>
            </svg>
            <span>UMAR BANK</span>
          </div>
          <h2>Start Your<br /><span className="text-gradient">Journey Today.</span></h2>
          <p>Open a bank account in minutes. No paperwork. No queues. 100% digital.</p>
          <div className="signup-perks">
            {["Zero account opening fee","Instant digital card issued","High-yield interest rates","Dedicated relationship manager"].map((p, i) => (
              <div className="signup-perk" key={i}>
                <span className="perk-dot">✦</span>{p}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="signup-right">
        <div className="signup-form-card">
          <div className="signup-form-header">
            <h1>Create Account</h1>
            <p>Fill in your details to get started</p>
          </div>

          {error && (
            <div className="form-error-banner">
              <span>⚠</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="signup-form">
            <div className="signup-form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input id="name" type="text" className="bank-input" value={name}
                  onChange={e => setName(e.target.value)} placeholder="Muhammad Umar" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input id="email" type="email" className="bank-input" value={email}
                  onChange={e => setEmail(e.target.value)} placeholder="you@email.com" required />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="su-password">Password</label>
              <div className="input-wrap">
                <input id="su-password" type={showPass ? "text" : "password"} className="bank-input input-with-toggle"
                  value={password} onChange={e => setPassword(e.target.value)} placeholder="Create a strong password" required />
                <button type="button" className="pass-toggle" onClick={() => setShowPass(!showPass)}>
                  {showPass ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="signup-form-row">
              <div className="form-group">
                <label htmlFor="address">Address</label>
                <input id="address" type="text" className="bank-input" value={address}
                  onChange={e => setAddress(e.target.value)} placeholder="Your address" required />
              </div>
              <div className="form-group">
                <label htmlFor="contact">Contact Number</label>
                <input id="contact" type="text" className="bank-input" value={contact}
                  onChange={e => setContact(e.target.value)} placeholder="+92 300 0000000" required />
              </div>
            </div>

            <div className="signup-form-row">
              <div className="form-group">
                <label htmlFor="initialDeposit">Initial Deposit (Rs)</label>
                <input id="initialDeposit" type="number" className="bank-input" value={initialDeposit}
                  onChange={e => setInitialDeposit(e.target.value)} placeholder="Minimum Rs 1,000" required />
              </div>
              <div className="form-group">
                <label htmlFor="accountType">Account Type</label>
                <select id="accountType" className="bank-input bank-select" value={accountType}
                  onChange={e => setAccountType(e.target.value)} required>
                  <option value="savings">Savings Account</option>
                  <option value="current">Current Account</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn-gold signup-submit-btn" disabled={loading}>
              {loading && <span className="btn-spinner"></span>}
              {loading ? "Creating Account..." : "Open My Account →"}
            </button>
          </form>

          <p className="login-footer-link">
            Already have an account?{" "}
            <Link to="/login" className="gold-link">Sign In →</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;