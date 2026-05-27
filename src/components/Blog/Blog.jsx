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
];



export default function Blog() {
  const featured = articles.find((a) => a.featured);
  const rest = articles.filter((a) => !a.featured);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section className={styles.section} id="blog">
      <div className={styles.container}>
        <div className={styles.layout}>

          <div className={styles.leftCol}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
            >
              <h2 className={styles.heading}>
                Get yourself up-to-speed on<br />
                all the things happening in<br />
                fintech
              </h2>
              <div className={styles.insightsBtnContainer}>
                <a href="#blog" className={`btn btn-outline ${styles.insightsBtn}`}>
                  INSIGHTS
                </a>
              </div>
            </motion.div>
          </div>

          <div className={styles.rightCol}>
            <div className={styles.grid}>

              {featured && (
                <motion.article
                  className={styles.featuredCard}
                  whileHover={{ y: -4, transition: { duration: 0.25 } }}
                  onMouseMove={handleMouseMove}
                >
                  <div className={styles.loopsGraphic}>
                    <img
                      src="/images/Placeholder.svg"
                      alt="Fintech Insight Graphic"
                      className={styles.placeholderImg}
                      loading="lazy"
                    />
                  </div>

                  <div className={styles.cardContent}>
                    <span className={styles.category}>{featured.category}</span>
                    <h3 className={styles.cardTitle}>{featured.title}</h3>
                    <div className={styles.meta}>
                      <span className={styles.author}>{featured.author}</span>
                      <span className={styles.date}>{featured.date}</span>
                    </div>
                    <a href="#blog" className={styles.readMore}>
                      READ MORE
                    </a>
                  </div>
                </motion.article>
              )}

              {rest.map((article) => (
                <motion.article
                  key={article.id}
                  className={styles.card}
                  whileHover={{ y: -4, transition: { duration: 0.25 } }}
                  onMouseMove={handleMouseMove}
                >
                  <div className={styles.cardContent}>
                    <span className={styles.category}>{article.category}</span>
                    <h3 className={styles.cardTitle}>{article.title}</h3>
                    <div className={styles.meta}>
                      <span className={styles.author}>{article.author}</span>
                      <span className={styles.date}>{article.date}</span>
                    </div>
                    <a href="#blog" className={styles.readMore}>
                      READ MORE
                    </a>
                  </div>
                </motion.article>
              ))}

            </div>

            <div className={styles.footerLinkContainer}>
              <a href="#blog" className={styles.readAll}>
                READ ALL INSIGHTS
                <ArrowRight size={14} />
              </a>
            </div>

          </div>

        </div>
        <div className={styles.glow} />
      </div>
    </section>
  );
}
