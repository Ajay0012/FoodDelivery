'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import Link from 'next/link';

interface Order {
  _id: string;
  status: string;
  totalAmount: number;
  restaurantId: string; // Assuming we get this to link to restaurant
  createdAt: string; // Date string
}

export default function OrderHistoryPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await api.get('/orders');
        setOrders(response.data);
      } catch (err: any) {
        setError(err.response?.data?.error || 'Failed to fetch order history.');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen">Loading order history...</div>;
  }

  if (error) {
    return <div className="flex justify-center items-center min-h-screen text-red-500">Error: {error}</div>;
  }

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-gray-600">
        <p className="text-xl mb-4">You haven't placed any orders yet.</p>
        <Link href="/restaurants" className="text-blue-600 hover:underline">
          Start ordering now!
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Order History</h1>

      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order._id} className="bg-white rounded-lg shadow-md p-6 flex justify-between items-center">
            <div>
              <h2 className="text-xl font-semibold">Order #{order._id}</h2>
              <p className="text-gray-600">Status: <span className="font-medium text-blue-600">{order.status}</span></p>
              <p className="text-gray-600">Total: <span className="font-medium">${order.totalAmount.toFixed(2)}</span></p>
              <p className="text-gray-600 text-sm">Ordered on: {new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
            <Link href={`/order-tracking/${order._id}`} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-opacity-50">
              Track Order
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

