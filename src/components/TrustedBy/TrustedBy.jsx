'use client';

import { motion } from 'framer-motion';
import styles from './TrustedBy.module.css';

const logos = [
  {
    name: 'SHELLS',
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" strokeDasharray="4 2" />
        <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      </svg>
    )
  },
  {
    name: 'SmartFinder',
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L4 5V11C4 16.5 7.5 20.2 12 22C16.5 20.2 20 16.5 20 11V5L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M9 11L11 13L15 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    name: 'Zoomerr',
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
        <path d="M13 7L9 13H12L11 17L15 11H12L13 7Z" fill="currentColor" />
      </svg>
    )
  },
  {
    name: 'ArtVenue',
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 19V5L11 11L17 5V19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="11" cy="15" r="2" fill="currentColor" />
      </svg>
    )
  },
  {
    name: 'kontrastr',
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="2" />
        <path d="M4 12H20" stroke="currentColor" strokeWidth="2" />
        <path d="M12 4V20" stroke="currentColor" strokeWidth="2" />
        <path d="M4 4L20 20" stroke="currentColor" strokeWidth="1" />
      </svg>
    )
  },
  {
    name: 'WAVESMARATHON',
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 12H5M7 8H9M11 5H13M15 9H17M19 13H21" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M3 15V17M7 15V19M11 13V18M15 14V17M19 16V18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  }
];

export default function TrustedBy() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <motion.div
          className={styles.inner}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.label}>Trusted By:</span>
          <div className={styles.logos}>
            {logos.map((logo, i) => (
              <motion.div
                key={logo.name}
                className={styles.logoItem}
                initial={{ opacity: 0, y: 5 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                {logo.svg}
                <span className={styles.logoName}>{logo.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
