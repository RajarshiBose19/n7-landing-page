'use client';

import styles from './Marquee.module.css';

const items = [
  { text: 'N7', type: 'brand' },
  { text: '✦', type: 'star' },
  { text: 'Say', type: 'text' },
  { text: '👋', type: 'emoji' },
  { text: 'to the new way of banking', type: 'text' },
  { text: '✦', type: 'star' },
  { text: 'CB7', type: 'brand' },
  { text: '✦', type: 'star' },
  { text: 'Say', type: 'text' },
  { text: '👋', type: 'emoji' },
  { text: 'to the new way of banking', type: 'text' },
  { text: '✦', type: 'star' },
];

export default function Marquee() {
  return (
    <section className={styles.section}>
      <div className={styles.track}>
        <div className={styles.inner}>
          {[...items, ...items, ...items].map((item, i) => (
            <span
              key={i}
              className={`${styles.item} ${item.type === 'brand' ? styles.brand : ''} ${item.type === 'star' ? styles.star : ''}`}
            >
              {item.text}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
