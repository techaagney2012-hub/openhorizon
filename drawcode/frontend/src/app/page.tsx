'use client';

import { useState, useEffect } from 'react';
import MainLayout from '@/components/MainLayout';

export default function Home() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }

  return <MainLayout />;
}
