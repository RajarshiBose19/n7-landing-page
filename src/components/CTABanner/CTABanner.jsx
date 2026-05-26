'use client';

import { motion } from 'framer-motion';
import styles from './CTABanner.module.css';

export default function CTABanner({ variant = 'dark' }) {
  const isDark = variant === 'dark';
  const isBlue = variant === 'blue';

  return (
    <section
      className={`${styles.section} ${isBlue ? styles.blue : ''}`}
      id="contact"
    >
      <div className={styles.container}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.textBlock}>
            <h2 className={styles.heading}>
              Take the full advantage of<br />
              going paper-less now.
            </h2>
            <p className={styles.subtext}>
              N7 helps you and your team collaborate seamlessly to empower your banking operations 
              with digital-first solutions and paperless workflows.
            </p>
          </div>

          <div className={styles.actions}>
            <a href="#contact" className={`btn ${isDark ? 'btn-primary' : 'btn-outline-dark'} ${styles.ctaBtn}`}>
              Contact Us
            </a>
            <a href="#" className={`btn ${isDark ? 'btn-outline' : 'btn-outline-dark'} ${styles.ctaBtn}`}>
              Report Sales
            </a>
          </div>
        </motion.div>

        {isDark && <div className={styles.watermark}>N7</div>}
      </div>

      {isBlue && <div className={styles.blueBg} />}
    </section>
  );
}
