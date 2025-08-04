'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AuthLayout, AuthForm, Input, Button } from '@bikeapi/ui';
import { loginUser } from '@bikeapi/api';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const { access_token } = await loginUser(email, password);
      console.log('Token:', access_token);
      localStorage.setItem('token', access_token);
      router.push('/');
    } catch (err) {
      console.error('Login error:', err);
      setError('Invalid email or password');
    }
  };

  return (
    <AuthLayout>
      <AuthForm
        title="Login"
        onSubmit={handleLogin}
        footerText={
          <>
            Don’t have an account? <a href="/register">Register</a>
          </>
        }
      >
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
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <Button type="submit">Login</Button>
      </AuthForm>
    </AuthLayout>
  );
}
