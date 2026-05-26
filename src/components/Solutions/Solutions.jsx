'use client';

import { motion } from 'framer-motion';
import { Building2, Smartphone, Globe, FileText, Landmark } from 'lucide-react';
import styles from './Solutions.module.css';

const solutions = [
  {
    icon: <Building2 size={24} />,
    title: 'Core Banking CB7',
    description: 'A full range of capabilities to manage all your core banking operations efficiently and securely.',
  },
  {
    icon: <Smartphone size={24} />,
    title: 'Digital Banking N7',
    description: 'All things related to providing digital banking solutions that your customers will love.',
  },
  {
    icon: <Globe size={24} />,
    title: 'Open Banking',
    description: 'API-driven solutions to enable third-party developers to build applications and services.',
  },
  {
    icon: <FileText size={24} />,
    title: 'Loan Origination System',
    description: 'A full range of capabilities to manage loan origination, processing, and approval workflows.',
  },
  {
    icon: <Landmark size={24} />,
    title: 'Loan Management System',
    description: 'Full lifecycle loan management from origination and disbursement to repayment and closure.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Solutions() {
  return (
    <section className={styles.section} id="solutions">
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.headerText}>
            <h2 className={styles.heading}>
              All of our solutions are<br />
              tailor-made to your needs
            </h2>
          </div>
          <a href="#about" className={`btn btn-outline btn-small ${styles.aboutBtn}`}>
            About N7
          </a>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {solutions.map((solution) => (
            <motion.div
              key={solution.title}
              className={styles.card}
              variants={cardVariants}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
            >
              <div className={styles.cardIcon}>{solution.icon}</div>
              <h3 className={styles.cardTitle}>{solution.title}</h3>
              <p className={styles.cardDescription}>{solution.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
