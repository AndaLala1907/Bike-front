'use client';
import { ReactNode } from 'react';
import styles from './AuthLayout.module.scss';

type AuthLayoutProps = {
  children: ReactNode;
};

const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <div className={styles.authWrapper}>
      <div className={styles.overlay} />
      <div className={styles.content}>{children}</div>
    </div>
  );
};

export default AuthLayout;
