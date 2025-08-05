'use client';

import React from 'react';
import styles from './AboutAdvantagesSection.module.scss';
import { Activity, Map, ShieldCheck } from 'lucide-react';

const advantages = [
  {
    icon: <Activity size={28} />,
    title: 'Performance Insights',
    text: 'Track calories, distance, and speed with real-time precision to improve your rides.',
  },
  {
    icon: <Map size={28} />,
    title: 'Smart Routes',
    text: 'Visualize your paths, avoid rough roads, and discover optimal cycling routes.',
  },
  {
    icon: <ShieldCheck size={28} />,
    title: 'Secure Data',
    text: 'Your journeys and personal metrics are protected with secure cloud storage.',
  },
];

const AboutAdvantagesSection: React.FC = () => {
  return (
    <section className={styles.advantages}>
      <h2 className={styles.title}>Why Choose BikeAPI?</h2>

      <div className={styles.cards}>
        {advantages.map((item, index) => (
          <div className={styles.card} key={index}>
            <div className={styles.iconWrapper}>{item.icon}</div>
            <h3 className={styles.cardTitle}>{item.title}</h3>
            <p className={styles.cardText}>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutAdvantagesSection;
