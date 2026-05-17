import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle, FiPhone } from 'react-icons/fi';
import PackageCard from '../components/common/PackageCard';
import API from '../utils/api';
import './Home.css';

const Home = () => {
  const [hajjPkgs, setHajjPkgs] = useState([]);
  const [umrahPkgs, setUmrahPkgs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      API.get('/hajj?limit=4&featured=true'),
      API.get('/umrah?limit=4&featured=true'),
    ]).then(([h, u]) => {
      setHajjPkgs(h.data.data);
      setUmrahPkgs(u.data.data);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <>
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="container hero-content">
          <div className="hero-badge">🕋 Bangladesh's Trusted Hajj & Umrah Agency</div>
          <h1>
            Your Sacred Journey<br />
            <span className="hero-highlight">Begins With Us</span>
          </h1>
          <p>Affordable Hajj & Umrah packages, China Visa processing, and Air Ticket booking — all under one roof.</p>
          <div className="hero-buttons">
            <Link to="/hajj-package" className="btn btn-gold">Hajj Packages <FiArrowRight /></Link>
            <Link to="/umrah-package" className="btn btn-outline" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.6)' }}>Umrah Packages</Link>
          </div>
        </div>
        <div className="hero-stats">
          <div className="container">
            <div className="stats-grid">
              {[['5000+','Happy Pilgrims'],['15+','Years Experience'],['50+','Packages'],['24/7','Support']].map(([n,l])=>(
                <div key={l} className="stat-item">
                  <span className="stat-num">{n}</span>
                  <span className="stat-label">{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="section services-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Services</h2>
            <div className="section-divider" />
            <p>We provide comprehensive travel services for your spiritual and business journeys</p>
          </div>
          <div className="grid-4">
            {[
              { icon: '🕋', title: 'Hajj Package', desc: 'Complete Hajj packages from Bangladesh with accommodation & guidance', link: '/hajj-package' },
              { icon: '🌙', title: 'Umrah Package', desc: 'Budget-friendly Umrah packages year-round including Ramadan', link: '/umrah-package' },
              { icon: '🇨🇳', title: 'China Visa', desc: 'Fast & reliable China visa processing for tourists and business travelers', link: '/china-visa' },
              { icon: '✈️', title: 'Air Ticket', desc: 'Competitive airfare on all major airlines to destinations worldwide', link: '/air-ticket' },
            ].map(s => (
              <Link to={s.link} key={s.title} className="service-card">
                <div className="service-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <span className="service-arrow"><FiArrowRight /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── HAJJ PACKAGES ── */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Hajj Packages From Bangladesh</h2>
            <div className="section-divider" />
            <p>Choose from our carefully crafted Hajj packages to suit every budget</p>
          </div>
          {loading ? (
            <div className="loader-wrapper"><div className="loader" /></div>
          ) : hajjPkgs.length > 0 ? (
            <div className="grid-4">
              {hajjPkgs.map(p => <PackageCard key={p._id} item={p} baseUrl="/hajj-package" />)}
            </div>
          ) : (
            <div className="empty-state">
              <p>Hajj packages coming soon. <Link to="/contact">Contact us</Link> for details.</p>
            </div>
          )}
          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <Link to="/hajj-package" className="btn btn-primary">View All Hajj Packages <FiArrowRight /></Link>
          </div>
        </div>
      </section>

      {/* ── UMRAH PACKAGES ── */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Umrah Packages From Bangladesh</h2>
            <div className="section-divider" />
            <p>Perform Umrah with ease — affordable, comfortable, spiritually fulfilling</p>
          </div>
          {loading ? (
            <div className="loader-wrapper"><div className="loader" /></div>
          ) : umrahPkgs.length > 0 ? (
            <div className="grid-4">
              {umrahPkgs.map(p => <PackageCard key={p._id} item={p} baseUrl="/umrah-package" />)}
            </div>
          ) : (
            <div className="empty-state">
              <p>Umrah packages coming soon. <Link to="/contact">Contact us</Link> for details.</p>
            </div>
          )}
          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <Link to="/umrah-package" className="btn btn-primary">View All Umrah Packages <FiArrowRight /></Link>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="section why-section">
        <div className="container">
          <div className="why-grid">
            <div className="why-text">
              <p className="why-label">Why Choose Us</p>
              <h2>Bangladesh's Most Trusted Travel Agency</h2>
              <p className="why-desc">
                BaitullahSafar is committed to making your pilgrimage and travel dreams a reality.
                With over 15 years of experience, we ensure every journey is smooth, safe and memorable.
              </p>
              <div className="why-list">
                {['Licensed & Certified Agency','No Hidden Charges','24/7 Customer Support','Expert Guidance Throughout Journey','Best Price Guarantee','Group & Individual Packages'].map(item => (
                  <div key={item} className="why-item">
                    <FiCheckCircle color="var(--accent)" size={18} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/contact" className="btn btn-primary" style={{ marginTop: 24 }}>
                <FiPhone /> Get a Free Consultation
              </Link>
            </div>
            <div className="why-image">
              <div className="why-img-placeholder">
                <span>🕌</span>
                <p>Masjid Al-Haram<br />Makkah, Saudi Arabia</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="cta-section">
        <div className="container cta-inner">
          <div>
            <h2>Ready to Book Your Sacred Journey?</h2>
            <p>Contact us today for a free consultation and personalized package</p>
          </div>
          <div className="cta-buttons">
            <a href="tel:+8801XXXXXXXXX" className="btn btn-gold"><FiPhone /> Call Now</a>
            <Link to="/contact" className="btn btn-outline" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.5)' }}>Send Message</Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
