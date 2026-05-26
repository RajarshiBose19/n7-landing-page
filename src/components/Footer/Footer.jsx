'use client';

import { motion } from 'framer-motion';
import styles from './Footer.module.css';

const footerLinks = [
  {
    title: 'Leaders',
    links: ['About Us', 'Careers', 'Press', 'Blog', 'Contact'],
  },
  {
    title: 'Company Details',
    links: ['Our Story', 'Team', 'Partners', 'Investors', 'Terms'],
  },
  {
    title: 'IT Services',
    links: ['Cloud Computing', 'Cyber Security', 'Data Analytics', 'DevOps', 'Support'],
  },
  {
    title: 'Products',
    links: ['Core Banking', 'Digital Banking', 'Open Banking', 'Loan System', 'APIs'],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <motion.div
          className={styles.top}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.brand}>
            <div className={styles.logo}>N7</div>
          </div>

          <div className={styles.linksGrid}>
            {footerLinks.map((column) => (
              <div key={column.title} className={styles.linkColumn}>
                <h4 className={styles.columnTitle}>{column.title}</h4>
                <ul className={styles.linkList}>
                  {column.links.map((link) => (
                    <li key={link}>
                      <a href="#" className={styles.link}>{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} N7 Digital Solutions. All rights reserved.
          </p>
          <div className={styles.bottomLinks}>
            <a href="#" className={styles.bottomLink}>Privacy Policy</a>
            <a href="#" className={styles.bottomLink}>Terms of Service</a>
            <a href="#" className={styles.bottomLink}>Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
