import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import assetsImg from "./assets/assets .png";
import lockImg from "./assets/lock.png";
import returnsImg from "./assets/avg_returns.png";
import "./Home.css";

function useCounter(target, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const step = target / (duration / 16);
          let current = 0;
          const timer = setInterval(() => {
            current = Math.min(current + step, target);
            setCount(Math.floor(current));
            if (current >= target) clearInterval(timer);
          }, 16);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return [count, ref];
}

function Home() {
  const [customers, customersRef] = useCounter(250000);
  const [assets, assetsRef] = useCounter(12);
  const [years, yearsRef] = useCounter(35);

  return (
    <div className="home-page">

      {/* HERO */}
      <section className="hero-section">
        <div className="hero-bg-orb hero-orb-1"></div>
        <div className="hero-bg-orb hero-orb-2"></div>
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot"></span>
            Trusted by 250,000+ Customers
          </div>
          <h1 className="hero-title">
            Banking Built for<br />
            <span className="text-gradient">Your Future.</span>
          </h1>
          <p className="hero-subtitle">
            Experience next-generation digital banking — secure, fast, and transparent. Your money, your way.
          </p>
          <div className="hero-actions">
            <Link to="/register" className="btn-gold">
              Open Free Account &rarr;
            </Link>
            <Link to="/login" className="btn-ghost">Sign In</Link>
          </div>
          <div className="hero-trust">
            <span>✦ 256-bit Encryption</span>
            <span>✦ FDIC Insured</span>
            <span>✦ 24/7 Support</span>
          </div>
        </div>
        <div className="hero-visuals">
          <div className="stat-card stat-card-1 animate-float">
            <div className="stat-card-icon">
              <img src={assetsImg} alt="Assets" className="stat-icon-img" />
            </div>
            <div>
              <div className="stat-card-num">Rs 4.8B+</div>
              <div className="stat-card-label">Assets Managed</div>
            </div>
          </div>
          <div className="stat-card stat-card-2 animate-float" style={{animationDelay:'1s'}}>
            <div className="stat-card-icon">
              <img src={lockImg} alt="Secure" className="stat-icon-img" />
            </div>
            <div>
              <div className="stat-card-num">100%</div>
              <div className="stat-card-label">Secure Transactions</div>
            </div>
          </div>
          <div className="stat-card stat-card-3 animate-float" style={{animationDelay:'2s'}}>
            <div className="stat-card-icon">
              <img src={returnsImg} alt="Returns" className="stat-icon-img" />
            </div>
            <div>
              <div className="stat-card-num">8.5%</div>
              <div className="stat-card-label">Avg. Returns</div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="stats-bar">
        <div className="stats-inner">
          <div className="stat-item" ref={customersRef}>
            <div className="stat-num">{customers.toLocaleString()}+</div>
            <div className="stat-desc">Happy Customers</div>
          </div>
          <div className="stats-divider"></div>
          <div className="stat-item" ref={assetsRef}>
            <div className="stat-num">{assets}B+</div>
            <div className="stat-desc">Assets Under Management</div>
          </div>
          <div className="stats-divider"></div>
          <div className="stat-item" ref={yearsRef}>
            <div className="stat-num">{years}+</div>
            <div className="stat-desc">Years of Excellence</div>
          </div>
          <div className="stats-divider"></div>
          <div className="stat-item">
            <div className="stat-num">99.9%</div>
            <div className="stat-desc">Uptime Reliability</div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-section">
        <div className="section-center">
          <p className="section-label">What We Offer</p>
          <h2 className="section-title">Our Featured Services</h2>
          <div className="gold-divider"></div>
          <p className="section-subtitle">Comprehensive financial solutions designed to help you grow, protect, and manage your wealth.</p>
        </div>
        <div className="services-grid">
          <Link to="/loan" className="service-card glass-card">
            <div className="service-icon">🏦</div>
            <h3>Personal Loans</h3>
            <p>Flexible financing with competitive rates tailored to your financial goals.</p>
            <div className="service-link">Learn More →</div>
          </Link>
          <div className="service-card glass-card">
            <div className="service-icon">📊</div>
            <h3>Investments</h3>
            <p>Grow your wealth with our diversified investment plans and mutual funds.</p>
            <div className="service-link">Learn More →</div>
          </div>
          <div className="service-card glass-card">
            <div className="service-icon">🛡️</div>
            <h3>Insurance</h3>
            <p>Comprehensive coverage to protect you, your family, and your assets.</p>
            <div className="service-link">Learn More →</div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products-section">
        <div className="section-center">
          <p className="section-label">Our Offerings</p>
          <h2 className="section-title">Banking Products</h2>
          <div className="gold-divider"></div>
        </div>
        <div className="products-grid">
          <div className="product-card">
            <div className="product-icon-wrap">💳</div>
            <h3>Credit Cards</h3>
            <p>Reward-rich credit cards with zero annual fees, cashback, and worldwide acceptance.</p>
            <ul className="product-features">
              <li>✦ Up to 5% cashback</li>
              <li>✦ Zero forex charges</li>
              <li>✦ Travel insurance</li>
            </ul>
          </div>
          <div className="product-card product-card-featured">
            <div className="product-badge">Most Popular</div>
            <div className="product-icon-wrap">🏠</div>
            <h3>Home Loans</h3>
            <p>Realize your dream home with competitive mortgage rates and flexible repayment options.</p>
            <ul className="product-features">
              <li>✦ Rates from 8.9% p.a.</li>
              <li>✦ 30-year tenure</li>
              <li>✦ Quick approval</li>
            </ul>
          </div>
          <div className="product-card">
            <div className="product-icon-wrap">💹</div>
            <h3>Savings Account</h3>
            <p>High-yield savings accounts that put your money to work with the best interest rates.</p>
            <ul className="product-features">
              <li>✦ Up to 7% interest p.a.</li>
              <li>✦ No minimum balance</li>
              <li>✦ Instant withdrawals</li>
            </ul>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="why-section">
        <div className="why-inner">
          <div className="why-text">
            <p className="section-label">Why Choose Us</p>
            <h2 className="section-title" style={{textAlign:'left',margin:'0 0 16px'}}>
              Banking You Can<br /><span className="text-gradient">Always Trust</span>
            </h2>
            <p style={{color:'var(--text-secondary)',marginBottom:'32px'}}>
              We combine decades of banking experience with cutting-edge technology to deliver an unmatched financial experience.
            </p>
            <div className="why-features">
              {[
                { icon:'🛡️', title:'Bank-Grade Security', desc:'Multi-factor auth, 256-bit encryption, and real-time fraud monitoring.' },
                { icon:'⚡', title:'Instant Transfers', desc:'Send money anywhere in seconds with zero hidden fees.' },
                { icon:'📱', title:'Digital First', desc:'Full banking suite on web and mobile, anytime, anywhere.' },
                { icon:'🎯', title:'Personalized Advice', desc:'AI-powered insights and dedicated relationship managers.' },
              ].map((f, i) => (
                <div className="why-feature" key={i}>
                  <div className="why-feature-icon">{f.icon}</div>
                  <div>
                    <h4>{f.title}</h4>
                    <p>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="why-visual">
            <div className="bank-card-visual">
              <div className="card-chip">
                <svg width="30" height="24" viewBox="0 0 30 24" fill="none">
                  <rect x="0" y="0" width="30" height="24" rx="4" fill="#c9a84c" opacity="0.8"/>
                  <rect x="10" y="0" width="10" height="24" fill="#c9a84c" opacity="0.4"/>
                  <rect x="0" y="8" width="30" height="8" fill="#c9a84c" opacity="0.4"/>
                </svg>
              </div>
              <div className="card-number">•••• •••• •••• 4291</div>
              <div className="card-meta">
                <div>
                  <div className="card-meta-label">Card Holder</div>
                  <div className="card-meta-val">Muhammad Umar</div>
                </div>
                <div>
                  <div className="card-meta-label">Expires</div>
                  <div className="card-meta-val">12/28</div>
                </div>
              </div>
              <div className="card-logo-mark">UMAR BANK</div>
            </div>
            <div className="why-card-balance glass-card">
              <div style={{color:'var(--text-muted)',fontSize:'0.8rem'}}>Total Balance</div>
              <div style={{fontSize:'1.7rem',fontWeight:'700',color:'var(--gold)',margin:'4px 0'}}>Rs 4,82,350</div>
              <div style={{color:'var(--success)',fontSize:'0.85rem'}}>▲ +2.4% this month</div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="home-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="footer-logo">
              <span style={{color:'var(--gold)',fontFamily:"'Playfair Display',serif",fontWeight:700,fontSize:'1.2rem',letterSpacing:'3px'}}>UMAR</span>
              <span style={{color:'var(--text-muted)',fontSize:'0.7rem',letterSpacing:'4px',display:'block'}}>BANK LIMITED</span>
            </div>
            <p style={{color:'var(--text-muted)',fontSize:'0.88rem',marginTop:'12px',maxWidth:'220px',lineHeight:'1.7'}}>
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
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="Facebook">f</a>
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="Instagram">in</a>
              <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="WhatsApp">w</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Umar Bank Limited. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Security</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;