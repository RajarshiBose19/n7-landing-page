'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import styles from './CaseStudies.module.css';

const studies = [
  {
    id: 1,
    category: 'GETTING STARTED',
    title: 'How we help brand reach out to more people',
    brandName: 'Zoomerr',
    brandIcon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <path d="M13 7L9 13H12L11 17L15 11H12L13 7Z" fill="currentColor" />
      </svg>
    )
  },
  {
    id: 2,
    category: 'GETTING STARTED',
    title: 'Transforming traditional banking to digital-first',
    brandName: 'SmartFinder',
    brandIcon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2L4 5V11C4 16.5 7.5 20.2 12 22C16.5 20.2 20 16.5 20 11V5L12 2Z" />
      </svg>
    )
  },
  {
    id: 3,
    category: 'GETTING STARTED',
    title: 'Building seamless omnichannel experiences',
    brandName: 'ArtVenue',
    brandIcon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 19V5L11 11L17 5V19" />
      </svg>
    )
  }
];



export default function CaseStudies() {
  const [current, setCurrent] = useState(1);

  const next = () => setCurrent((prev) => (prev + 1) % studies.length);
  const prev = () => setCurrent((prev) => (prev - 1 + studies.length) % studies.length);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section className={styles.section} id="case-studies">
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

        <div className={styles.carouselContainer}>
          <div
            className={styles.carouselTrack}
            style={{
              transform: `translateX(calc(50% - var(--carousel-card-half) - ${current} * (var(--carousel-card-width) + var(--carousel-gap))))`
            }}
          >
            {studies.map((study, index) => {
              const isActive = index === current;
              return (
                <motion.div
                  key={study.id}
                  className={`${styles.card} ${isActive ? styles.activeCard : styles.inactiveCard}`}
                  animate={{ scale: isActive ? 1 : 0.88, opacity: isActive ? 1 : 0.25 }}
                  transition={{ duration: 0.4 }}
                  onMouseMove={handleMouseMove}
                >
                  <div className={styles.loopsGraphic}>
                    <img
                      src="/images/Placeholder.svg"
                      alt="Case Study Graphic"
                      className={styles.placeholderImg}
                      loading="lazy"
                    />
                  </div>

                  <div className={styles.cardContent}>
                    <span className={styles.category}>{study.category}</span>
                    <h3 className={styles.cardTitle}>{study.title}</h3>

                    <div className={styles.brandRow}>
                      {study.brandIcon}
                      <span className={styles.brandName}>{study.brandName}</span>
                    </div>

                    <a href="#case-studies" className={styles.readMore}>
                      READ MORE
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className={styles.controlsRow}>
          <div className={styles.navigation}>
            <button className={styles.navBtn} onClick={prev} aria-label="Previous study">
              <ArrowLeft size={20} strokeWidth={1.5} />
            </button>

            <div className={styles.dots}>
              {studies.map((_, i) => (
                <span
                  key={i}
                  className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
                  onClick={() => setCurrent(i)}
                />
              ))}
            </div>

            <button className={styles.navBtn} onClick={next} aria-label="Next study">
              <ArrowRight size={20} strokeWidth={1.5} />
            </button>
          </div>

          <a href="#case-studies" className={styles.viewAll}>
            VIEW ALL
            <ArrowRight size={14} />
          </a>
        </div>

      </div>
    </section>
  );
}
