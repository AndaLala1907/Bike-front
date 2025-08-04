import styles from './footer.module.scss';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <div className={styles.links}>
          <a href="/privacy">Privacy</a>
          <a href="/terms-condition">Terms & Condition</a>
          <a href="/terms-use">Terms of Use</a>
        </div>
        <div className={styles.copyright}>©2025 – BikeAPI</div>
      </div>
    </footer>
  );
};

export default Footer;
