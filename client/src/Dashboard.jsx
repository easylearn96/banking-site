import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";
import { API_BASE_URL } from "./config";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) { navigate("/login"); return; }
        const response = await axios.get(`${API_BASE_URL}/api/user/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (response.data) {
          setUser(response.data);
        } else {
          navigate("/login");
        }
      } catch {
        navigate("/login");
      }
    };
    fetchUserData();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  if (!user) {
    return (
      <div className="dash-loading">
        <div className="dash-spinner"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  const actions = [
    { label: "Deposit", icon: "⬆", path: "/deposit", color: "action-green" },
    { label: "Withdraw", icon: "⬇", path: "/withdrawal", color: "action-amber" },
    { label: "Loan", icon: "🏦", path: "/loan", color: "action-blue" },
    { label: "Products", icon: "💳", path: "/products", color: "action-purple" },
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-inner">

        {/* Header */}
        <div className="dash-header">
          <div>
            <p className="dash-greeting">Good day,</p>
            <h1 className="dash-name">{user.name} 👋</h1>
          </div>
          <button className="btn-danger dash-logout" onClick={handleLogout}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 2H3a1 1 0 00-1 1v10a1 1 0 001 1h3M10 11l3-3-3-3M13 8H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Logout
          </button>
        </div>

        {/* Bank Card */}
        <div className="dash-card-wrap">
          <div className="dash-bank-card">
            <div className="dbc-top">
              <div className="dbc-logo">UMAR BANK</div>
              <div className="dbc-chip">
                <svg width="28" height="22" viewBox="0 0 28 22" fill="none">
                  <rect width="28" height="22" rx="3" fill="#c9a84c" opacity="0.7"/>
                  <rect x="9" y="0" width="10" height="22" fill="#c9a84c" opacity="0.4"/>
                  <rect x="0" y="7" width="28" height="8" fill="#c9a84c" opacity="0.4"/>
                </svg>
              </div>
            </div>
            <div className="dbc-number">
              •••• •••• •••• {String(user.accountNumber).slice(-4) || "0000"}
            </div>
            <div className="dbc-bottom">
              <div>
                <div className="dbc-label">Account Holder</div>
                <div className="dbc-val">{user.name}</div>
              </div>
              <div>
                <div className="dbc-label">Account Type</div>
                <div className="dbc-val" style={{textTransform:'capitalize'}}>{user.accountType || "Savings"}</div>
              </div>
              <div>
                <div className="dbc-label">Balance</div>
                <div className="dbc-val dbc-balance">
                  Rs {Number(user.initialDeposit).toLocaleString()}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="dash-stats-row">
          <div className="dash-stat glass-card">
            <div className="dash-stat-icon" style={{background:'var(--gold-glow)', color:'var(--success)'}}>💰</div>
            <div>
              <div className="dash-stat-label">Total Balance</div>
              <div className="dash-stat-val">Rs {Number(user.initialDeposit).toLocaleString()}</div>
            </div>
          </div>
          <div className="dash-stat glass-card">
            <div className="dash-stat-icon" style={{background:'var(--gold-glow)', color:'var(--gold)'}}>🔢</div>
            <div>
              <div className="dash-stat-label">Account Number</div>
              <div className="dash-stat-val" style={{fontSize:'1rem',letterSpacing:'1px'}}>{user.accountNumber || "N/A"}</div>
            </div>
          </div>
          <div className="dash-stat glass-card">
            <div className="dash-stat-icon" style={{background:'rgba(37,99,235,0.08)', color:'var(--blue-bright)'}}>🏦</div>
            <div>
              <div className="dash-stat-label">Account Type</div>
              <div className="dash-stat-val" style={{textTransform:'capitalize'}}>{user.accountType || "Savings"}</div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="dash-section-title">Quick Actions</div>
        <div className="dash-actions-grid">
          {actions.map((a) => (
            <button key={a.label} className={`dash-action-btn ${a.color}`} onClick={() => navigate(a.path)}>
              <div className="dash-action-icon">{a.icon}</div>
              <span>{a.label}</span>
            </button>
          ))}
        </div>

        {/* Recent Activity Placeholder */}
        <div className="dash-section-title">Recent Activity</div>
        <div className="dash-activity glass-card">
          {[
            { label: "Account Opened", date: "Today", amount: `+ Rs ${Number(user.initialDeposit).toLocaleString()}`, type: "credit" },
            { label: "Welcome Bonus", date: "Today", amount: "+ Rs 500", type: "credit" },
          ].map((t, i) => (
            <div className="dash-txn" key={i}>
              <div className="txn-icon">{t.type === "credit" ? "⬆" : "⬇"}</div>
              <div className="txn-info">
                <div className="txn-label">{t.label}</div>
                <div className="txn-date">{t.date}</div>
              </div>
              <div className={`txn-amount ${t.type}`}>{t.amount}</div>
            </div>
          ))}
          <p className="txn-note">More transaction history coming soon.</p>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;