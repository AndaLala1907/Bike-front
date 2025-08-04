'use client';

import styles from './NoDeviceSection.module.scss';
import { BikeIcon, SmartphoneIcon } from 'lucide-react';
import Button from '../../atoms/Buttons/Button';

const NoDeviceSection = () => {
  return (
    <section className={styles.wrapper}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <div className={styles.titleRow}>
            <h2>
              No bike or device <br /> connected?
            </h2>
            <div className={styles.circle}>
              <BikeIcon className={styles.icon} strokeWidth={2} />
              <span>+</span>
              <SmartphoneIcon className={styles.icon} strokeWidth={2} />
            </div>
          </div>

          <p>Add them now to start tracking your rides.</p>
          <p>
            Connect your bike and device to unlock powerful features like live
            tracking, journey analytics, calories burned, and a smart overview
            of all your rides — anytime, anywhere.
          </p>

          <div className={styles.buttons}>
            <Button variant="primary">Add Bike</Button>
            <Button variant="primary">Add Device</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NoDeviceSection;
