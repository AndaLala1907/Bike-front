'use client';

import React from 'react';
import styles from './AboutTestimonialsSection.module.scss';
import Typography from '../../atoms/Typography/Typography';
import Image from 'next/image';

const AboutTestimonialsSection: React.FC = () => {
  return (
    <section className={styles.wrapper}>
      <div className={styles.container}>
        <div className={styles.card}>
          <Typography variant="h2" className={styles.title}>
            <span>What our customers say</span>
          </Typography>
          <Typography variant="body-md" className={styles.description}>
            “Using BikeAPI has completely transformed how I track and manage my
            rides. I feel healthier, more organized, and more connected to my
            biking journey.”
          </Typography>
          <div className={styles.author}>
            <Image
              src="/assets/images/testimonial-user.png"
              alt="User"
              width={64}
              height={64}
              className={styles.avatar}
            />
            <div>
              <Typography variant="body-lg" className={styles.name}>
                Laura M.
              </Typography>
              <Typography variant="body-sm" className={styles.role}>
                Fitness Enthusiast
              </Typography>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTestimonialsSection;
