import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./navbar.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const isActive = (path) =>
    location.pathname === path || (path === "/" && location.pathname === "/home");

  return (
    <nav className={`navbar-bank ${scrolled ? "navbar-scrolled" : ""}`}>
      {/* Logo */}
      <Link to="/" className="navbar-logo">
        <span className="logo-icon">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 2L3 8V10H25V8L14 2Z" fill="#c9a84c"/>
            <rect x="5" y="12" width="3" height="10" fill="#c9a84c"/>
            <rect x="10" y="12" width="3" height="10" fill="#c9a84c"/>
            <rect x="15" y="12" width="3" height="10" fill="#c9a84c"/>
            <rect x="20" y="12" width="3" height="10" fill="#c9a84c"/>
            <rect x="3" y="23" width="22" height="3" fill="#c9a84c"/>
          </svg>
        </span>
        <span className="logo-text">
          <span className="logo-main">UMAR</span>
          <span className="logo-sub">BANK</span>
        </span>
      </Link>

      {/* Desktop Nav Links */}
      <ul className={`nav-links-bank ${menuOpen ? "nav-open" : ""}`}>
        <li>
          <Link to="/" className={isActive("/") ? "nav-link active" : "nav-link"}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/dashboard" className={isActive("/dashboard") ? "nav-link active" : "nav-link"}>
            Dashboard
          </Link>
        </li>
        <li>
          <Link to="/deposit" className={isActive("/deposit") ? "nav-link active" : "nav-link"}>
            Deposit
          </Link>
        </li>
        <li>
          <Link to="/withdrawal" className={isActive("/withdrawal") ? "nav-link active" : "nav-link"}>
            Withdrawal
          </Link>
        </li>
        <li>
          <Link to="/login" className={isActive("/login") ? "nav-link active" : "nav-link"}>
            Login
          </Link>
        </li>
        <li className="nav-cta">
          <Link to="/register" className="btn-gold nav-btn-open">
            Open Account
          </Link>
        </li>
      </ul>

      {/* Hamburger */}
      <button
        className={`hamburger ${menuOpen ? "hamburger-open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  );
};

export default Navbar;