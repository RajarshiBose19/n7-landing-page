'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import styles from './Blog.module.css';

const articles = [
  {
    id: 1,
    category: 'GETTING STARTED',
    title: 'How to transition from a traditional to a digital bank',
    author: 'David Grohl',
    date: '17/08/24',
    featured: true,
  },
  {
    id: 2,
    category: 'GETTING STARTED',
    title: 'How to transition from a traditional to a digital bank',
    author: 'David Grohl',
    date: '17/08/24',
    featured: false,
  },
  {
    id: 3,
    category: 'GETTING STARTED',
    title: 'How to transition from a traditional to a digital bank',
    author: 'David Grohl',
    date: '17/08/24',
    featured: false,
  },
  {
    id: 4,
    category: 'GETTING STARTED',
    title: 'How to transition from a traditional to a digital bank',
    author: 'David Grohl',
    date: '17/08/24',
    featured: false,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Blog() {
  const featured = articles.find((a) => a.featured);
  const rest = articles.filter((a) => !a.featured);

  return (
    <section className={styles.section} id="blog">
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <h2 className={styles.heading}>
              Get yourself up-to-speed on<br />
              all the things happening in<br />
              fintech
            </h2>
            <a href="#" className={`btn btn-outline btn-small ${styles.articlesBtn}`}>
              Articles
            </a>
          </div>

          {/* Featured card on the right of the heading */}
          <motion.article
            className={`${styles.card} ${styles.featuredTop}`}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ y: -6, transition: { duration: 0.25 } }}
          >
            <div className={styles.decorative}>
              <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
                <path d="M60 0L73.5 46.5L120 60L73.5 73.5L60 120L46.5 73.5L0 60L46.5 46.5L60 0Z" fill="rgba(96, 165, 250, 0.15)" />
              </svg>
            </div>
            <div className={styles.cardContent}>
              <span className={styles.category}>{featured.category}</span>
              <h3 className={styles.cardTitle}>{featured.title}</h3>
              <div className={styles.meta}>
                <span className={styles.author}>{featured.author}</span>
                <span className={styles.date}>{featured.date}</span>
              </div>
              <a href="#" className={styles.readMore}>
                READ MORE
                <ArrowRight size={14} />
              </a>
            </div>
          </motion.article>
        </motion.div>

        <motion.div
          className={styles.bottomGrid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {rest.map((article) => (
            <motion.article
              key={article.id}
              className={styles.card}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
            >
              <div className={styles.cardContent}>
                <span className={styles.category}>{article.category}</span>
                <h3 className={styles.cardTitle}>{article.title}</h3>
                <div className={styles.meta}>
                  <span className={styles.author}>{article.author}</span>
                  <span className={styles.date}>{article.date}</span>
                </div>
                <a href="#" className={styles.readMore}>
                  READ MORE
                  <ArrowRight size={14} />
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
