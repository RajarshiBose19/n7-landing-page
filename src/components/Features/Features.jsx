'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import styles from './Features.module.css';

const col1 = [
  'Customer-On Boarding',
  'Managing deposits and withdrawals',
  'Transaction management',
  'Interest Calculation',
  'Payments processing (cash, cheques, mandates, NEFT, RTGS etc)',
];

const col2 = [
  'CRM Activities',
  'Configuring New Banking Products',
  'Loan disbursal and Loan management',
  'Establishing criteria for minimum balances, interest rates, number of withdrawals allowed and so on.',
];

export default function Features() {
  return (
    <section className={styles.section} id="features">
      <div className={styles.container}>
        <div className={styles.content}>

          <motion.div
            className={styles.imageCol}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <div className={styles.laptopContainer}>
              <svg viewBox="0 0 792 462" className={styles.laptopSvg}>
                <defs>
                  <linearGradient id="laptopGradFeatures" x1="0" y1="0" x2="792" y2="462" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#00B4FD" />
                    <stop offset="1" stopColor="#003ACE" />
                  </linearGradient>
                  <clipPath id="screenClipFeatures">
                    <path d="M97.5178 12H693.652C702.359 12 709.418 19.0587 709.418 27.7661V415.992H81.7517V27.7661C81.7517 19.0587 88.8104 12 97.5178 12Z" />
                  </clipPath>
                </defs>

                <path
                  d="M69.7517 15.7661C69.7517 7.05875 76.8104 0 85.5178 0H705.652C714.359 0 721.418 7.05873 721.418 15.7661V431.992H69.7517V15.7661Z"
                  fill="#060913"
                />

                <image
                  href="/images/image%203.svg"
                  x="81.8"
                  y="12"
                  width="627.6"
                  height="404"
                  preserveAspectRatio="none"
                  clipPath="url(#screenClipFeatures)"
                />

                <path
                  d="M69.7517 15.7661C69.7517 7.05875 76.8104 0 85.5178 0H705.652C714.359 0 721.418 7.05873 721.418 15.7661V431.992H69.7517V15.7661Z"
                  stroke="url(#laptopGradFeatures)"
                  strokeWidth="1"
                  fill="none"
                />

                <path
                  d="M12.6128 437.247C12.6128 434.344 14.9657 431.992 17.8682 431.992H773.301C776.204 431.992 778.557 434.344 778.557 437.247V446.707C778.557 454.833 771.968 461.422 763.841 461.422H27.3278C19.2009 461.422 12.6128 454.833 12.6128 446.707V437.247Z"
                  stroke="url(#laptopGradFeatures)"
                  strokeWidth="1"
                  fill="none"
                />
              </svg>
              <div className={styles.glow} />
            </div>
          </motion.div>

          <motion.div
            className={styles.textCol}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <h2 className={styles.heading}>
              <span className={styles.nowrap}>Run a more efficient, flexible, and digitally</span><br />
              connected corebanking system
            </h2>

            <h4 className={styles.subtitle}>What you will get:</h4>

            <div className={styles.listGrid}>
              <ul className={styles.listCol}>
                {col1.map((item, index) => (
                  <li key={index} className={styles.listItem}>
                    <motion.div
                      className={styles.checkIcon}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        type: 'spring',
                        stiffness: 300,
                        damping: 15,
                        delay: index * 0.08
                      }}
                    >
                      <Check size={12} strokeWidth={3} />
                    </motion.div>
                    <span className={styles.itemText}>{item}</span>
                  </li>
                ))}
              </ul>

              <ul className={styles.listCol}>
                {col2.map((item, index) => (
                  <li key={index} className={styles.listItem}>
                    <motion.div
                      className={styles.checkIcon}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        type: 'spring',
                        stiffness: 300,
                        damping: 15,
                        delay: index * 0.08
                      }}
                    >
                      <Check size={12} strokeWidth={3} />
                    </motion.div>
                    <span className={styles.itemText}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
