'use client';

import Image from 'next/image';
import { useCart } from '@/context/CartContext';

interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description?: string;
  price: number;
  imageUrl?: string;
  isAvailable: boolean;
}

interface MenuItemCardProps {
  menuItem: MenuItem;
}

export default function MenuItemCard({ menuItem }: MenuItemCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = async () => {
    try {
      await addToCart({ menuItemId: menuItem._id, name: menuItem.name, price: menuItem.price, quantity: 1 });
      alert(`${menuItem.name} added to cart!`);
    } catch (err) {
      alert('Failed to add item to cart.');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {menuItem.imageUrl && (
        <div className="relative w-full h-48">
          <Image src={menuItem.imageUrl} alt={menuItem.name} layout="fill" objectFit="cover" />
        </div>
      )}
      <div className="p-4">
        <h3 className="text-xl font-semibold text-gray-800">{menuItem.name}</h3>
        <p className="text-gray-600 mt-1">{menuItem.description}</p>
        <p className="text-gray-800 font-bold mt-2">{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(menuItem.price)}</p>
        <button
          onClick={handleAddToCart}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-opacity-50"
          disabled={!menuItem.isAvailable}
        >
          {menuItem.isAvailable ? 'Add to Cart' : 'Unavailable'}
        </button>
      </div>
    </div>
  );
}
