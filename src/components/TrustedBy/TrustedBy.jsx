'use client';

import { motion } from 'framer-motion';
import styles from './TrustedBy.module.css';

const logos = [
  { name: 'Stripe', svg: 'S' },
  { name: 'Plaid', svg: 'P' },
  { name: 'Visa', svg: 'V' },
  { name: 'MasterCard', svg: 'M' },
  { name: 'Square', svg: 'Sq' },
  { name: 'Paypal', svg: 'PP' },
];

export default function TrustedBy() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <motion.div
          className={styles.inner}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.label}>Trusted By</span>
          <div className={styles.logos}>
            {logos.map((logo, i) => (
              <motion.div
                key={logo.name}
                className={styles.logoItem}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <div className={styles.logoPlaceholder}>
                  <span>{logo.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
