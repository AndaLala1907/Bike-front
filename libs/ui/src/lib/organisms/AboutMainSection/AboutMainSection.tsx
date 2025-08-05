'use client';

import React from 'react';
import styles from './AboutMainSection.module.scss';
import Image from 'next/image';

const AboutMainSection: React.FC = () => {
  return (
    <section className={styles.about}>
      <h2 className={styles.title}>About Us</h2>
      <p className={styles.paragraph}>
        BikeAPI is a smart biking platform dedicated to helping cyclists connect
        their rides, track stats, and understand their journey better.
      </p>

      <div className={styles.imageRow}>
        <Image
          src="/assets/images/about-img-1.jpg"
          alt="Cyclist ride"
          width={909}
          height={576}
          className={styles.image}
        />
        <Image
          src="/assets/images/about-img-2.jpg"
          alt="Connected device"
          width={373}
          height={576}
          className={styles.image}
        />
      </div>

      <div className={styles.textRow}>
        <p>
          With BikeAPI, you gain full insight into your cycling habits, routes,
          and performance metrics in real time.
        </p>
        <p>
          Whether you're a commuter or an athlete, our platform helps you get
          the most out of every ride — securely and efficiently.
        </p>
      </div>
    </section>
  );
};

export default AboutMainSection;
