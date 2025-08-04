import React from 'react';
import { Navbar, Footer } from '@bikeapi/ui';
import '@bikeapi/ui';

export const metadata = {
  title: 'BikeAPI',
  description: 'Discover your ride. Own your journey.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
