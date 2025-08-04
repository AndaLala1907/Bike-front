'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AuthLayout, AuthForm, Input, Button } from '@bikeapi/ui';
import { registerUser } from '@bikeapi/api';
import { AxiosError } from 'axios';
import styles from '@bikeapi/ui/lib/templates/AuthForm/auth-form.module.scss';

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [weight, setWeight] = useState<number | ''>('');
  const [role, setRole] = useState('');

  const [error, setError] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      const { access_token } = await registerUser({
        name,
        email,
        password,
        weight: Number(weight),
        role: role || 'user',
      });

      localStorage.setItem('token', access_token);
      router.push('/');
    } catch (err) {
      if (err instanceof AxiosError && err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError('Registration failed');
      }
    }
  };

  return (
    <AuthLayout>
      <AuthForm
        title="Register"
        onSubmit={handleRegister}
        footerText={
          <>
            Already have an account? <a href="/login">Login</a>
          </>
        }
      >
        <Input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <Input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        <Input
          type="number"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(Number(e.target.value))}
          required
        />

        <select
          className={styles.selectCustom}
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="" disabled>
            Select role
          </option>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <Button type="submit">Register</Button>
      </AuthForm>
    </AuthLayout>
  );
}
