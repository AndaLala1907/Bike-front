import CountUp from 'react-countup';
import styles from './StatsSection.module.scss';

export const StatsSection = () => {
  return (
    <section className={styles.statsSection}>
      <div className={styles.stat}>
        <div className={styles.number}>
          <CountUp end={245} duration={2} />
        </div>
        <div className={styles.label}>Active Users</div>
      </div>
      <div className={styles.stat}>
        <div className={styles.number}>
          <CountUp end={837} duration={2.5} />
        </div>
        <div className={styles.label}>Bikes Tracked</div>
      </div>
      <div className={styles.stat}>
        <div className={styles.number}>
          <CountUp end={1248000} duration={3} separator="." />
        </div>
        <div className={styles.label}>Calories Burned</div>
      </div>
    </section>
  );
};

export default StatsSection;
