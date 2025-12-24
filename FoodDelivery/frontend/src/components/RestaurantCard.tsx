'use client';

import Link from 'next/link';

interface Restaurant {
  id: string;
  name: string;
  description: string;
  cuisine: string;
  location: string;
  rating: number;
  isOpen: boolean;
}

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export default function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <Link href={`/restaurants/${restaurant.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer">
        <div className="p-4">
          <h2 className="text-xl font-semibold text-gray-800">{restaurant.name}</h2>
          <p className="text-gray-600 mt-1">{restaurant.cuisine} - {restaurant.location}</p>
          <p className="text-gray-700 mt-2">{restaurant.description}</p>
          <div className="flex items-center mt-3">
            <span className="text-yellow-500 font-bold text-lg">⭐ {restaurant.rating.toFixed(1)}</span>
            <span className={`ml-4 px-3 py-1 rounded-full text-sm font-semibold ${restaurant.isOpen ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {restaurant.isOpen ? 'Open' : 'Closed'}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
