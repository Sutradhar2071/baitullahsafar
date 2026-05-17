import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiPackage, FiMoon, FiGlobe, FiNavigation, FiMail, FiFileText } from 'react-icons/fi';
import API from '../../utils/api';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ hajj: 0, umrah: 0, visa: 0, ticket: 0, contacts: 0, blogs: 0 });

  useEffect(() => {
    Promise.all([
      API.get('/hajj/all'), API.get('/umrah/all'),
      API.get('/china-visa/all'), API.get('/air-ticket/all'),
      API.get('/contact'), API.get('/blog/all'),
    ]).then(([h, u, v, t, c, b]) => {
      setStats({ hajj: h.data.count, umrah: u.data.count, visa: v.data.count, ticket: t.data.count, contacts: c.data.count, blogs: b.data.count });
    }).catch(() => {});
  }, []);

  const cards = [
    { icon: <FiPackage />, label: 'Hajj Packages', value: stats.hajj, link: '/admin/hajj', color: '#2471a3' },
    { icon: <FiMoon />, label: 'Umrah Packages', value: stats.umrah, link: '/admin/umrah', color: '#196f3d' },
    { icon: <FiGlobe />, label: 'China Visa', value: stats.visa, link: '/admin/china-visa', color: '#9b59b6' },
    { icon: <FiNavigation />, label: 'Air Tickets', value: stats.ticket, link: '/admin/air-ticket', color: '#e67e22' },
    { icon: <FiFileText />, label: 'Blog Posts', value: stats.blogs, link: '/admin/blog', color: '#1abc9c' },
    { icon: <FiMail />, label: 'Inquiries', value: stats.contacts, link: '/admin/contacts', color: '#e74c3c' },
  ];

  return (
    <div className="admin-page">
      <h1 className="admin-page-title">Dashboard</h1>
      <p className="admin-page-sub">Welcome back! Here's an overview of your website.</p>

      <div className="dash-stats">
        {cards.map(c => (
          <Link to={c.link} key={c.label} className="dash-stat-card" style={{ '--card-color': c.color }}>
            <div className="stat-icon">{c.icon}</div>
            <div className="stat-value">{c.value}</div>
            <div className="stat-name">{c.label}</div>
          </Link>
        ))}
      </div>

      <div className="dash-quick">
        <h2>Quick Actions</h2>
        <div className="quick-grid">
          {[
            { label: '+ Add Hajj Package', link: '/admin/hajj/new' },
            { label: '+ Add Umrah Package', link: '/admin/umrah/new' },
            { label: '+ Add China Visa', link: '/admin/china-visa/new' },
            { label: '+ Add Air Ticket', link: '/admin/air-ticket/new' },
            { label: '+ Write Blog Post', link: '/admin/blog/new' },
            { label: '📥 View Inquiries', link: '/admin/contacts' },
          ].map(a => (
            <Link key={a.link} to={a.link} className="quick-btn">{a.label}</Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
