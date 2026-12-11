import { Link } from 'react-router-dom';
import { SITE_INFO } from '../../data/categoriesData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h4>{SITE_INFO.name}</h4>
            <p style={{ fontSize: '0.9rem', color: '#94a3b8', marginBottom: '0.85rem' }}>
              An independent educational library helping home and office users understand printer
              setup, maintenance, and safe troubleshooting.
            </p>
            <p style={{ fontSize: '0.82rem', color: '#cbd5e1' }}>
              Disclaimer: Canon, HP, and Epson are registered trademarks of their respective owners.
              We have no affiliation with any printer manufacturer.
            </p>
          </div>

          <div className="footer-col">
            <h4>Printer Brands</h4>
            <ul>
              <li><Link to="/canon-guides">Canon Printer Guides</Link></li>
              <li><Link to="/hp-guides">HP Printer Guides</Link></li>
              <li><Link to="/epson-guides">Epson Printer Guides</Link></li>
              <li><Link to="/troubleshooting">Printer Troubleshooting</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Resources</h4>
            <ul>
              <li><Link to="/blog">Educational Blog</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Legal & Policies</h4>
            <ul>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions">Terms & Conditions</Link></li>
              <li><Link to="/disclaimer">Independence Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {SITE_INFO.name}. All rights reserved.</span>
          <span>Operated from {SITE_INFO.location} • Educational Content Only</span>
        </div>
      </div>
    </footer>
  );
}
