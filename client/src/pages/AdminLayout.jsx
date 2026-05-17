import { Outlet } from 'react-router-dom';
import AdminSidebar from '../components/admin/AdminSidebar';
import ProtectedRoute from '../components/common/ProtectedRoute';
import './AdminLayout.css';

const AdminLayout = () => (
  <ProtectedRoute>
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  </ProtectedRoute>
);

export default AdminLayout;
