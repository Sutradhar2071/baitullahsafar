import { NavLink } from 'react-router-dom';
import { FiHome, FiPackage, FiMoon, FiGlobe, FiNavigation, FiFileText, FiMail, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import './AdminSidebar.css';

const links = [
  { to: '/admin/dashboard', icon: <FiHome />, label: 'Dashboard' },
  { to: '/admin/hajj', icon: <FiPackage />, label: 'Hajj Packages' },
  { to: '/admin/umrah', icon: <FiMoon />, label: 'Umrah Packages' },
  { to: '/admin/china-visa', icon: <FiGlobe />, label: 'China Visa' },
  { to: '/admin/air-ticket', icon: <FiNavigation />, label: 'Air Tickets' },
  { to: '/admin/blog', icon: <FiFileText />, label: 'Blog Posts' },
  { to: '/admin/contacts', icon: <FiMail />, label: 'Inquiries' },
];

const AdminSidebar = () => {
  const { user, logout } = useAuth();

  return (
    <aside className="admin-sidebar">
      <div className="sidebar-logo">
        <span>☪</span>
        <div>
          <span className="sidebar-brand">BaitullahSafar</span>
          <span className="sidebar-role">Admin Panel</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {links.map(l => (
          <NavLink key={l.to} to={l.to} className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            {l.icon} <span>{l.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="sidebar-avatar">{user?.name?.[0]?.toUpperCase()}</div>
          <div>
            <div className="sidebar-uname">{user?.name}</div>
            <div className="sidebar-uemail">{user?.role}</div>
          </div>
        </div>
        <button onClick={logout} className="sidebar-logout"><FiLogOut /> Logout</button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
