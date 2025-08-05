'use client';

import React from 'react';
import styles from './AboutHeroSection.module.scss';

const AboutHeroSection: React.FC = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <h1 className={styles.title}>Why BikeAPI?</h1>
        <p className={styles.subtitle}>
          We believe cycling should be smart, connected and trackable. Discover
          how BikeAPI is transforming the ride.
        </p>
        <span className={styles.brand}>BikeAPI</span>
      </div>
    </section>
  );
};

export default AboutHeroSection;
