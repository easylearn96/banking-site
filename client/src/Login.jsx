import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "./login.css";
import { API_BASE_URL } from "./config";

const Login = () => {
  const [accountNumber, setAccountNumber] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/api/user/login`, {
        accountNumber,
        password,
      });
      if (response.data.success) {
        localStorage.setItem("token", response.data.jwtToken);
        navigate("/dashboard");
      }
    } catch (error) {
      setError(error.response?.data?.message || "Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      {/* Left branding panel */}
      <div className="login-left">
        <div className="login-left-orb login-orb-1"></div>
        <div className="login-left-orb login-orb-2"></div>
        <div className="login-brand">
          <div className="login-brand-logo">
            <svg width="32" height="32" viewBox="0 0 28 28" fill="none">
              <path d="M14 2L3 8V10H25V8L14 2Z" fill="#c9a84c"/>
              <rect x="5" y="12" width="3" height="10" fill="#c9a84c"/>
              <rect x="10" y="12" width="3" height="10" fill="#c9a84c"/>
              <rect x="15" y="12" width="3" height="10" fill="#c9a84c"/>
              <rect x="20" y="12" width="3" height="10" fill="#c9a84c"/>
              <rect x="3" y="23" width="22" height="3" fill="#c9a84c"/>
            </svg>
            <span>UMAR BANK</span>
          </div>
          <h2 className="login-brand-title">
            Welcome<br />Back.
          </h2>
          <p className="login-brand-sub">
            Sign in to access your account, manage your finances, and stay in control of your money.
          </p>
          <div className="login-brand-features">
            {["Secure 256-bit encryption", "Real-time transaction alerts", "24/7 customer support"].map((f, i) => (
              <div className="login-brand-feat" key={i}>
                <span className="feat-check">✓</span>
                {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="login-right">
        <div className="login-form-card">
          <div className="login-form-header">
            <h1>Sign In</h1>
            <p>Enter your credentials to access your dashboard</p>
          </div>

          {error && (
            <div className="form-error-banner">
              <span>⚠</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="accountNumber">Account Number</label>
              <div className="input-wrap">
                <span className="input-icon">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="1" y="3" width="14" height="10" rx="2" stroke="#6677aa" strokeWidth="1.5"/><path d="M1 7H15" stroke="#6677aa" strokeWidth="1.5"/></svg>
                </span>
                <input
                  id="accountNumber"
                  type="text"
                  className="bank-input input-with-icon"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  placeholder="Enter your account number"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrap">
                <span className="input-icon">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="3" y="7" width="10" height="8" rx="1.5" stroke="#6677aa" strokeWidth="1.5"/><path d="M5 7V5a3 3 0 016 0v2" stroke="#6677aa" strokeWidth="1.5" strokeLinecap="round"/></svg>
                </span>
                <input
                  id="password"
                  type={showPass ? "text" : "password"}
                  className="bank-input input-with-icon input-with-toggle"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                />
                <button type="button" className="pass-toggle" onClick={() => setShowPass(!showPass)}>
                  {showPass ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button type="submit" className="btn-gold login-submit-btn" disabled={loading}>
              {loading ? <span className="btn-spinner"></span> : null}
              {loading ? "Signing in..." : "Sign In to Dashboard"}
            </button>
          </form>

          <p className="login-footer-link">
            Don't have an account?{" "}
            <Link to="/register" className="gold-link">Open a free account →</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;