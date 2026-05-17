import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiClock, FiCheckCircle, FiXCircle, FiPhone } from 'react-icons/fi';
import API from '../utils/api';
import './PackageDetail.css';

const PackageDetailPage = ({ apiPath, backUrl, backLabel }) => {
  const { slug } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get(`/${apiPath}/${slug}`)
      .then(res => setItem(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [apiPath, slug]);

  if (loading) return <div className="loader-wrapper" style={{ minHeight: '60vh' }}><div className="loader" /></div>;
  if (!item) return (
    <div style={{ textAlign: 'center', padding: '100px 20px' }}>
      <h2>Package not found</h2>
      <Link to={`/${backUrl}`} className="btn btn-primary" style={{ marginTop: 20 }}>Back to {backLabel}</Link>
    </div>
  );

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <h1>{item.title}</h1>
          {item.duration && <p>{item.duration}</p>}
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>›</span>
            <Link to={`/${backUrl}`}>{backLabel}</Link> <span>›</span>
            <span>{item.title}</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="detail-grid">
            <div className="detail-main">
              <img src={item.image} alt={item.title} className="detail-img" />

              <div className="detail-section">
                <h2>Overview</h2>
                <p>{item.description}</p>
              </div>

              {item.includes?.length > 0 && (
                <div className="detail-section">
                  <h2>Package Includes</h2>
                  <ul className="include-list">
                    {item.includes.map((inc, i) => (
                      <li key={i}><FiCheckCircle color="var(--accent)" /> {inc}</li>
                    ))}
                  </ul>
                </div>
              )}

              {item.excludes?.length > 0 && (
                <div className="detail-section">
                  <h2>Package Excludes</h2>
                  <ul className="include-list">
                    {item.excludes.map((exc, i) => (
                      <li key={i}><FiXCircle color="#e74c3c" /> {exc}</li>
                    ))}
                  </ul>
                </div>
              )}

              {item.requirements?.length > 0 && (
                <div className="detail-section">
                  <h2>Requirements</h2>
                  <ul className="include-list">
                    {item.requirements.map((req, i) => (
                      <li key={i}><FiCheckCircle color="var(--primary)" /> {req}</li>
                    ))}
                  </ul>
                </div>
              )}

              {item.itinerary?.length > 0 && (
                <div className="detail-section">
                  <h2>Itinerary</h2>
                  {item.itinerary.map((it, i) => (
                    <div key={i} className="itinerary-item">
                      <div className="itinerary-day">{it.day}</div>
                      <div>
                        <strong>{it.title}</strong>
                        <p>{it.details}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="detail-sidebar">
              <div className="price-card">
                <div className="price-label">Starting From</div>
                <div className="price-value">BDT {Number(item.price).toLocaleString('en-BD')}</div>
                <div className="price-per">Per Person</div>
                {item.duration && (
                  <div className="price-meta"><FiClock size={14} /> {item.duration}</div>
                )}
                <a href="tel:+8801XXXXXXXXX" className="btn btn-gold" style={{ width: '100%', justifyContent: 'center', marginTop: 16 }}>
                  <FiPhone /> Book Now
                </a>
                <Link to="/contact" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', marginTop: 10 }}>
                  Send Inquiry
                </Link>
              </div>

              <div className="sidebar-help">
                <h4>Need Help?</h4>
                <p>Call us directly for more information about this package.</p>
                <a href="tel:+8801XXXXXXXXX" style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '1.1rem' }}>
                  📞 +880 1XXX-XXXXXX
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PackageDetailPage;
