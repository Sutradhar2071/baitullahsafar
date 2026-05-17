import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiUpload } from 'react-icons/fi';
import API from '../../utils/api';
import '../admin/AdminForm.css';

const AdminBlogForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    title: '', excerpt: '', content: '', category: 'general',
    author: 'BaitullahSafar Team', isPublished: false,
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      API.get('/blog/all').then(r => {
        const blog = r.data.data.find(b => b._id === id);
        if (blog) {
          setForm({
            title: blog.title, excerpt: blog.excerpt, content: blog.content,
            category: blog.category, author: blog.author, isPublished: blog.isPublished,
          });
          setPreview(blog.image);
        }
      });
    }
  }, [id]);

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (image) fd.append('image', image);

      if (isEdit) {
        await API.put(`/blog/${id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        toast.success('Blog updated!');
      } else {
        await API.post('/blog', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        toast.success('Blog created!');
      }
      navigate('/admin/blog');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error saving blog');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-list-header">
        <div>
          <h1 className="admin-page-title">{isEdit ? 'Edit Blog Post' : 'New Blog Post'}</h1>
        </div>
        <Link to="/admin/blog" className="btn btn-outline">← Back</Link>
      </div>

      <div className="admin-form-card" style={{ maxWidth: '100%' }}>
        <form onSubmit={handleSubmit}>
          {/* Image */}
          <div className="form-group">
            <label className="form-label">Featured Image</label>
            <div className="image-upload-area" onClick={() => document.getElementById('blogImg').click()}>
              {preview ? <img src={preview} alt="Preview" className="img-preview" /> : (
                <div className="upload-placeholder"><FiUpload size={28} /><p>Click to upload</p></div>
              )}
            </div>
            <input id="blogImg" type="file" accept="image/*" style={{ display: 'none' }}
              onChange={e => { setImage(e.target.files[0]); setPreview(URL.createObjectURL(e.target.files[0])); }} />
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Title *</label>
              <input name="title" className="form-control" value={form.title} onChange={handleChange} required placeholder="Blog post title" />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select name="category" className="form-control" value={form.category} onChange={handleChange}>
                <option value="general">General</option>
                <option value="hajj">Hajj</option>
                <option value="umrah">Umrah</option>
                <option value="visa">Visa</option>
                <option value="travel-tips">Travel Tips</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Author</label>
            <input name="author" className="form-control" value={form.author} onChange={handleChange} placeholder="Author name" />
          </div>

          <div className="form-group">
            <label className="form-label">Excerpt (Short Summary) *</label>
            <textarea name="excerpt" className="form-control" value={form.excerpt} onChange={handleChange} rows={3} required placeholder="Short summary shown in blog list..." />
          </div>

          <div className="form-group">
            <label className="form-label">Content *</label>
            <textarea name="content" className="form-control" value={form.content} onChange={handleChange} rows={12} required placeholder="Write the full blog content here... (HTML supported)" style={{ fontFamily: 'monospace', fontSize: '0.9rem' }} />
            <small style={{ color: 'var(--text-muted)', marginTop: 4, display: 'block' }}>You can use basic HTML tags for formatting: &lt;h2&gt;, &lt;p&gt;, &lt;ul&gt;, &lt;li&gt;, &lt;strong&gt;, etc.</small>
          </div>

          <div className="form-group checkbox-group">
            <label>
              <input type="checkbox" name="isPublished" checked={form.isPublished} onChange={handleChange} />
              <span>Publish immediately (uncheck to save as draft)</span>
            </label>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : (isEdit ? '💾 Update Post' : '✅ Create Post')}
            </button>
            <Link to="/admin/blog" className="btn btn-outline">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminBlogForm;
