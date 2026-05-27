'use client';

import { motion } from 'framer-motion';
import styles from './CloudBanking.module.css';

export default function CloudBanking() {
  return (
    <section className={styles.section} id="products">
      <div className={styles.watermark}>
        <svg viewBox="-139 2118 1097 412" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="watermarkGrad" x1="-138" y1="2300" x2="957" y2="2300" gradientUnits="userSpaceOnUse">
              <stop stopColor="#00B4FD" />
              <stop offset="1" stopColor="#003ACE" />
            </linearGradient>
          </defs>
          <path
            d="M53.1426 2527.63C13.0584 2527.63 -21.1086 2520.56 -49.3585 2506.44C-77.2266 2491.93 -98.6048 2469.6 -113.493 2439.44C-128.382 2409.28 -135.826 2370.92 -135.826 2324.34C-135.826 2255.63 -119.22 2204.66 -86.0069 2171.45C-52.4125 2137.85 -5.83846 2121.06 53.7153 2121.06C86.5462 2121.06 115.941 2126.59 141.901 2137.66C168.242 2148.73 188.856 2165.34 203.745 2187.48C219.015 2209.24 226.65 2237.11 226.65 2271.09H161.37C161.37 2250.09 156.98 2232.53 148.2 2218.4C139.419 2204.28 126.821 2193.59 110.406 2186.34C94.3721 2179.08 75.6662 2175.46 54.2879 2175.46C27.5651 2175.46 4.85066 2180.8 -13.8553 2191.49C-32.1795 2201.8 -46.1136 2217.45 -55.6574 2238.45C-64.8196 2259.44 -69.4006 2286.17 -69.4006 2318.62V2331.21C-69.4006 2363.66 -64.8196 2390.38 -55.6574 2411.38C-46.1136 2432.38 -32.1795 2448.03 -13.8553 2458.34C4.46892 2468.26 27.1833 2473.23 54.2879 2473.23C76.4297 2473.23 95.7083 2469.79 112.124 2462.92C128.539 2455.66 141.137 2444.98 149.917 2430.85C159.08 2416.73 163.661 2399.17 163.661 2378.17H226.65C226.65 2412.14 219.015 2440.2 203.745 2462.35C188.856 2484.49 168.242 2500.9 141.901 2511.59C115.941 2522.28 86.3553 2527.63 53.1426 2527.63ZM298.005 2520.75V2127.93H506.443C528.203 2127.93 547.291 2131.94 563.707 2139.95C580.122 2147.59 592.911 2158.66 602.073 2173.17C611.617 2187.67 616.389 2204.66 616.389 2224.13C616.389 2239.02 613.526 2252.57 607.799 2264.79C602.455 2277 594.82 2287.31 584.894 2295.71C575.35 2304.11 564.47 2310.41 552.254 2314.61V2316.9C566.379 2319.95 578.977 2325.68 590.048 2334.08C601.5 2342.09 610.472 2352.78 616.961 2366.14C623.833 2379.12 627.269 2394.78 627.269 2413.1C627.269 2437.91 621.733 2458.34 610.662 2474.37C599.973 2490.4 585.658 2502.24 567.715 2509.87C549.773 2517.13 529.349 2520.75 506.443 2520.75H298.005ZM362.14 2465.78H501.29C518.85 2465.78 533.166 2461.2 544.237 2452.04C555.69 2442.49 561.416 2427.22 561.416 2406.23C561.416 2393.63 558.935 2382.94 553.972 2374.16C549.391 2365 542.328 2358.13 532.785 2353.55C523.241 2348.58 511.215 2346.1 496.709 2346.1H362.14V2465.78ZM362.14 2292.27H491.555C503.771 2292.27 514.269 2289.98 523.05 2285.4C531.83 2280.82 538.511 2274.33 543.092 2265.93C548.055 2257.53 550.536 2248.18 550.536 2237.87C550.536 2219.17 545.382 2205.42 535.075 2196.64C525.149 2187.48 511.979 2182.9 495.563 2182.9H362.14V2292.27ZM737.299 2520.75C737.299 2486.78 741.498 2453.95 749.897 2422.26C758.296 2390.19 769.557 2359.84 783.682 2331.21C798.189 2302.2 813.841 2275.29 830.638 2250.47C847.817 2225.28 864.805 2202.75 881.602 2182.9H677.745V2127.93H956.044V2166.29C942.683 2182.33 928.749 2200.08 914.242 2219.55C899.736 2238.64 885.802 2259.06 872.44 2280.82C859.079 2302.58 847.054 2325.1 836.364 2348.39C826.057 2371.68 817.849 2395.54 811.741 2419.97C805.633 2444.02 802.579 2468.26 802.579 2492.7V2520.75H737.299Z"
            stroke="url(#watermarkGrad)"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <motion.div
            className={styles.textCol}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <h2 className={styles.heading}>
              <span className={styles.nowrap}>A complete cloud-based</span><br />
              core banking.
            </h2>
            <p className={styles.subtext}>
              Faster time to market with our cloud-based<br />
              core banking services
            </p>

            <div className={styles.actions}>
              <a href="#contact" className={`btn ${styles.demoBtn}`}>
                REQUEST DEMO
              </a>
              <a href="#contact" className={styles.learnMore}>
                LEARN MORE
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.arrow}>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
            </div>
          </motion.div>

          <motion.div
            className={styles.imageCol}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className={styles.laptopContainer}>
              <svg viewBox="870 2068 766 462" className={styles.laptopSvg}>
                <defs>
                  <linearGradient id="laptopGradCloud" x1="870" y1="2068" x2="1635" y2="2529" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#00B4FD" />
                    <stop offset="1" stopColor="#003ACE" />
                  </linearGradient>
                  <clipPath id="screenClipCloud">
                    <path d="M954.767 2080.69H1550.9C1559.32 2080.69 1566.14 2087.52 1566.14 2095.93V2483.63H939.525V2095.93C939.525 2087.52 946.349 2080.69 954.767 2080.69Z" />
                  </clipPath>
                </defs>

                <path
                  d="M942.767 2068.69H1562.9C1571.32 2068.69 1578.14 2075.52 1578.14 2083.93V2499.63H927.525V2083.93C927.525 2075.52 934.349 2068.69 942.767 2068.69Z"
                  fill="#060913"
                />

                <image
                  href="/images/image%203.svg"
                  x="939.5"
                  y="2080.7"
                  width="626.6"
                  height="402.9"
                  preserveAspectRatio="none"
                  clipPath="url(#screenClipCloud)"
                />

                <path
                  d="M942.767 2068.69H1562.9C1571.32 2068.69 1578.14 2075.52 1578.14 2083.93V2499.63H927.525V2083.93C927.525 2075.52 934.349 2068.69 942.767 2068.69Z"
                  stroke="url(#laptopGradCloud)"
                  strokeWidth="1"
                  fill="none"
                />

                <path
                  d="M875.117 2499.81H1630.55C1633.16 2499.81 1635.28 2501.93 1635.28 2504.54V2514.87C1635.28 2522.71 1628.93 2529.06 1621.09 2529.06H884.576C876.74 2529.06 870.387 2522.71 870.387 2514.87V2504.54C870.387 2501.93 872.505 2499.81 875.117 2499.81Z"
                  stroke="url(#laptopGradCloud)"
                  strokeWidth="1"
                  fill="none"
                />
              </svg>
              <div className={styles.glow} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
