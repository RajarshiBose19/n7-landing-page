'use client';

import { motion } from 'framer-motion';
import { Users, HeartHandshake, Wallet, FileBarChart, BarChart3, Cloud } from 'lucide-react';
import styles from './Features.module.css';

const features = [
  {
    icon: <Users size={22} />,
    title: 'Customer On-Boarding',
    description: 'Streamlined customer onboarding process with KYC verification and document management.',
  },
  {
    icon: <HeartHandshake size={22} />,
    title: 'CRM Services',
    description: 'Comprehensive customer relationship management to drive engagement and retention.',
  },
  {
    icon: <Wallet size={22} />,
    title: 'Digital Lending',
    description: 'End-to-end digital lending solutions from application to disbursement and collections.',
  },
  {
    icon: <FileBarChart size={22} />,
    title: 'Loan Services',
    description: 'Complete loan lifecycle management including origination, servicing, and recovery.',
  },
  {
    icon: <BarChart3 size={22} />,
    title: 'Reporting',
    description: 'Advanced analytics and reporting tools for regulatory compliance and business intelligence.',
  },
  {
    icon: <Cloud size={22} />,
    title: 'Cloud Services',
    description: 'Scalable cloud infrastructure ensuring high availability, security, and performance.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Features() {
  return (
    <section className={styles.section} id="about">
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.label}>What we do</span>
          <h2 className={styles.heading}>
            Run a more efficient, flexible and digitally 
            connected core banking system
          </h2>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              className={styles.card}
              variants={itemVariants}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
            >
              <div className={styles.cardIcon}>{feature.icon}</div>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDesc}>{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
