import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FiTrash2, FiMail } from 'react-icons/fi';
import API from '../../utils/api';
import '../admin/AdminList.css';

const AdminContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  const fetch = () => {
    const q = filter ? `?status=${filter}` : '';
    API.get(`/contact${q}`)
      .then(r => setContacts(r.data.data))
      .catch(() => toast.error('Failed to load'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetch(); }, [filter]);

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/contact/${id}`, { status });
      fetch();
    } catch { toast.error('Update failed'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this inquiry?')) return;
    try {
      await API.delete(`/contact/${id}`);
      toast.success('Deleted');
      fetch();
    } catch { toast.error('Delete failed'); }
  };

  return (
    <div className="admin-page">
      <div className="admin-list-header">
        <div>
          <h1 className="admin-page-title">Customer Inquiries</h1>
          <p className="admin-page-sub">{contacts.length} total inquiries</p>
        </div>
        <select
          className="form-control"
          value={filter}
          onChange={e => setFilter(e.target.value)}
          style={{ width: 160 }}
        >
          <option value="">All</option>
          <option value="new">New</option>
          <option value="read">Read</option>
          <option value="replied">Replied</option>
        </select>
      </div>

      {loading ? (
        <div className="loader-wrapper"><div className="loader" /></div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone / Email</th>
                <th>Service</th>
                <th>Subject</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map(c => (
                <tr key={c._id}>
                  <td style={{ fontWeight: 600 }}>{c.name}</td>
                  <td>
                    <div>{c.phone}</div>
                    <small style={{ color: 'var(--text-muted)' }}>{c.email}</small>
                  </td>
                  <td><span className="badge badge-blue">{c.serviceType}</span></td>
                  <td>
                    <div style={{ maxWidth: 200 }}>
                      <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{c.subject}</div>
                      <small style={{ color: 'var(--text-muted)' }}>{c.message.slice(0, 60)}...</small>
                    </div>
                  </td>
                  <td>
                    <select
                      value={c.status}
                      onChange={e => updateStatus(c._id, e.target.value)}
                      className={`badge ${c.status === 'new' ? 'badge-red' : c.status === 'read' ? 'badge-yellow' : 'badge-green'}`}
                      style={{ cursor: 'pointer', border: 'none', fontSize: '0.75rem' }}
                    >
                      <option value="new">🔴 New</option>
                      <option value="read">🟡 Read</option>
                      <option value="replied">🟢 Replied</option>
                    </select>
                  </td>
                  <td style={{ fontSize: '0.82rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                    {new Date(c.createdAt).toLocaleDateString('en-BD')}
                  </td>
                  <td>
                    <div className="table-actions">
                      <a href={`mailto:${c.email}`} className="btn btn-sm btn-outline"><FiMail /></a>
                      <button onClick={() => handleDelete(c._id)} className="btn btn-sm" style={{ color: '#e74c3c', border: '1.5px solid #e74c3c', borderRadius: 8 }}>
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {contacts.length === 0 && (
                <tr><td colSpan={7} style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>No inquiries found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminContacts;
