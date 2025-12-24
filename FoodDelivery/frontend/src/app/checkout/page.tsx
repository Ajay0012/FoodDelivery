'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import api from '@/lib/api';
import Link from 'next/link';

export default function CheckoutPage() {
  const { cart, totalAmount, clearCart, loading, error } = useCart();
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);
  const router = useRouter();

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setOrderError(null);
    setIsProcessing(true);

    if (!deliveryAddress) {
      setOrderError('Please enter a delivery address.');
      setIsProcessing(false);
      return;
    }

    if (cart.length === 0) {
      setOrderError('Your cart is empty. Please add items before checking out.');
      setIsProcessing(false);
      return;
    }

    try {
      const restaurantId = cart[0]?.restaurantId; // Assuming all items are from the same restaurant
      if (!restaurantId) {
        setOrderError('Cannot determine restaurant for order.');
        setIsProcessing(false);
        return;
      }

      const orderItems = cart.map(item => ({
        menuItemId: item.menuItemId,
        quantity: item.quantity,
        price: item.price,
      }));

      const response = await api.post('/orders', {
        restaurantId,
        items: orderItems,
        deliveryAddress,
      });

      const orderId = response.data._id;
      await clearCart(); // Clear cart after successful order placement
      router.push(`/order-tracking/${orderId}`); // Redirect to order tracking page
    } catch (err: any) {
      setOrderError(err.response?.data?.error || 'Failed to place order.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen">Loading cart for checkout...</div>;
  }

  if (error) {
    return <div className="flex justify-center items-center min-h-screen text-red-500">Error loading cart: {error}</div>;
  }

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-gray-600">
        <p className="text-xl mb-4">Your cart is empty.</p>
        <Link href="/restaurants" className="text-blue-600 hover:underline">
          Go to Restaurants
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Checkout</h1>

      <div className="bg-card rounded-xl shadow-lg p-6 mb-6 border border-border">
        <h2 className="text-2xl font-semibold mb-4">Order Summary</h2>
        <div className="space-y-3">
          {cart.map((item) => (
            <div key={item.menuItemId} className="flex justify-between items-center">
              <p className="text-gray-700">{item.name} x {item.quantity}</p>
              <p className="font-semibold">{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(item.price * item.quantity)}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-between items-center border-t pt-4 mt-4">
          <p className="text-xl font-bold">Total:</p>
          <p className="text-xl font-bold">{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(totalAmount)}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-4">Delivery Information</h2>
        <form onSubmit={handlePlaceOrder}>
          <div className="mb-4">
            <label htmlFor="address" className="block text-gray-700 text-sm font-bold mb-2">Delivery Address:</label>
            <textarea
              id="address"
              rows={4}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Enter your delivery address"
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              required
            ></textarea>
          </div>

          {orderError && <p className="text-red-500 text-sm mb-4">{orderError}</p>}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-opacity-50"
            disabled={isProcessing}
          >
            {isProcessing ? 'Processing Order...' : 'Place Order'}
          </button>
        </form>
      </div>
    </div>
  );
}

