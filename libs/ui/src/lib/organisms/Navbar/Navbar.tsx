'use client';

import React, { useState } from 'react';
import styles from './Navbar.module.scss';
import Icon from '../../atoms/Icons/Icon';
import Link from 'next/link';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className={styles.navbar}>
      <nav className={styles.nav}>
        <div className={styles.logo}>BikeAPI</div>

        <div className={styles.desktopMenu}>
          <ul>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/login">Login</Link>
            </li>
            <li>
              <Link href="/register">Register</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
          </ul>
        </div>

        <button
          className={styles.hamburger}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <Icon name={isOpen ? 'X' : 'Menu'} size={24} />
        </button>
      </nav>

      {isOpen && (
        <div className={styles.mobileMenu}>
          <Link href="/" onClick={() => setIsOpen(false)}>
            Home
          </Link>
          <Link href="/login" onClick={() => setIsOpen(false)}>
            Login
          </Link>
          <Link href="/register" onClick={() => setIsOpen(false)}>
            Register
          </Link>
          <Link href="/about" onClick={() => setIsOpen(false)}>
            About
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
