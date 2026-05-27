'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Bell, Wallet2, RefreshCw, Grid } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  const { scrollY } = useScroll();
  const yParallaxCard1 = useTransform(scrollY, [0, 800], [0, -80]);
  const yParallaxCard2 = useTransform(scrollY, [0, 800], [0, 60]);

  return (
    <section className={styles.hero} id="hero">
      <div className={styles.bgGlow} />
      <div className={styles.bgGlow2} />

      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.textBlock}>
            <h1 className={styles.heading}>
              <span style={{ display: 'block', overflow: 'hidden' }}>
                <motion.span
                  style={{ display: 'block', paddingBottom: '0.1em', marginBottom: '-0.1em' }}
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 1, 0.5, 1] }}
                  className={styles.nowrap}
                >
                  The new foundation
                </motion.span>
              </span>
              <span style={{ display: 'block', overflow: 'hidden' }}>
                <motion.span
                  style={{ display: 'block', paddingBottom: '0.1em', marginBottom: '-0.1em' }}
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 1, 0.5, 1] }}
                >
                  of modern banking
                </motion.span>
              </span>
            </h1>
            <motion.p
              className={styles.subtext}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 0.7, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease: 'easeOut' }}
            >
              We drive innovation and growth, provide seamless customer experience and operational excellence
            </motion.p>

            <motion.div
              className={styles.actions}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
            >
              <a href="#contact" className={`btn btn-primary ${styles.btnExplore}`}>
                REQUEST DEMO
              </a>
              <a href="#contact" className={`btn btn-outline ${styles.btnContact}`}>
                CONTACT US
              </a>
            </motion.div>
          </div>

          <motion.div
            className={styles.imageBlock}
            initial={{ opacity: 0, x: 60, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.imageWrapper}>
              <div className={styles.backingGlowCircle} />

              <img
                src="/images/1.svg"
                alt="Banking client using modern N7 solution"
                className={styles.heroImage}
                loading="eager"
              />

              <div className={styles.krossCardFloat}>
                <motion.div
                  style={{ y: yParallaxCard1, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
                >
                  <motion.div
                    className={styles.krossCard}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    style={{ pointerEvents: 'auto' }}
                  >
                    <div className={styles.krossCardInner}>
                      <div className={styles.cardHeader}>
                        <div className={styles.avatarGroup}>
                          <div className={styles.avatar}>T</div>
                          <div>
                            <h4 className={styles.avatarName}>Toni Kross</h4>
                            <p className={styles.avatarGreeting}>Good Morning</p>
                          </div>
                        </div>
                        <Bell size={16} className={styles.bellIcon} />
                      </div>
                      <div className={styles.balanceSection}>
                        <p className={styles.balanceLabel}>Total balance</p>
                        <h3 className={styles.balanceAmount}>$42,295.00 USD</h3>
                      </div>
                      <div className={styles.cardActions}>
                        <div className={styles.actionItem}>
                          <div className={styles.actionIcon}><Wallet2 size={16} /></div>
                          <span>Fund Transfer</span>
                        </div>
                        <div className={styles.actionItem}>
                          <div className={styles.actionIcon}><RefreshCw size={16} /></div>
                          <span>Add Money</span>
                        </div>
                        <div className={styles.actionItem}>
                          <div className={styles.actionIcon}><Grid size={16} /></div>
                          <span>More</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </div>

              <div className={styles.activityCardFloat}>
                <motion.div
                  style={{ y: yParallaxCard2, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
                >
                  <motion.div
                    className={styles.activityCard}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.7 }}
                    style={{ pointerEvents: 'auto' }}
                  >
                    <div className={styles.activityCardInner}>
                      <h4 className={styles.activityTitle}>Recent activity</h4>
                      <div className={styles.activityTabs}>
                        <span>This Day</span>
                        <span className={styles.tabActive}>This Week</span>
                        <span>This Month</span>
                        <span>6 Month</span>
                      </div>
                      <div className={styles.activityItem}>
                        <div className={styles.purpleArrow}>
                          <ArrowUpRight size={16} />
                        </div>
                        <div className={styles.itemInfo}>
                          <p className={styles.itemName}>To Jin • Work</p>
                          <p className={styles.itemDate}>12 jun 2022</p>
                        </div>
                        <span className={styles.itemAmount}>-$59</span>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
