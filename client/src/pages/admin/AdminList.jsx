import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiEdit2, FiTrash2, FiPlus, FiEye, FiEyeOff } from 'react-icons/fi';
import API from '../../utils/api';
import './AdminList.css';

const AdminList = ({ title, apiPath, addPath, editPath }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchItems = () => {
    API.get(`/${apiPath}/all`)
      .then(res => setItems(res.data.data))
      .catch(() => toast.error('Failed to load data'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchItems(); }, [apiPath]);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"?`)) return;
    try {
      await API.delete(`/${apiPath}/${id}`);
      toast.success('Deleted successfully');
      fetchItems();
    } catch { toast.error('Delete failed'); }
  };

  const handleToggle = async (id, field, current) => {
    try {
      await API.put(`/${apiPath}/${id}`, { [field]: !current });
      fetchItems();
    } catch { toast.error('Update failed'); }
  };

  return (
    <div className="admin-page">
      <div className="admin-list-header">
        <div>
          <h1 className="admin-page-title">{title}</h1>
          <p className="admin-page-sub">{items.length} total records</p>
        </div>
        <Link to={addPath} className="btn btn-primary"><FiPlus /> Add New</Link>
      </div>

      {loading ? (
        <div className="loader-wrapper"><div className="loader" /></div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Price (BDT)</th>
                <th>Status</th>
                <th>Featured</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item._id}>
                  <td>
                    <img src={item.image} alt={item.title} className="table-img" />
                  </td>
                  <td className="table-title">
                    <div>{item.title}</div>
                    {item.duration && <small>{item.duration}</small>}
                    {item.route && <small>{item.route}</small>}
                    {item.processingTime && <small>Processing: {item.processingTime}</small>}
                  </td>
                  <td>{Number(item.price).toLocaleString('en-BD')}</td>
                  <td>
                    <button
                      onClick={() => handleToggle(item._id, 'isActive', item.isActive)}
                      className={`badge ${item.isActive ? 'badge-green' : 'badge-red'}`}
                      style={{ cursor: 'pointer', border: 'none' }}
                    >
                      {item.isActive ? <><FiEye size={11} /> Active</> : <><FiEyeOff size={11} /> Hidden</>}
                    </button>
                  </td>
                  <td>
                    <button
                      onClick={() => handleToggle(item._id, 'isFeatured', item.isFeatured)}
                      className={`badge ${item.isFeatured ? 'badge-yellow' : 'badge-blue'}`}
                      style={{ cursor: 'pointer', border: 'none' }}
                    >
                      {item.isFeatured ? '⭐ Yes' : 'No'}
                    </button>
                  </td>
                  <td>
                    <div className="table-actions">
                      <Link to={`${editPath}/${item._id}`} className="btn btn-sm btn-outline"><FiEdit2 /></Link>
                      <button onClick={() => handleDelete(item._id, item.title)} className="btn btn-sm" style={{ color: '#e74c3c', border: '1.5px solid #e74c3c', borderRadius: 8 }}>
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>No items yet. Add your first one!</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminList;
