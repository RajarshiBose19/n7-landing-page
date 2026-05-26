'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import styles from './DigitalBanking.module.css';

const features = [
  'Fully customizable self-service',
  'Full Payment with Diagnostics',
  'A Customer 360 Engagement',
  'Compliant & Regulatory Support',
];

const benefits = [
  'Full Digital Banking out of Box',
  'API Driven Architecture',
  'Extensible & Modular Design',
  'Real-time Transaction Processing',
  'Advanced Fraud Detection',
  'Omnichannel Experience',
];

export default function DigitalBanking() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Top section - intro + phone mockups */}
        <div className={styles.topGrid}>
          <motion.div
            className={styles.introBlock}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <h2 className={styles.heading}>
              Digital banking<br />
              out-of-the-box
            </h2>
            <p className={styles.subtext}>
              Ready-to-deploy digital banking platform providing comprehensive financial services 
              through intuitive mobile and web interfaces.
            </p>
            <a href="#contact" className={`btn btn-primary ${styles.learnBtn}`}>
              Learn More
            </a>
          </motion.div>

          <motion.div
            className={styles.phoneMockups}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className={styles.phoneGroup}>
              <div className={styles.phoneMain}>
                <img
                  src="/images/Transaction.png"
                  alt="N7 Digital Banking app - Transaction history with monthly chart"
                  loading="lazy"
                />
              </div>

              {/* Balance card overlay */}
              <div className={styles.balanceCard}>
                <div className={styles.balanceAmount}>$8,295.00 USD</div>
                <div className={styles.balanceMeta}>
                  <span>Income <strong>$453.00</strong></span>
                  <span>Spend <strong>$453.00</strong></span>
                </div>
              </div>
            </div>

            <div className={styles.featureList}>
              {features.map((feature, i) => (
                <motion.div
                  key={feature}
                  className={styles.featureItem}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                >
                  <Check size={16} className={styles.checkIcon} />
                  <span>{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Impact IT services section */}
        <div className={styles.impactSection}>
          <motion.div
            className={styles.impactHeader}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <span className={styles.label}>N7 Impact IT services</span>
          </motion.div>

          <div className={styles.impactGrid}>
            <motion.div
              className={styles.impactContent}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
            >
              <div className={styles.benefitsGrid}>
                {benefits.map((benefit, i) => (
                  <motion.div
                    key={benefit}
                    className={styles.benefitItem}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                  >
                    <div className={styles.benefitIcon}>
                      <Check size={14} />
                    </div>
                    <span>{benefit}</span>
                  </motion.div>
                ))}
              </div>

              <div className={styles.additionalBlock}>
                <h3 className={styles.additionalTitle}>Key additional benefits</h3>
                <p className={styles.additionalText}>
                  Our Digital Banking platform comes with built-in compliance, 
                  advanced analytics, and seamless third-party integration capabilities.
                </p>
              </div>
            </motion.div>

            <motion.div
              className={styles.impactPhones}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className={styles.impactPhoneStack}>
                <img
                  src="/images/iPhone 13 Pro.png"
                  alt="N7 Banking app home screen"
                  className={styles.impactPhoneImg}
                  loading="lazy"
                />
                <img
                  src="/images/iPhone 13 Pro-2.png"
                  alt="N7 Banking app profile screen"
                  className={styles.impactPhoneImgBack}
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
