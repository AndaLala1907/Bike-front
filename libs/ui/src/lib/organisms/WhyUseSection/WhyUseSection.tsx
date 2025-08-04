import styles from './WhyUseSection.module.scss';
import Image from 'next/image';
import { LocateFixed, Activity, BarChart3, ShieldCheck } from 'lucide-react';

const benefits = [
  { text: 'Real time GPS tracking', icon: LocateFixed },
  { text: 'Device & distance calculation', icon: Activity },
  { text: 'Data-driven ride statistics', icon: BarChart3 },
  { text: 'Secure and private user data', icon: ShieldCheck },
];

export default function WhyBikeApiSection() {
  return (
    <section className={styles.whyBikeApi}>
      <div className={styles.textContent}>
        <h1>
          Why use <span>BikeAPI?</span>
        </h1>
        <ul>
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <li key={index}>
                <span className={styles.iconWrapper}>
                  <Icon className={styles.icon} />
                </span>
                <span className={styles.benefitText}>{benefit.text}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <div className={styles.imageContent}>
        <Image
          src="/assets/images/why-bike.png"
          alt="Why use BikeAPI illustration"
          width={500}
          height={400}
        />
      </div>
    </section>
  );
}
