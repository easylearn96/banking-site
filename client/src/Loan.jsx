import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "./Loan.css";
import { API_BASE_URL } from "./config";

function Loan() {
  const [customerId, setCustomerId] = useState("");
  const [loanAmount, setLoanAmount] = useState("");
  const [duration, setDuration] = useState("");
  const [salaryProof, setSalaryProof] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) { alert("Please log in to apply for a loan."); navigate("/login"); }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!salaryProof) { alert("Please upload salary proof."); return; }
    setLoading(true);
    const formData = new FormData();
    formData.append("customerId", customerId);
    formData.append("loanAmount", loanAmount);
    formData.append("duration", duration);
    formData.append("salaryProof", salaryProof);
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(`${API_BASE_URL}/api/user/loan`, formData, {
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" },
      });
      if (response.data.success) {
        setSuccess(true);
        setTimeout(() => navigate("/dashboard"), 2500);
      } else {
        alert(response.data.message || "Loan submission failed.");
      }
    } catch (error) {
      if (error.response?.status === 401) { alert("Session expired."); navigate("/login"); }
      else { alert(error.response?.data?.message || "An error occurred during loan submission."); }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="txn-page">
      <div className="txn-card loan-card">
        {success ? (
          <div className="txn-success">
            <div className="txn-success-icon">🎉</div>
            <h2>Application Submitted!</h2>
            <p>Your loan application is under review. We'll notify you within 24 hours.</p>
          </div>
        ) : (
          <>
            <div className="txn-card-icon loan-icon">🏦</div>
            <h1>Loan Application</h1>
            <p className="txn-subtitle">Apply for a loan with competitive rates</p>

            {/* Loan info badges */}
            <div className="loan-badges">
              <div className="loan-badge">⚡ Quick Approval</div>
              <div className="loan-badge">📉 Low Interest Rates</div>
              <div className="loan-badge">🔒 Secure Process</div>
            </div>

            <form onSubmit={handleSubmit} encType="multipart/form-data" className="txn-form">
              <div className="form-group">
                <label htmlFor="loan-custid">Customer ID</label>
                <input id="loan-custid" type="text" className="bank-input"
                  value={customerId} onChange={(e) => setCustomerId(e.target.value)}
                  placeholder="Enter your Customer ID" required />
              </div>
              <div className="loan-form-row">
                <div className="form-group">
                  <label htmlFor="loan-amount">Loan Amount (Rs)</label>
                  <input id="loan-amount" type="number" className="bank-input"
                    value={loanAmount} onChange={(e) => setLoanAmount(e.target.value)}
                    placeholder="e.g. 500,000" required />
                </div>
                <div className="form-group">
                  <label htmlFor="loan-duration">Duration (Months)</label>
                  <input id="loan-duration" type="number" className="bank-input"
                    value={duration} onChange={(e) => setDuration(e.target.value)}
                    placeholder="e.g. 24" required />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="loan-proof">Salary Proof</label>
                <div className="file-upload-wrap">
                  <label htmlFor="loan-proof" className="file-upload-label">
                    <span className="file-upload-icon">📎</span>
                    <span>{salaryProof ? salaryProof.name : "Click to upload PDF, JPG, or PNG"}</span>
                  </label>
                  <input id="loan-proof" type="file" accept=".pdf,.jpg,.png"
                    onChange={(e) => setSalaryProof(e.target.files[0])} required style={{display:'none'}} />
                </div>
              </div>
              <button type="submit" className="btn-gold txn-submit-btn" disabled={loading}>
                {loading && <span className="btn-spinner"></span>}
                {loading ? "Submitting Application..." : "Submit Loan Application →"}
              </button>
            </form>
            <Link to="/dashboard" className="txn-back-link">← Back to Dashboard</Link>
          </>
        )}
      </div>
    </div>
  );
}

export default Loan;