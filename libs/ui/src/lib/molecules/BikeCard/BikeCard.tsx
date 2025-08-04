'use client';

import styles from './BikeCard.module.scss';

type Bike = {
  image?: string;
  model: string;
  brand: string;
  type?: string;
  kilometers?: number;
  status?: 'paired' | 'unpaired';
  colors?: string[];
};

type BikeCardProps = {
  bike: Bike;
};

const BikeCard = ({ bike }: BikeCardProps) => {
  const {
    image = 'bike-placeholder.png',
    model,
    type = 'Unknown',
    brand,
    kilometers = 0,
    status = 'unpaired',
    colors = [],
  } = bike;

  return (
    <div className={styles.card}>
      <img
        src={`/assets/images/bikes/${image}`}
        alt={model}
        className={styles.image}
      />
      <div className={styles.info}>
        <h3>{model}</h3>
        <p>
          {brand} • {type}
        </p>
        <p className={styles.km}>+{kilometers.toLocaleString()} km</p>
        <span className={`${styles.status} ${styles[status]}`}>
          {status === 'paired' ? 'Paired' : 'Unpaired'}
        </span>
        <div className={styles.colors}>
          {colors.map((color, index) => (
            <span
              key={index}
              className={styles.colorDot}
              style={{ backgroundColor: color || '#ccc' }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BikeCard;
