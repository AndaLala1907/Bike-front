'use client';

import { useState } from 'react';
import styles from './TestimonialsSection.module.scss';
import { testimonials } from './testimonialsData';

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const { name, role, image, quote } = testimonials[currentIndex];

  return (
    <section className={styles.testimonialsSection}>
      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.left}>
            <img
              src={`/assets/images/testimonials/${image}`}
              alt={name}
              className={styles.avatar}
            />
            <div className={styles.name}>{name}</div>
            <div className={styles.role}>{role}</div>
          </div>

          <div className={styles.right}>
            <p className={styles.quote}>{quote}</p>
          </div>
        </div>

        <div className={styles.controls}>
          <button onClick={handlePrev}>
            <img src="/assets/icons/back.png" alt="Previous" />
          </button>
          <button onClick={handleNext}>
            <img src="/assets/icons/next.png" alt="Next" />
          </button>
        </div>

        <div className={styles.dots}>
          {testimonials.map((_, index) => (
            <span
              key={index}
              className={`${styles.dot} ${
                currentIndex === index ? styles.active : ''
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
