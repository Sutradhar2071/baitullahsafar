import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FiPhone, FiMail, FiMenu, FiX } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  const isHome = pathname === '/';

  return (
    <>
      {/* Top Bar */}
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-contacts">
            <a href="tel:+8801XXXXXXXXX"><FiPhone size={13} /> +880 1XXX-XXXXXX</a>
            <a href="mailto:info@baitullahsafar.com"><FiMail size={13} /> info@baitullahsafar.com</a>
          </div>
          <div className="topbar-right">
            <span>🕋 Hajj & Umrah Specialist</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`navbar ${scrolled || !isHome ? 'navbar-solid' : ''}`}>
        <div className="container navbar-inner">
          <Link to="/" className="navbar-brand">
            <span className="brand-icon">☪</span>
            <div>
              <span className="brand-name">BaitullahSafar</span>
              <span className="brand-tagline">Hajj & Umrah Agency</span>
            </div>
          </Link>

          <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {[
              { to: '/', label: 'Home' },
              { to: '/hajj-package', label: 'Hajj Package' },
              { to: '/umrah-package', label: 'Umrah Package' },
              { to: '/china-visa', label: 'China Visa' },
              { to: '/air-ticket', label: 'Air Ticket' },
              { to: '/blog', label: 'Blog' },
              { to: '/contact', label: 'Contact Us' },
            ].map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} className={({ isActive }) => isActive ? 'active' : ''}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
