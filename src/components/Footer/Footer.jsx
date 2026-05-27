'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer} id="about">
      <div className={styles.container}>
        <motion.div
          className={styles.mainLayout}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.leftCol}>
            <svg
              viewBox="0 0 440 233"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={styles.logoSvg}
            >
              <mask id="footerN7Mask" style={{ maskType: 'alpha' }} maskUnits="userSpaceOnUse" x="27" y="0" width="401" height="233">
                <path d="M27.4022 232.073V-0.000133192H63.9384L169.826 145.468C171.179 146.821 172.645 148.739 174.224 151.219C176.028 153.7 177.72 156.181 179.298 158.662C180.877 161.143 182.005 163.173 182.681 164.751H184.373C184.373 161.368 184.373 158.098 184.373 154.941C184.373 151.783 184.373 148.626 184.373 145.468V-0.000133192H220.909V232.073H185.726L78.4853 84.9128C76.681 82.2064 74.4257 78.8235 71.7193 74.7639C69.0129 70.4788 66.9831 67.2085 65.6299 64.9532H63.9384C63.9384 68.1107 63.9384 71.3809 63.9384 74.7639C63.9384 77.9213 63.9384 81.3043 63.9384 84.9128V232.073H27.4022ZM297.83 232.073C297.83 212 300.311 192.605 305.272 173.885C310.234 154.941 316.887 137.011 325.232 120.096C333.802 102.955 343.049 87.0554 352.972 72.3958C363.121 57.5106 373.158 44.2042 383.081 32.4765H262.647V-0.000133192H427.06V22.6659C419.166 32.1382 410.934 42.6255 402.364 54.1277C393.794 65.4043 385.562 77.4703 377.668 90.3256C369.775 103.181 362.67 116.487 356.355 130.245C350.266 144.002 345.417 158.098 341.808 172.532C338.2 186.741 336.396 201.062 336.396 215.496V232.073H297.83Z" fill="#D9D9D9" />
              </mask>
              <g mask="url(#footerN7Mask)">
                <rect x="-99.47" y="-9.98291" width="680.725" height="301.868" fill="#01B4FD" />
                <g filter="url(#footerN7Filter0)">
                  <circle cx="301.465" cy="179.508" r="125.72" fill="#013ACF" />
                </g>
                <g filter="url(#footerN7Filter1)" style={{ mixBlendMode: 'color-dodge' }}>
                  <circle cx="131.073" cy="173.016" r="63.7764" fill="#74F1AE" />
                </g>
              </g>
              <defs>
                <filter id="footerN7Filter0" x="75.7452" y="-46.2124" width="451.44" height="451.44" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                  <feFlood floodOpacity={0} result="BackgroundImageFix" />
                  <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                  <feGaussianBlur stdDeviation="50" result="effect1_foregroundBlur_40_4563" />
                </filter>
                <filter id="footerN7Filter1" x="-32.7033" y="9.23975" width="327.553" height="327.553" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                  <feFlood floodOpacity={0} result="BackgroundImageFix" />
                  <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                  <feGaussianBlur stdDeviation="50" result="effect1_foregroundBlur_40_4563" />
                </filter>
              </defs>
            </svg>
          </div>

          <div className={styles.rightCol}>
            <div className={styles.addressesRow}>
              <div className={styles.addressCol}>
                <h4 className={styles.addressTitle}>London</h4>
                <p className={styles.addressText}>
                  Linktia Infosystems Ltd – CB7,<br />
                  26 Main Road Sundridge,TN14 6EP,<br />
                  England, United Kingdom.
                </p>
              </div>

              <div className={styles.addressCol}>
                <h4 className={styles.addressTitle}>Dubai</h4>
                <p className={styles.addressText}>
                  Linktia Infosystems Ltd –<br />
                  CB7,Jumeirah Business, Center 5<br />
                  Cluster W, Jumeirah Lakes Towers,<br />
                  Dubai, United Arab Emirates
                </p>
              </div>

              <div className={styles.addressCol}>
                <h4 className={styles.addressTitle}>London</h4>
                <p className={styles.addressText}>
                  Linktia Infosystems Ltd –<br />
                  CB7,Nirmal, Anand Nagar,<br />
                  Suncity Road, Pune,<br />
                  Maharashtra, 411041, India
                </p>
              </div>
            </div>

            <div className={styles.linksRow}>
              <div className={styles.linkCol}>
                <h4 className={styles.menuTitle}>Solutions</h4>
                <ul className={styles.menuList}>
                  <li><a href="#solutions">Core Banking CB7 <ArrowRight size={14} className={styles.arrow} /></a></li>
                  <li><a href="#solutions">Digital Banking N7 <ArrowRight size={14} className={styles.arrow} /></a></li>
                  <li><a href="#solutions">Open Banking <ArrowRight size={14} className={styles.arrow} /></a></li>
                  <li><a href="#solutions">Loan Origination System <ArrowRight size={14} className={styles.arrow} /></a></li>
                  <li><a href="#solutions">Loan Management System <ArrowRight size={14} className={styles.arrow} /></a></li>
                  <li><a href="#solutions">Digital Transformation <ArrowRight size={14} className={styles.arrow} /></a></li>
                </ul>
              </div>

              <div className={styles.linkCol}>
                <h4 className={styles.menuTitle}>N7 Banking</h4>
                <ul className={styles.menuList}>
                  <li><a href="#about">About Us <ArrowRight size={14} className={styles.arrow} /></a></li>
                  <li><a href="#solutions">Solutions <ArrowRight size={14} className={styles.arrow} /></a></li>
                  <li><a href="#contact">Contact <ArrowRight size={14} className={styles.arrow} /></a></li>
                  <li><a href="#about">Company <ArrowRight size={14} className={styles.arrow} /></a></li>
                  <li><a href="#about">Careers <ArrowRight size={14} className={styles.arrow} /></a></li>
                  <li><a href="#blog">Insights <ArrowRight size={14} className={styles.arrow} /></a></li>
                  <li><a href="#about">Core Team <ArrowRight size={14} className={styles.arrow} /></a></li>
                  <li><a href="#about">Brand Center <ArrowRight size={14} className={styles.arrow} /></a></li>
                </ul>
              </div>

              <div className={styles.linkCol}>
                <h4 className={styles.menuTitle}>Our Socials</h4>
                <ul className={styles.menuList}>
                  <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowRight size={14} className={styles.arrow} /></a></li>
                  <li><a href="https://x.com" target="_blank" rel="noopener noreferrer">X <ArrowRight size={14} className={styles.arrow} /></a></li>
                </ul>
              </div>
            </div>

            <div className={styles.bottom}>
              <p className={styles.copyright}>
                Copyright © 2022 by Linktia Infosystems Limited — [CB7 and N7 as Commercial Brand] — [Registered under the Companies Act 2006 in England and Wales | Number of Incorporation 13100992]
              </p>
            </div>

          </div>
        </motion.div>
      </div>
    </footer>
  );
}
