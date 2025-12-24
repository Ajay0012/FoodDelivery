'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { io, Socket } from 'socket.io-client';
import api from '@/lib/api';
import Link from 'next/link';

interface Order {
  _id: string;
  status: string;
  etaMinutes: number;
  deliveryAddress: string;
  items: Array<{ name: string; quantity: number; price: number }>;
  totalAmount: number;
  restaurantId: string;
}

export default function OrderTrackingPage() {
  const { id } = useParams();
  const orderId = Array.isArray(id) ? id[0] : id;
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    if (!orderId) return;

    const fetchOrder = async () => {
      try {
        const response = await api.get(`/orders/${orderId}`);
        setOrder(response.data);
      } catch (err: any) {
        setError(err.response?.data?.error || 'Failed to fetch order details.');
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();

    const socketIo = io(process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000');
    setSocket(socketIo);

    socketIo.on('connect', () => {
      console.log('Connected to Socket.IO');
      socketIo.emit('joinOrderRoom', orderId);
    });

    socketIo.on(`orderStatusUpdate-${orderId}`, (newStatus: string) => {
      setOrder((prevOrder) => {
        if (prevOrder) {
          return { ...prevOrder, status: newStatus };
        }
        return prevOrder;
      });
    });

    socketIo.on('disconnect', () => {
      console.log('Disconnected from Socket.IO');
    });

    return () => {
      socketIo.disconnect();
    };
  }, [orderId]);

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen">Loading order tracking...</div>;
  }

  if (error) {
    return <div className="flex justify-center items-center min-h-screen text-red-500">Error: {error}</div>;
  }

  if (!order) {
    return <div className="flex justify-center items-center min-h-screen">Order not found.</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Order Tracking</h1>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl font-semibold mb-4">Order #{order._id}</h2>
        <p className="text-lg mb-2">Current Status: <span className="font-bold text-blue-600">{order.status}</span></p>
        <p className="text-lg mb-2">Estimated Delivery: <span className="font-bold">{order.etaMinutes} minutes</span></p>
        <p className="text-lg mb-2">Delivery Address: <span className="font-bold">{order.deliveryAddress}</span></p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-4">Items</h2>
        <div className="space-y-3">
          {order.items.map((item, index) => (
            <div key={index} className="flex justify-between items-center">
              <p className="text-gray-700">{item.name} x {item.quantity}</p>
              <p className="font-semibold">{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(item.price * item.quantity)}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-between items-center border-t pt-4 mt-4">
          <p className="text-xl font-bold">Total Amount:</p>
          <p className="text-xl font-bold">{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(order.totalAmount)}</p>
        </div>
      </div>

      <div className="text-center mt-6">
        <Link href="/order-history" className="text-blue-600 hover:underline">
          View Order History
        </Link>
      </div>
    </div>
  );
}

