import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Printer, Menu, X } from 'lucide-react';
import { SITE_INFO } from '../../data/categoriesData';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container nav-wrapper">
        <Link to="/" className="brand-logo" onClick={closeMenu}>
          <span className="brand-icon">
            <Printer size={22} aria-hidden="true" />
          </span>
          <span>{SITE_INFO.name}</span>
        </Link>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav aria-label="Main Navigation">
          <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <li><NavLink to="/" end onClick={closeMenu}>Home</NavLink></li>
            <li><NavLink to="/canon-guides" onClick={closeMenu}>Canon Guides</NavLink></li>
            <li><NavLink to="/hp-guides" onClick={closeMenu}>HP Guides</NavLink></li>
            <li><NavLink to="/epson-guides" onClick={closeMenu}>Epson Guides</NavLink></li>
            <li><NavLink to="/troubleshooting" onClick={closeMenu}>Troubleshooting</NavLink></li>
            <li><NavLink to="/blog" onClick={closeMenu}>Blog</NavLink></li>
            <li><NavLink to="/about" onClick={closeMenu}>About</NavLink></li>
            <li><NavLink to="/contact" onClick={closeMenu}>Contact</NavLink></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
