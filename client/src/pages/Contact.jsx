import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMapPin, FiPhone, FiMail, FiSend } from 'react-icons/fi';
import toast from 'react-hot-toast';
import API from '../utils/api';
import './Contact.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '', serviceType: 'general' });
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post('/contact', form);
      toast.success('Message sent successfully! We\'ll get back to you soon.');
      setForm({ name: '', email: '', phone: '', subject: '', message: '', serviceType: 'general' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <div style={{ fontSize: '3rem', marginBottom: 12 }}>📞</div>
          <h1>Contact Us</h1>
          <p>Get in touch — we're here to help with your journey</p>
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>›</span> <span>Contact Us</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Info */}
            <div>
              <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--primary)', marginBottom: 20 }}>Get In Touch</h2>
              <p style={{ color: 'var(--text-light)', marginBottom: 30, lineHeight: 1.8 }}>
                Have questions about our packages? Want to book your Hajj or Umrah journey? 
                Reach out to us and our expert team will assist you.
              </p>
              <div className="contact-info-list">
                {[
                  { icon: <FiMapPin />, label: 'Address', value: 'Dhaka, Bangladesh' },
                  { icon: <FiPhone />, label: 'Phone', value: '+880 1XXX-XXXXXX' },
                  { icon: <FiMail />, label: 'Email', value: 'info@baitullahsafar.com' },
                ].map(c => (
                  <div key={c.label} className="contact-info-item">
                    <div className="contact-info-icon">{c.icon}</div>
                    <div>
                      <div className="contact-info-label">{c.label}</div>
                      <div className="contact-info-value">{c.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="contact-form-card">
              <h3>Send a Message</h3>
              <form onSubmit={handleSubmit}>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input name="name" value={form.name} onChange={handleChange} className="form-control" placeholder="Your name" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone *</label>
                    <input name="phone" value={form.phone} onChange={handleChange} className="form-control" placeholder="+880..." required />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Email *</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} className="form-control" placeholder="your@email.com" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Service Type</label>
                  <select name="serviceType" value={form.serviceType} onChange={handleChange} className="form-control">
                    <option value="general">General Inquiry</option>
                    <option value="hajj">Hajj Package</option>
                    <option value="umrah">Umrah Package</option>
                    <option value="china-visa">China Visa</option>
                    <option value="air-ticket">Air Ticket</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Subject *</label>
                  <input name="subject" value={form.subject} onChange={handleChange} className="form-control" placeholder="How can we help?" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Message *</label>
                  <textarea name="message" value={form.message} onChange={handleChange} className="form-control" rows={5} placeholder="Write your message..." required />
                </div>
                <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
                  {loading ? 'Sending...' : <><FiSend /> Send Message</>}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
