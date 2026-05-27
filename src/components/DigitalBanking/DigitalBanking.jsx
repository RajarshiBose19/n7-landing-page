'use client';

import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import styles from './DigitalBanking.module.css';

function TiltPhone({ children, className }) {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const xSpring = useSpring(x, { damping: 30, stiffness: 90, mass: 0.8 });
  const ySpring = useSpring(y, { damping: 30, stiffness: 90, mass: 0.8 });

  const rotateX = useTransform(ySpring, [0, 1], [6, -6]);
  const rotateY = useTransform(xSpring, [0, 1], [-6, 6]);
  const translateX = useTransform(xSpring, [0, 1], [-8, 8]);
  const translateY = useTransform(ySpring, [0, 1], [-8, 8]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <div
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1000, overflow: 'visible', position: 'relative' }}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          x: translateX,
          y: translateY,
          transformStyle: 'preserve-3d',
          width: '100%',
          height: '100%',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export default function DigitalBanking() {
  return (
    <section className={styles.section} id="products">
      <img
        src="/images/Vector.svg"
        alt=""
        className={styles.leftPattern}
        loading="lazy"
      />

      <div className={styles.container}>
        <div className={styles.mainGrid}>
          <div className={styles.introCol}>
            <motion.div
              className={styles.introSticky}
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
                N7 helps your financial institution improve the client experience, automate and optimize procedures
              </p>

              <div className={styles.actions}>
                <a href="#contact" className={`btn btn-primary ${styles.demoBtn}`}>
                  REQUEST DEMO
                </a>
                <a href="#contact" className={styles.learnMore}>
                  LEARN MORE
                  <ArrowRight size={14} />
                </a>
              </div>
            </motion.div>
          </div>

          <div className={styles.rowsCol}>

            <motion.div
              className={styles.featureRow}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
            >
              <div className={styles.phoneSide}>
                <TiltPhone className={styles.phoneWrapper}>
                  <img
                    src="/images/N7.svg"
                    alt=""
                    className={styles.phoneWatermark}
                    loading="lazy"
                    style={{ transform: 'translate(-50%, -50%) translateZ(-40px)', transformStyle: 'preserve-3d' }}
                  />
                  <div className={styles.phoneGlow} style={{ transform: 'translate(-50%, -50%) translateZ(10px)' }} />
                  <img
                    src="/images/iPhone 13 Pro.svg"
                    alt="N7 Digital Banking Dashboard Mockup"
                    className={styles.phoneMockupImage}
                    loading="lazy"
                    style={{ transform: 'translateZ(40px)' }}
                  />
                </TiltPhone>
              </div>
              <div className={styles.textSide}>
                <h3 className={styles.rowHeading}>
                  Fully compliant with regulatory requirement
                </h3>
                <p className={styles.rowSubtext}>
                  The governance of risk management with regulations is achieved by our
                  risk management framework that is fully integrated to work with digital
                  bank's operational-risk protocols and procedures.
                </p>
                <ul className={styles.checklist}>
                  <li className={styles.checkItem}>
                    <motion.div
                      className={styles.checkCircle}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.1 }}
                    >
                      <Check size={12} strokeWidth={3} />
                    </motion.div>
                    <span>Pre-integrated Security System</span>
                  </li>
                  <li className={styles.checkItem}>
                    <motion.div
                      className={styles.checkCircle}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.18 }}
                    >
                      <Check size={12} strokeWidth={3} />
                    </motion.div>
                    <span>Fully Compliant With Regulatory Requirement</span>
                  </li>
                  <li className={styles.checkItem}>
                    <motion.div
                      className={styles.checkCircle}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.26 }}
                    >
                      <Check size={12} strokeWidth={3} />
                    </motion.div>
                    <span>Digitally Connected Core</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            <motion.div
              className={styles.featureRow}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
            >
              <div className={`${styles.textSide} ${styles.relative}`}>
                <img
                  src="/images/7.svg"
                  alt=""
                  className={styles.rowPattern7}
                  loading="lazy"
                />
                <h3 className={styles.rowHeading}>No legacy IT systems</h3>
                <p className={styles.rowSubtext}>
                  Our Digital Banking solution and multilayered approach help financial
                  institutions take advantage of digital transformation by ensuring customer
                  trust and regulatory compliance.
                </p>
                <ul className={styles.checklist}>
                  <li className={styles.checkItem}>
                    <motion.div
                      className={styles.checkCircle}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.1 }}
                    >
                      <Check size={12} strokeWidth={3} />
                    </motion.div>
                    <span>Adaptive & Intelligent API monetization</span>
                  </li>
                  <li className={styles.checkItem}>
                    <motion.div
                      className={styles.checkCircle}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.18 }}
                    >
                      <Check size={12} strokeWidth={3} />
                    </motion.div>
                    <span>Ambient User Experience</span>
                  </li>
                  <li className={styles.checkItem}>
                    <motion.div
                      className={styles.checkCircle}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.26 }}
                    >
                      <Check size={12} strokeWidth={3} />
                    </motion.div>
                    <span>Cloud-native With lower TCO</span>
                  </li>
                </ul>
              </div>
              <div className={styles.phoneSide}>
                <TiltPhone className={styles.phoneWrapper}>
                  <div className={styles.phoneGlow} style={{ transform: 'translate(-50%, -50%) translateZ(10px)' }} />
                  <img
                    src="/images/iPhone 13 Pro (1).svg"
                    alt="N7 Transactions Chart Mobile Screen"
                    className={styles.phoneMockupImage}
                    loading="lazy"
                    style={{ transform: 'translateZ(40px)' }}
                  />
                </TiltPhone>
              </div>
            </motion.div>

            <motion.div
              className={styles.featureRow}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
            >
              <div className={styles.phoneSide}>
                <TiltPhone className={styles.phoneWrapper}>
                  <div className={styles.phoneGlow} style={{ transform: 'translate(-50%, -50%) translateZ(10px)' }} />
                  <img
                    src="/images/iPhone 13 Pro (2).svg"
                    alt="N7 Profile Mobile Screen"
                    className={styles.phoneMockupImage}
                    loading="lazy"
                    style={{ transform: 'translateZ(40px)' }}
                  />
                </TiltPhone>
              </div>
              <div className={styles.textSide}>
                <h3 className={styles.rowHeading}>No traditional branches</h3>
                <p className={styles.rowSubtext}>
                  Our Digital Banking out-of-the-box helps you to accelerate innovation
                  while reducing risks and optimising operational costs for a seamless
                  branchless experience.’
                </p>
                <ul className={styles.checklist}>
                  <li className={styles.checkItem}>
                    <motion.div
                      className={styles.checkCircle}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.1 }}
                    >
                      <Check size={12} strokeWidth={3} />
                    </motion.div>
                    <span>Branchless & Paperless Banking</span>
                  </li>
                  <li className={styles.checkItem}>
                    <motion.div
                      className={styles.checkCircle}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.18 }}
                    >
                      <Check size={12} strokeWidth={3} />
                    </motion.div>
                    <span>Digital Transformation Capability</span>
                  </li>
                  <li className={styles.checkItem}>
                    <motion.div
                      className={styles.checkCircle}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.26 }}
                    >
                      <Check size={12} strokeWidth={3} />
                    </motion.div>
                    <span>Optimized, Adoptable and Scalable</span>
                  </li>
                </ul>
              </div>
            </motion.div>

          </div>
        </div>

        <motion.div
          className={styles.ctaCard}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.ctaContent}>
            <div className={styles.ctaTextBlock}>
              <h2 className={styles.ctaHeading}>
                Take the full advantage of<br />
                going paper-less now.
              </h2>
              <p className={styles.ctaSubtext}>
                N7 helps your financial institution improve the client experience,<br />
                automate and optimize procedures, simplify banking operations
              </p>
            </div>

            <div className={styles.ctaActions}>
              <a href="#contact" className={`btn btn-outline ${styles.btnContact}`}>
                CONTACT US
              </a>
              <a href="#contact" className={`btn btn-primary ${styles.btnDemoCard}`}>
                REQUEST DEMO
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
