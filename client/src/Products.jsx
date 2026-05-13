import { Link } from "react-router-dom";
import "./Home.css";

const productsData = [
  { id: 1, name: "Credit Cards", desc: "Flexible and secure payment solutions with rewards and cashback options.", icon: "💳", img: "/credit-card.png" },
  { id: 2, name: "Home Loans", desc: "Affordable financing for your dream home with competitive interest rates.", icon: "🏠", img: "/home-loan.png" },
  { id: 3, name: "Savings Account", desc: "High-interest savings options for your future with flexible withdrawal options.", icon: "💹", img: "/savings-account.png" },
  { id: 4, name: "Personal Loans", desc: "Quick and easy personal loans for your immediate financial needs.", icon: "🏦", img: "/8.png" },
  { id: 5, name: "Investment Plans", desc: "Grow your wealth with secure and diversified investment opportunities.", icon: "📊", img: "/7.png" },
  { id: 6, name: "Insurance", desc: "Protect your future with comprehensive insurance coverage options.", icon: "🛡️", img: "/6.png" },
];

function Products() {
  return (
    <div className="home-page">
      <section className="services-section" style={{ paddingTop: "140px" }}>
        <div className="section-center">
          <p className="section-label">Our Offerings</p>
          <h2 className="section-title">Banking Products & Services</h2>
          <div className="gold-divider"></div>
          <p className="section-subtitle">
            Explore our wide range of financial products tailored to meet your unique needs.
          </p>
        </div>

        <div className="services-grid">
          {productsData.map((product) => (
            <div key={product.id} className="service-card glass-card">
              <div className="service-icon">
                {product.icon}
              </div>
              <h3>{product.name}</h3>
              <p>{product.desc}</p>
              <Link 
                to="/payment" 
                state={{ productName: product.name, productPrice: "Contact us for pricing" }} 
                className="service-link"
              >
                Apply Now →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER - Reusing from Home */}
      <footer className="home-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="footer-logo">
              <span style={{color:'var(--gold)',fontFamily:"'Playfair Display',serif",fontWeight:700,fontSize:'1.2rem',letterSpacing:'3px'}}>UMAR</span>
              <span style={{color:'var(--text-muted)',fontSize:'0.7rem',letterSpacing:'4px',display:'block'}}>BANK LIMITED</span>
            </div>
            <p style={{color:'rgba(255,255,255,0.5)',fontSize:'0.88rem',marginTop:'12px',maxWidth:'220px',lineHeight:'1.7'}}>
              Your trusted partner for secure and smart digital banking.
            </p>
          </div>
          <div className="footer-links-group">
            <h4>Services</h4>
            <Link to="/loan">Loans</Link>
            <Link to="/deposit">Deposits</Link>
            <Link to="/withdrawal">Withdrawals</Link>
          </div>
          <div className="footer-links-group">
            <h4>Account</h4>
            <Link to="/register">Open Account</Link>
            <Link to="/login">Login</Link>
            <Link to="/dashboard">Dashboard</Link>
          </div>
          <div className="footer-social">
            <h4>Follow Us</h4>
            <div className="social-row">
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="social-btn">f</a>
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="social-btn">in</a>
              <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="social-btn">w</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Umar Bank Limited. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Products;
