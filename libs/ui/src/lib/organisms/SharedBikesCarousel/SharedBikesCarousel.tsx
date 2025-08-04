'use client';

import { useState, useEffect } from 'react';
import { getBikes } from '@bikeapi/api';
import styles from './SharedBikesCarousel.module.scss';
import BikeCard from '../../molecules/BikeCard/BikeCard';

type Bike = {
  _id: string;
  image?: string;
  model: string;
  brand: string;
  type?: string;
  kilometers?: number;
  status?: 'paired' | 'unpaired';
  colors?: string[];
};

const SharedBikesCarousel = () => {
  const [bikes, setBikes] = useState<Bike[]>([]);
  const [startIndex, setStartIndex] = useState(0);
  const [cardsPerPage, setCardsPerPage] = useState(3);

  useEffect(() => {
    const fetchBikes = async () => {
      try {
        const data = await getBikes('global');
        console.log(' BIKES:', data);
        setBikes(data);
      } catch (err) {
        console.error('Error fetching bikes:', err);
      }
    };

    fetchBikes();
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setCardsPerPage(window.innerWidth < 768 ? 1 : 3);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const pages = Math.ceil(bikes.length / cardsPerPage);

  const handleNext = () => {
    if (startIndex + cardsPerPage < bikes.length) {
      setStartIndex(startIndex + cardsPerPage);
    }
  };

  const handlePrev = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - cardsPerPage);
    }
  };

  const handleDotClick = (pageIndex: number) => {
    setStartIndex(pageIndex * cardsPerPage);
  };

  const visibleBikes = bikes.slice(startIndex, startIndex + cardsPerPage);

  return (
    <section className={styles.carouselSection}>
      <div className={styles.headerRow}>
        <h2 className={styles.title}>Shared bikes in your area</h2>
        <div className={styles.arrows}>
          <button onClick={handlePrev}>
            <img src="/assets/icons/back.png" alt="Previous" />
          </button>
          <button onClick={handleNext}>
            <img src="/assets/icons/next.png" alt="Next" />
          </button>
        </div>
      </div>

      <div className={styles.cardsContainer}>
        {visibleBikes.map((bike, index) => (
          <BikeCard
            key={bike._id}
            bike={{
              ...bike,
              type: bike.type || 'Unknown',
              image: index === 2 ? 'bike-3.png' : `bike-${(index % 4) + 1}.png`,
            }}
          />
        ))}
      </div>

      <div className={styles.pagination}>
        {[...Array(pages)].map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${
              startIndex / cardsPerPage === i ? styles.active : ''
            }`}
            onClick={() => handleDotClick(i)}
          />
        ))}
      </div>
    </section>
  );
};

export default SharedBikesCarousel;
