'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      {/* Background glow effects */}
      <div className={styles.bgGlow} />
      <div className={styles.bgGlow2} />

      <div className={styles.container}>
        <div className={styles.content}>
          <motion.div
            className={styles.textBlock}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className={styles.heading}>
              The new foundation<br />
              of modern banking
            </h1>
            <p className={styles.subtext}>
              Future of Banking Products built with Focus to deliver ambient user experience 
              and a customer-centric approach. Discover.
            </p>

            <div className={styles.actions}>
              <a href="#solutions" className={`btn btn-primary ${styles.btnExplore}`}>
                Explore Core
              </a>
              <a href="#contact" className={`btn btn-outline ${styles.btnContact}`}>
                Contact Us
              </a>
              <a href="#about" className={styles.arrowLink}>
                <ArrowRight size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div
            className={styles.imageBlock}
            initial={{ opacity: 0, x: 60, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.imageWrapper}>
              <img
                src="/images/Rectangle.png"
                alt="Banking app interface showing a woman using mobile banking"
                className={styles.heroImage}
                loading="eager"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
