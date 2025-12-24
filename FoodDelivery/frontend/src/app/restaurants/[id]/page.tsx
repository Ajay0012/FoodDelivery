'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import api from '@/lib/api';
import MenuItemCard from '@/components/MenuItemCard';

interface Restaurant {
  id: string;
  name: string;
  description: string;
  cuisine: string;
  location: string;
  avgPrepMinutes: number;
  rating: number;
  isOpen: boolean;
}

interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description?: string;
  price: number;
  imageUrl?: string;
  isAvailable: boolean;
}

export default function RestaurantDetailsPage() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      try {
        const restaurantResponse = await api.get(`/restaurants/${id}`);
        setRestaurant(restaurantResponse.data);

        const menuItemsResponse = await api.get(`/restaurants/${id}/menu`);
        setMenuItems(menuItemsResponse.data);
      } catch (err: any) {
        console.error("Error fetching restaurant or menu:", err);
        setError(err.response?.data?.error || 'Failed to fetch restaurant details or menu');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen">Loading restaurant details...</div>;
  }

  if (error) {
    return <div className="flex justify-center items-center min-h-screen text-red-500">Error: {error}</div>;
  }

  if (!restaurant) {
    return <div className="flex justify-center items-center min-h-screen">Restaurant not found.</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <div className="bg-card rounded-xl shadow-lg p-6 mb-6 border border-border">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{restaurant.name}</h1>
        <p className="text-gray-600 mb-2">{restaurant.cuisine} - {restaurant.location}</p>
        <p className="text-gray-700 mb-4">{restaurant.description}</p>
        <div className="flex items-center">
          <span className="text-yellow-500 font-bold text-lg">⭐ {restaurant.rating.toFixed(1)}</span>
          <span className={`ml-4 px-3 py-1 rounded-full text-sm font-semibold ${restaurant.isOpen ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {restaurant.isOpen ? 'Open' : 'Closed'}
          </span>
          <span className="ml-4 text-gray-600">Avg. Prep: {restaurant.avgPrepMinutes} mins</span>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-4">Menu</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {menuItems.length === 0 && <p className="col-span-full text-center text-gray-600">No menu items available.</p>}
        {menuItems.map((item) => (
          <MenuItemCard key={item.id} menuItem={item} />
        ))}
      </div>
    </div>
  );
}

