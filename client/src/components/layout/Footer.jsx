import { Link } from 'react-router-dom';
import { FiPhone, FiMail, FiMapPin, FiFacebook, FiYoutube, FiInstagram } from 'react-icons/fi';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="footer-top">
      <div className="container footer-grid">
        {/* Brand */}
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="footer-icon">☪</span>
            <span className="footer-name">BaitullahSafar</span>
          </div>
          <p>আপনার পবিত্র সফরের বিশ্বস্ত সঙ্গী। হজ্জ, উমরাহ ও ট্রাভেল সেবায় আমরা সর্বদা আপনার পাশে।</p>
          <div className="footer-socials">
            <a href="#" aria-label="Facebook"><FiFacebook /></a>
            <a href="#" aria-label="YouTube"><FiYoutube /></a>
            <a href="#" aria-label="Instagram"><FiInstagram /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4>Quick Links</h4>
          <ul>
            {[
              ['/', 'Home'], ['/hajj-package', 'Hajj Package'],
              ['/umrah-package', 'Umrah Package'], ['/china-visa', 'China Visa'],
              ['/air-ticket', 'Air Ticket'], ['/blog', 'Blog'],
            ].map(([to, label]) => (
              <li key={to}><Link to={to}>{label}</Link></li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4>Our Services</h4>
          <ul>
            <li><a href="#">Hajj Pre-Registration</a></li>
            <li><a href="#">Umrah Packages</a></li>
            <li><a href="#">China Visa Processing</a></li>
            <li><a href="#">Air Ticket Booking</a></li>
            <li><a href="#">Hotel Booking</a></li>
            <li><a href="#">Group Tours</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4>Contact Us</h4>
          <ul className="footer-contact">
            <li><FiMapPin /> Dhaka, Bangladesh</li>
            <li><a href="tel:+8801XXXXXXXXX"><FiPhone /> +880 1XXX-XXXXXX</a></li>
            <li><a href="mailto:info@baitullahsafar.com"><FiMail /> info@baitullahsafar.com</a></li>
          </ul>
        </div>
      </div>
    </div>
    <div className="footer-bottom">
      <div className="container">
        <p>© {new Date().getFullYear()} BaitullahSafar. All Rights Reserved.</p>
        <div className="footer-links">
          <Link to="/contact">Contact</Link>
          <span>|</span>
          <a href="#">Privacy Policy</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
