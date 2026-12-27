import { useState } from 'react';
import './Navbar.css';

function MenuIcon({ isOpen }) {
  return (
    <span className={`menu-icon ${isOpen ? 'is-open' : ''}`} aria-hidden="true">
      <span />
      <span />
    </span>
  );
}

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="navbar-shell">
      <nav className="navbar" aria-label="Primary navigation">
        <a className="navbar-brand" href="#top" aria-label="Void home">
          <span className="brand-orbit" aria-hidden="true"><span /></span>
          <span className="brand-name">VOID<span>.</span></span>
        </a>

        <div id="primary-links" className={`navbar-links ${isMenuOpen ? 'is-open' : ''}`}>
          <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
          <a href="#explore" onClick={() => setIsMenuOpen(false)}>Explore</a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
          <a className="navbar-cta" href="#start" onClick={() => setIsMenuOpen(false)}>
            Start a project <span aria-hidden="true">↗</span>
          </a>
        </div>

        <button
          className="navbar-toggle"
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="primary-links"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          <MenuIcon isOpen={isMenuOpen} />
        </button>
      </nav>
    </header>
  );
}

export default Navbar;