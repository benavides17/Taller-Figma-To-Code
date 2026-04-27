import React from 'react';
import { Heart } from 'lucide-react';
import FoodCard from '../components/FoodCard';

export default function Favorites({ favorites, foodItems }) {
  const favoriteItems = foodItems.filter(item => favorites.includes(item.id));

  return (
    <div className="min-h-screen bg-[#f9f9f9] pb-28">
      <div className="bg-white px-5 py-5 pt-10 shadow-sm sticky top-0 z-40">
        <h1 className="font-bold text-xl text-center text-[#2D2D2D]">Favorites</h1>
      </div>

      <div className="px-5 py-6">
        {favoriteItems.length === 0 ? (
          <div className="text-center mt-20">
            <div className="w-20 h-20 rounded-full bg-[#F9D8D6] flex items-center justify-center mx-auto mb-4">
              <Heart className="w-10 h-10 text-[#E55B4C]" />
            </div>
            <h2 className="font-bold text-xl text-[#2D2D2D] mb-2">No favorites yet</h2>
            <p className="text-gray-400 font-medium text-sm">
              Tap the heart icon on any dish to save it here
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {favoriteItems.map(item => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
