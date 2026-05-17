import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PackageCard from '../components/common/PackageCard';
import API from '../utils/api';

const PackageListPage = ({ title, subtitle, apiPath, baseUrl, icon = '📦' }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get(`/${apiPath}`)
      .then(res => setItems(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [apiPath]);

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <div style={{ fontSize: '3rem', marginBottom: 12 }}>{icon}</div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>›</span> <span>{title}</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {loading ? (
            <div className="loader-wrapper"><div className="loader" /></div>
          ) : items.length > 0 ? (
            <div className="grid-4">
              {items.map(item => (
                <PackageCard key={item._id} item={item} baseUrl={`/${baseUrl}`} />
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-light)' }}>
              <p style={{ fontSize: '3rem', marginBottom: 16 }}>🔍</p>
              <h3>No packages available yet</h3>
              <p>Please <Link to="/contact" style={{ color: 'var(--primary)', fontWeight: 600 }}>contact us</Link> for more information.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default PackageListPage;
