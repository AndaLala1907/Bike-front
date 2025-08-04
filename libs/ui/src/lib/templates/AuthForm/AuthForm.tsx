'use client';

import React from 'react';
import styles from './auth-form.module.scss';

type AuthFormProps = {
  title: string;
  children: React.ReactNode;
  footerText?: React.ReactNode;
  onSubmit?: (e: React.FormEvent) => void;
};

const AuthForm: React.FC<AuthFormProps> = ({
  title,
  children,
  footerText,
  onSubmit,
}) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.layerOne}>
        <div className={styles.layerTwo}>
          <h1 className={styles.title}>{title}</h1>
          <form className={styles.form} onSubmit={onSubmit}>
            {children}
          </form>
          {footerText && <div className={styles.footer}>{footerText}</div>}
        </div>
      </div>
    </div>
  );
};

export default AuthForm;
