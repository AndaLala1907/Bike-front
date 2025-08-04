import React, { JSX } from 'react';
import styles from './Typography.module.scss';
import clsx from 'clsx';

type Variant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'body-lg'
  | 'body-md'
  | 'body-sm'
  | 'gradient';

interface TypographyProps {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

const Typography: React.FC<TypographyProps> = ({
  children,
  variant = 'body-md',
  className,
  as: Component = 'p',
}) => {
  return (
    <Component className={clsx(styles.typography, styles[variant], className)}>
      {children}
    </Component>
  );
};
export default Typography;
