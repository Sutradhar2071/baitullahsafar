import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiEye, FiCalendar } from 'react-icons/fi';
import API from '../utils/api';
import './Blog.css';

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('');

  useEffect(() => {
    const q = category ? `?category=${category}` : '';
    API.get(`/blog${q}`)
      .then(r => setBlogs(r.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [category]);

  const categories = ['', 'hajj', 'umrah', 'visa', 'travel-tips', 'general'];
  const catLabels = { '': 'All', hajj: 'Hajj', umrah: 'Umrah', visa: 'Visa', 'travel-tips': 'Travel Tips', general: 'General' };

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <div style={{ fontSize: '3rem', marginBottom: 12 }}>📖</div>
          <h1>Blog & Updates</h1>
          <p>Travel tips, Hajj guides, Umrah advice and more</p>
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>›</span> <span>Blog</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Category Filter */}
          <div className="blog-filters">
            {categories.map(c => (
              <button key={c} onClick={() => setCategory(c)} className={`filter-btn ${category === c ? 'active' : ''}`}>
                {catLabels[c]}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="loader-wrapper"><div className="loader" /></div>
          ) : blogs.length > 0 ? (
            <div className="blog-grid">
              {blogs.map(blog => (
                <Link to={`/blog/${blog.slug}`} key={blog._id} className="blog-card">
                  <img src={blog.image} alt={blog.title} className="blog-img" loading="lazy" />
                  <div className="blog-body">
                    <div className="blog-meta">
                      <span className="card-tag">{blog.category}</span>
                      <span className="blog-views"><FiEye size={12} /> {blog.views}</span>
                    </div>
                    <h3 className="blog-title">{blog.title}</h3>
                    <p className="blog-excerpt">{blog.excerpt}</p>
                    <div className="blog-footer">
                      <span className="blog-author"><FiCalendar size={12} /> {new Date(blog.createdAt).toLocaleDateString('en-BD', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                      <span className="blog-read-more">Read More →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
              <p style={{ fontSize: '3rem', marginBottom: 16 }}>📝</p>
              <h3>No blog posts yet</h3>
              <p>Check back soon for travel tips and guides!</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Blog;
