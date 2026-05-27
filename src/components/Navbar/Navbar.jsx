'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

const navLinks = [
  { label: 'SOLUTIONS', href: '#solutions', hasDropdown: true },
  { label: 'RESOURCES', href: '#blog', hasDropdown: true },
  { label: 'ABOUT US', href: '#about', hasDropdown: false },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <nav className={styles.navbar}>
      <motion.div
        className={styles.container}
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.1 }}
      >
        <motion.a
          href="#"
          className={styles.logo}
          aria-label="N7 Home"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <span className={styles.logoText}>N7</span>
        </motion.a>

        <ul className={styles.navLinks} onMouseLeave={() => setHoveredIndex(null)}>
          {navLinks.map((link, index) => (
            <motion.li
              key={link.label}
              className={styles.navItem}
              onMouseEnter={() => setHoveredIndex(index)}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 + index * 0.08 }}
            >
              <a href={link.href} className={styles.navLink}>
                {link.label}
                {link.hasDropdown && (
                  <svg width="12" height="6" viewBox="0 0 12 6" fill="none" className={styles.chevron}>
                    <path d="M1 1L6 5L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </a>
              <AnimatePresence>
                {hoveredIndex === index && (
                  <motion.div
                    layoutId="navHover"
                    className={styles.hoverBg}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </AnimatePresence>
            </motion.li>
          ))}
        </ul>

        <motion.div
          className={styles.navActions}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <a href="#contact" className={styles.demoBtn}>REQUEST DEMO</a>
        </motion.div>

        <button
          className={styles.menuToggle}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          id="menu-toggle"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </motion.div>

      <div className={`${styles.mobileMenu} ${mobileOpen ? styles.mobileMenuOpen : ''}`}>
        <ul className={styles.mobileNavLinks}>
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={styles.mobileNavLink}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className={styles.mobileDemoBtn} onClick={() => setMobileOpen(false)}>
          REQUEST DEMO
        </a>
      </div>
    </nav>
  );
}

