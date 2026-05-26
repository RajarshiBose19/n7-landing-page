'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import styles from './CloudBanking.module.css';

export default function CloudBanking() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <section className={styles.section} ref={sectionRef} id="products">
      <div className={styles.container}>
        {/* Top text + small dashboard */}
        <div className={styles.topContent}>
          <motion.div
            className={styles.textBlock}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <h2 className={styles.heading}>
              A complete cloud-based<br />
              core banking.
            </h2>
            <p className={styles.subtext}>
              Core Banking System with a comprehensive and robust platform. 
              Built to handle all your banking operations seamlessly.
            </p>
            <a href="#contact" className={styles.link}>
              Get in touch
              <ArrowUpRight size={16} />
            </a>
          </motion.div>

          <motion.div
            className={styles.smallDashboard}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <img
              src="/images/Frame 89.png"
              alt="AML Dashboard with charts and reports"
              loading="lazy"
            />
          </motion.div>
        </div>

        {/* Large centered MacBook dashboard */}
        <motion.div
          className={styles.laptopWrapper}
          style={{ y: imageY }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className={styles.laptopFrame}>
            <img
              src="/images/Group 146.png"
              alt="CB7 Weekly Sumup Dashboard showing cards, goals, transaction history, and outcome statistics"
              className={styles.laptopImage}
              loading="lazy"
            />
          </div>
          <div className={styles.laptopGlow} />
        </motion.div>
      </div>
    </section>
  );
}
