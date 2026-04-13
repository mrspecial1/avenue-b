import { useState, useEffect } from 'react';
import { NAV_LINKS } from '../data/index.js';
import { colors } from '../styles/tokens.js';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on link click
  const handleLinkClick = () => setMenuOpen(false);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <a href="#hero" className={styles.logo} onClick={handleLinkClick}>
        <span className={styles.logoName}>Avenue B</span>
        <span className={styles.logoSub}>Design Build</span>
      </a>

      {/* Desktop links */}
      <div className={styles.links}>
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} className={styles.link}>
            {link.label}
          </a>
        ))}
        <a href="#contact" className={styles.ctaBtn}>
          Request Consultation
        </a>
      </div>

      {/* Mobile hamburger */}
      <button
        className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
      >
        <span />
        <span />
        <span />
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className={styles.mobileLink} onClick={handleLinkClick}>
              {link.label}
            </a>
          ))}
          <a href="#contact" className={styles.mobileCta} onClick={handleLinkClick}>
            Request Consultation
          </a>
        </div>
      )}
    </nav>
  );
}
