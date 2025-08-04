'use client';

import styles from './TrustedPartners.module.scss';

const logos = [
  '/assets/images/partners/logo1.png',
  '/assets/images/partners/logo2.png',
  '/assets/images/partners/logo3.png',
  '/assets/images/partners/logo4.png',
  '/assets/images/partners/logo5.png',
];

export default function TrustedPartners() {
  const repeatedLogos = [...logos, ...logos];

  return (
    <section className={styles.trustedSection}>
      <h2 className={styles.title}>Trusted by worldwide</h2>
      <div className={styles.carouselWrapper}>
        <div className={styles.carouselTrack}>
          {repeatedLogos.map((logo, index) => (
            <img
              key={index}
              src={logo}
              alt={`Partner ${index + 1}`}
              className={styles.logo}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
