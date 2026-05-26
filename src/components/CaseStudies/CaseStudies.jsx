'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './CaseStudies.module.css';

const studies = [
  {
    id: 1,
    title: 'How we help brand reach out to more people',
    description: 'A comprehensive case study on how N7 banking solutions helped a leading financial institution reach a wider audience.',
  },
  {
    id: 2,
    title: 'Transforming traditional banking to digital-first',
    description: 'How we helped a regional bank transition their core systems to cloud-based infrastructure.',
  },
  {
    id: 3,
    title: 'Building seamless omnichannel experiences',
    description: 'Creating unified banking experiences across mobile, web, and in-branch touchpoints.',
  },
];

export default function CaseStudies() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % studies.length);
  const prev = () => setCurrent((prev) => (prev - 1 + studies.length) % studies.length);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={styles.heading}>Our Case Studies</h2>
        </motion.div>

        <div className={styles.carousel}>
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className={styles.card}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
            >
              <div className={styles.cardDecor}>
                <svg width="160" height="160" viewBox="0 0 160 160" fill="none">
                  <path d="M80 0L98 62L160 80L98 98L80 160L62 98L0 80L62 62L80 0Z" fill="rgba(96, 165, 250, 0.12)" />
                </svg>
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{studies[current].title}</h3>
                <p className={styles.cardDesc}>{studies[current].description}</p>
                <a href="#" className={styles.downloadLink}>
                  <Download size={16} />
                  Download
                </a>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className={styles.controls}>
            <div className={styles.dots}>
              {studies.map((_, i) => (
                <button
                  key={i}
                  className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
                  onClick={() => setCurrent(i)}
                  aria-label={`Go to case study ${i + 1}`}
                />
              ))}
            </div>
            <div className={styles.arrows}>
              <button className={styles.arrowBtn} onClick={prev} aria-label="Previous">
                <ChevronLeft size={20} />
              </button>
              <button className={styles.arrowBtn} onClick={next} aria-label="Next">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
