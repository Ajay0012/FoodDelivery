'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      router.push('/restaurants');
    } else {
      router.push('/login');
    }
  }, [router]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24">
      <p>Loading...</p>
    </div>
  );
}

