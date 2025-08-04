import Button from '../../atoms/Buttons/Button';
import styles from './HeroSection.module.scss';

const HeroSection = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <h1>
          <span>Track your ride.</span>
          <br />
          <span>Own your journey.</span>
        </h1>
        <p>+12.000 journeys completed so far</p>
        <Button className={styles.heroButton}>Get Started</Button>
      </div>
    </section>
  );
};

export default HeroSection;
