'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import styles from './Solutions.module.css';

const solutions = [
  {
    id: 1,
    title: 'Core Banking CB7',
    description: 'CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations for your employees, improve risk management, increase productivity, and ensure full regulatory compliance.',
    icon: (
      <svg width="38" height="38" viewBox="730 860 42 47" fill="none">
        <defs>
          <linearGradient id="icon-grad-1" x1="740.049" y1="820.329" x2="786.44" y2="834.073" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#8B8B8B" />
          </linearGradient>
        </defs>
        <path d="M757.53 883.771C760.967 885.874 763.19 889.564 763.334 893.688L763.341 894.132C763.433 900.703 757.745 906.413 751.092 906.252L751.085 906.251C746.657 906.198 742.788 903.815 740.682 900.141C749.976 901.479 758.598 893.04 757.53 883.771ZM736.396 874.735C734.976 882.585 740.504 890.644 748.396 892.012L748.438 892.02H748.446C749.749 892.265 751.151 892.332 752.504 892.217C748.488 898.163 739.032 899.149 733.998 893.808L733.986 893.795L733.974 893.784L733.707 893.527C731.003 890.837 730.059 886.907 730.686 883.204C731.277 879.709 733.258 876.479 736.396 874.735ZM757.275 873.354C761.101 872.658 765.204 873.664 767.996 876.633L768.02 876.656C770.834 879.279 771.894 883.186 771.372 886.901C770.894 890.303 769.097 893.486 766.182 895.332C766.529 891.088 765.002 886.819 762.142 883.828C758.837 880.234 753.637 878.498 748.817 879.291C750.533 876.059 753.76 873.992 757.275 873.354ZM739.084 877.261C739.059 865.344 754.62 860.823 761.139 870.277C751.624 869.012 742.994 877.981 744.545 887.392C741.3 885.251 739.228 881.671 739.091 877.685L739.084 877.261Z" stroke="url(#icon-grad-1)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    id: 2,
    title: 'Digital Banking N7',
    description: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients',
    icon: (
      <svg width="38" height="38" viewBox="1074 868 38 39" fill="none">
        <defs>
          <linearGradient id="icon-grad-2" x1="1083.57" y1="828.415" x2="1125.37" y2="840.824" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#8B8B8B" />
          </linearGradient>
        </defs>
        <path d="M1077.76 869.766C1079.63 868.546 1082.11 868.525 1084.01 869.688L1084.19 869.805C1086.11 871.092 1086.99 873.17 1086.85 875.19C1086.72 876.97 1087.25 878.764 1088.55 880.06L1089.25 880.76C1091.56 883.075 1095.32 883.075 1097.63 880.76L1098.34 880.056C1099.5 878.889 1100.12 877.292 1100.06 875.653L1100.04 875.325C1099.88 873.628 1100.44 871.878 1101.74 870.582C1104.35 867.974 1108.78 868.304 1110.93 871.581C1112.19 873.504 1112.18 876.089 1110.9 878.004C1109.61 879.936 1107.53 880.822 1105.51 880.675C1103.73 880.546 1101.94 881.076 1100.64 882.372L1099.94 883.072C1097.63 885.388 1097.63 889.14 1099.94 891.456L1100.64 892.157C1101.86 893.372 1103.51 893.913 1105.18 893.87L1105.51 893.854C1107.51 893.709 1109.55 894.567 1110.84 896.438L1110.9 896.519C1112.18 898.431 1112.19 901.017 1110.94 902.944C1108.79 906.228 1104.35 906.561 1101.74 903.95H1101.74C1100.44 902.652 1099.88 900.904 1100.04 899.207C1100.2 897.455 1099.58 895.721 1098.33 894.477L1097.63 893.772C1095.31 891.457 1091.56 891.457 1089.25 893.772L1088.54 894.477C1087.3 895.721 1086.67 897.455 1086.84 899.207C1087 900.904 1086.43 902.652 1085.13 903.95C1082.52 906.562 1078.08 906.228 1075.94 902.944C1074.68 901.018 1074.7 898.432 1075.98 896.519L1075.98 896.518C1077.27 894.591 1079.34 893.709 1081.36 893.855C1083.14 893.984 1084.94 893.455 1086.23 892.159L1086.93 891.458C1089.18 889.215 1089.25 885.623 1087.14 883.295L1086.93 883.074L1086.23 882.368L1085.99 882.142C1084.85 881.121 1083.36 880.583 1081.83 880.642L1081.5 880.664C1079.8 880.259 1078.05 880.259 1076.76 878.961C1074.23 876.432 1074.46 872.186 1077.46 869.974L1077.76 869.766Z" stroke="url(#icon-grad-2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    id: 3,
    title: 'Open Banking',
    description: 'Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools, and introduce enhanced credit scoring.',
    icon: (
      <svg width="38" height="38" viewBox="730 1626 39 39" fill="none">
        <defs>
          <linearGradient id="icon-grad-3" x1="739.274" y1="1585.31" x2="782.074" y2="1598.01" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#8B8B8B" />
          </linearGradient>
        </defs>
        <path d="M749.378 1651.74H749.379C751.955 1651.74 754.557 1652.74 756.522 1654.7V1654.7L762.236 1660.42L758.424 1664.23L752.71 1658.52L752.532 1658.35C751.632 1657.53 750.517 1657.14 749.38 1657.13H749.377C748.238 1657.14 747.124 1657.53 746.224 1658.35L746.047 1658.52L740.332 1664.23L736.52 1660.42L742.234 1654.7V1654.7C744.199 1652.74 746.804 1651.74 749.378 1651.74ZM740.233 1638.42C742.2 1640.38 743.196 1642.98 743.192 1645.56V1645.56C743.196 1647.97 742.321 1650.41 740.591 1652.33L740.233 1652.7L734.52 1658.42L730.707 1654.6L736.422 1648.89C737.347 1647.96 737.797 1646.77 737.801 1645.56V1645.56C737.797 1644.34 737.347 1643.16 736.422 1642.23H736.421L730.707 1636.51L734.519 1632.7L740.233 1638.42ZM768.051 1636.51L762.337 1642.23C761.411 1643.15 760.962 1644.34 760.958 1645.56V1645.56C760.962 1646.77 761.411 1647.96 762.336 1648.89L768.051 1654.6L764.241 1658.41L758.526 1652.7L758.169 1652.32C756.439 1650.41 755.564 1647.97 755.567 1645.56V1645.56C755.564 1642.98 756.56 1640.38 758.526 1638.41L764.24 1632.7L768.051 1636.51ZM762.236 1630.7L756.522 1636.41C754.557 1638.38 751.955 1639.38 749.379 1639.37H749.378C746.965 1639.38 744.525 1638.5 742.61 1636.77L742.234 1636.41L736.52 1630.7L740.331 1626.89L746.045 1632.6V1632.6C746.974 1633.53 748.161 1633.98 749.375 1633.98H749.378C750.591 1633.98 751.779 1633.53 752.708 1632.6V1632.6L758.423 1626.89L762.236 1630.7Z" stroke="url(#icon-grad-3)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    id: 4,
    title: 'Loan Origination System',
    tag: 'NBFC',
    description: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients',
    icon: (
      <svg width="40" height="40" viewBox="1074 1247 40 40" fill="none">
        <defs>
          <linearGradient id="icon-grad-4" x1="1083.57" y1="1227.83" x2="1125.37" y2="1233.89" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#8B8B8B" />
          </linearGradient>
        </defs>
        <path d="M1092.5 1247.83C1092.37 1252.59 1090.37 1256.92 1087.23 1260.06L1087.23 1260.06C1084.09 1263.2 1079.77 1265.19 1075.01 1265.32V1260.16C1078.36 1260.03 1081.36 1258.63 1083.58 1256.41L1083.58 1256.41C1085.8 1254.19 1087.2 1251.19 1087.33 1247.83H1092.5Z" stroke="url(#icon-grad-4)" strokeWidth="1.5" />
        <path d="M1100.44 1247.83C1100.57 1251.19 1101.97 1254.18 1104.19 1256.41V1256.41C1106.41 1258.63 1109.41 1260.03 1112.76 1260.16V1265.32C1108 1265.19 1103.68 1263.2 1100.54 1260.06L1100.54 1260.06C1097.4 1256.92 1095.41 1252.6 1095.28 1247.83H1100.44Z" stroke="url(#icon-grad-4)" strokeWidth="1.5" />
        <path d="M1112.77 1273.27C1109.63 1273.39 1106.81 1274.62 1104.64 1276.59L1104.19 1277.02C1101.97 1279.24 1100.57 1282.24 1100.44 1285.59H1095.28C1095.41 1280.83 1097.4 1276.5 1100.54 1273.37L1100.54 1273.36C1103.68 1270.22 1108 1268.23 1112.77 1268.1V1273.27Z" stroke="url(#icon-grad-4)" strokeWidth="1.5" />
        <path d="M1075.01 1268.1C1079.77 1268.23 1084.09 1270.22 1087.23 1273.36L1087.23 1273.37C1090.37 1276.5 1092.36 1280.83 1092.5 1285.59H1087.33C1087.2 1282.24 1085.8 1279.24 1083.58 1277.02H1083.58C1081.36 1274.8 1078.36 1273.39 1075.01 1273.27V1268.1Z" stroke="url(#icon-grad-4)" strokeWidth="1.5" />
      </svg>
    )
  },
  {
    id: 5,
    title: 'Loan Management System',
    tag: 'NBFC',
    description: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients',
    icon: (
      <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
        <defs>
          <linearGradient id="icon-grad-5" x1="0" y1="0" x2="0" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#8B8B8B" />
          </linearGradient>
        </defs>
        <path d="M6 6C8 8 8 11 6 13" stroke="url(#icon-grad-5)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M18 6C16 8 16 11 18 13" stroke="url(#icon-grad-5)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M6 18C8 16 8 13 6 11" stroke="url(#icon-grad-5)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M18 18C16 16 16 13 18 11" stroke="url(#icon-grad-5)" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    )
  }
];

export default function Solutions() {
  return (
    <section className={styles.section} id="solutions">
      <div className={styles.container}>
        <div className={styles.gridContainer}>
          <div className={styles.leftCol}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
            >
              <h2 className={styles.heading}>
                All of our solutions are<br />
                tailor-made to your needs
              </h2>

              <div className={styles.actionBlock}>
                <a href="#contact" className={`btn btn-outline ${styles.demoBtn}`}>
                  REQUEST DEMO
                </a>
              </div>
            </motion.div>
          </div>

          <div className={styles.rightCol}>
            <motion.div
              className={styles.grid}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
            >
              {solutions.map((solution) => (
                <div key={solution.id} className={styles.card}>
                  {solution.id === 4 && <div className={styles.glow} />}
                  <div className={styles.cardHeader}>
                    <div className={styles.cardIcon}>{solution.icon}</div>
                    {solution.tag && <span className={styles.tag}>{solution.tag}</span>}
                  </div>
                  <h3 className={styles.cardTitle}>{solution.title}</h3>
                  <p className={styles.cardDescription}>{solution.description}</p>
                  <a href="#contact" className={styles.learnMore}>
                    LEARN MORE
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.arrow}>
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </a>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
