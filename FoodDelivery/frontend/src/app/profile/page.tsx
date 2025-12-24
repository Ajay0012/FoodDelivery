'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';

interface UserProfile {
  name: string;
  email: string;
  role: string;
}

export default function ProfilePage() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // Assuming an endpoint like /auth/me or /users/profile exists to fetch current user's data
        const response = await api.get('/auth/me'); // Adjust endpoint as per backend-A implementation
        setUser(response.data);
      } catch (err: any) {
        setError(err.response?.data?.error || 'Failed to fetch user profile.');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen">Loading profile...</div>;
  }

  if (error) {
    return <div className="flex justify-center items-center min-h-screen text-red-500">Error: {error}</div>;
  }

  if (!user) {
    return <div className="flex justify-center items-center min-h-screen">User profile not found.</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Your Profile</h1>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="mb-4">
          <p className="text-gray-600 text-sm font-bold">Name:</p>
          <p className="text-lg font-semibold">{user.name}</p>
        </div>
        <div className="mb-4">
          <p className="text-gray-600 text-sm font-bold">Email:</p>
          <p className="text-lg font-semibold">{user.email}</p>
        </div>
        <div className="mb-4">
          <p className="text-gray-600 text-sm font-bold">Role:</p>
          <p className="text-lg font-semibold">{user.role}</p>
        </div>
        {/* Add more profile details or an edit profile button here */}
      </div>
    </div>
  );
}

