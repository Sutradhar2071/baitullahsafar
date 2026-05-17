import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiEdit2, FiTrash2, FiPlus, FiEye } from 'react-icons/fi';
import API from '../../utils/api';
import '../admin/AdminList.css';

const AdminBlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBlogs = () => {
    API.get('/blog/all')
      .then(r => setBlogs(r.data.data))
      .catch(() => toast.error('Failed to load'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchBlogs(); }, []);

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    try {
      await API.delete(`/blog/${id}`);
      toast.success('Blog deleted');
      fetchBlogs();
    } catch { toast.error('Delete failed'); }
  };

  const handleTogglePublish = async (id, current) => {
    try {
      await API.put(`/blog/${id}`, { isPublished: !current });
      fetchBlogs();
    } catch { toast.error('Update failed'); }
  };

  return (
    <div className="admin-page">
      <div className="admin-list-header">
        <div>
          <h1 className="admin-page-title">Blog Posts</h1>
          <p className="admin-page-sub">{blogs.length} total posts</p>
        </div>
        <Link to="/admin/blog/new" className="btn btn-primary"><FiPlus /> New Post</Link>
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
                <th>Category</th>
                <th>Views</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {blogs.map(b => (
                <tr key={b._id}>
                  <td><img src={b.image} alt={b.title} className="table-img" /></td>
                  <td className="table-title">
                    <div>{b.title}</div>
                    <small>{b.excerpt?.slice(0, 60)}...</small>
                  </td>
                  <td><span className="badge badge-blue">{b.category}</span></td>
                  <td><FiEye size={12} style={{ marginRight: 4 }} />{b.views}</td>
                  <td>
                    <button
                      onClick={() => handleTogglePublish(b._id, b.isPublished)}
                      className={`badge ${b.isPublished ? 'badge-green' : 'badge-yellow'}`}
                      style={{ cursor: 'pointer', border: 'none' }}
                    >
                      {b.isPublished ? '✅ Published' : '⏸ Draft'}
                    </button>
                  </td>
                  <td style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    {new Date(b.createdAt).toLocaleDateString('en-BD')}
                  </td>
                  <td>
                    <div className="table-actions">
                      <Link to={`/admin/blog/${b._id}`} className="btn btn-sm btn-outline"><FiEdit2 /></Link>
                      <button onClick={() => handleDelete(b._id, b.title)} className="btn btn-sm" style={{ color: '#e74c3c', border: '1.5px solid #e74c3c', borderRadius: 8 }}>
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {blogs.length === 0 && (
                <tr><td colSpan={7} style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>No blog posts yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminBlogList;
