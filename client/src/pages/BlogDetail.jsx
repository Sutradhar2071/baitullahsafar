import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiCalendar, FiEye, FiUser } from 'react-icons/fi';
import API from '../utils/api';

const BlogDetail = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get(`/blog/${slug}`)
      .then(r => setBlog(r.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="loader-wrapper" style={{ minHeight: '60vh' }}><div className="loader" /></div>;
  if (!blog) return (
    <div style={{ textAlign: 'center', padding: '100px 20px' }}>
      <h2>Blog post not found</h2>
      <Link to="/blog" className="btn btn-primary" style={{ marginTop: 20 }}>← Back to Blog</Link>
    </div>
  );

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <span className="card-tag" style={{ marginBottom: 12, display: 'inline-block' }}>{blog.category}</span>
          <h1 style={{ maxWidth: 800, margin: '0 auto 12px' }}>{blog.title}</h1>
          <div style={{ display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap', opacity: 0.8, fontSize: '0.9rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><FiUser size={13} /> {blog.author}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><FiCalendar size={13} /> {new Date(blog.createdAt).toLocaleDateString('en-BD', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><FiEye size={13} /> {blog.views} views</span>
          </div>
          <div className="breadcrumb" style={{ marginTop: 14 }}>
            <Link to="/">Home</Link> <span>›</span> <Link to="/blog">Blog</Link> <span>›</span> <span>{blog.title}</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: 820 }}>
          <img src={blog.image} alt={blog.title} style={{ width: '100%', borderRadius: 'var(--radius-lg)', marginBottom: 36, maxHeight: 450, objectFit: 'cover' }} />
          <div
            className="blog-content"
            style={{ lineHeight: 1.9, fontSize: '1rem', color: 'var(--text)' }}
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />
          <div style={{ marginTop: 48, paddingTop: 24, borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <Link to="/blog" className="btn btn-outline">← Back to Blog</Link>
            <Link to="/contact" className="btn btn-primary">Contact Us for Details</Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogDetail;
