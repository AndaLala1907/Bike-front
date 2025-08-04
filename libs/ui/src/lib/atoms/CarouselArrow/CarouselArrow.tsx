'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import styles from './CarouselArrow.module.scss';

type CarouselArrowProps = {
  direction: 'left' | 'right';
  onClick: () => void;
  className?: string;
};

const CarouselArrow = ({
  direction,
  onClick,
  className = '',
}: CarouselArrowProps) => {
  const Icon = direction === 'left' ? ArrowLeft : ArrowRight;

  return (
    <button
      className={`${styles.arrow} ${styles[direction]} ${className}`}
      onClick={onClick}
      aria-label={`Scroll ${direction}`}
    >
      <Icon size={24} />
    </button>
  );
};

export default CarouselArrow;
