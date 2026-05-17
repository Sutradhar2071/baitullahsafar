import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="loader-wrapper" style={{ minHeight: '100vh' }}><div className="loader" /></div>;
  return user ? children : <Navigate to="/admin/login" replace />;
};

export default ProtectedRoute;
