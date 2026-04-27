import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Star, Clock, Flame, Heart, MapPin } from 'lucide-react';
import { foodItems } from '../data';
import QuantitySelector from '../components/QuantitySelector';
import PrimaryButton from '../components/PrimaryButton';

export default function Detail({ addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const item = foodItems.find(f => f.id === id);
  const [quantity, setQuantity] = useState(1);
  const [liked, setLiked] = useState(false);

  if (!item) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#f9f9f9] text-gray-400">
      <p className="text-5xl mb-4">🍽️</p>
      <p className="font-bold text-lg">Item not found</p>
      <button onClick={() => navigate('/')} className="mt-4 text-[#E55B4C] font-semibold">Go Home</button>
    </div>
  );

  const handleAddToCart = () => {
    addToCart(item, quantity);
    navigate('/');
  };

  return (
    <div className="bg-white min-h-screen pb-28">
      {/* Header Image */}
      <div className="relative h-72 w-full">
        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <button
          onClick={() => navigate(-1)}
          className="absolute top-10 left-5 bg-white/90 backdrop-blur-md p-2.5 rounded-full text-[#2D2D2D] shadow-md hover:scale-105 transition-transform"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => setLiked(!liked)}
          className="absolute top-10 right-5 bg-white/90 backdrop-blur-md p-2.5 rounded-full shadow-md hover:scale-105 transition-transform"
        >
          <Heart className={`w-5 h-5 ${liked ? 'text-[#E55B4C] fill-[#E55B4C]' : 'text-gray-400'}`} />
        </button>
      </div>

      {/* Content */}
      <div className="px-5 pt-6 pb-6 relative -mt-5 bg-white rounded-t-3xl z-10">
        {/* Title & Price */}
        <div className="flex justify-between items-start mb-1">
          <div className="flex-1 pr-4">
            <h1 className="text-2xl font-extrabold leading-tight text-[#2D2D2D]">{item.title}</h1>
            <p className="text-gray-400 text-sm font-semibold mt-1">{item.restaurant}</p>
          </div>
          <div className="text-2xl font-extrabold text-[#E55B4C]">${item.price.toFixed(2)}</div>
        </div>

        {/* Badges */}
        <div className="flex items-center gap-2.5 mt-4 mb-6 flex-wrap">
          <div className="flex items-center gap-1.5 font-bold text-sm bg-[#F9D8D6]/60 px-3.5 py-1.5 rounded-full text-[#2D2D2D]">
            <Star className="w-4 h-4 text-[#FFB800] fill-[#FFB800]" />
            <span>{item.rating}</span>
          </div>
          <div className="flex items-center gap-1.5 font-bold text-sm bg-gray-100 px-3.5 py-1.5 rounded-full text-gray-500">
            <Flame className="w-4 h-4 text-orange-400" />
            <span>{item.calories} kcal</span>
          </div>
          <div className="flex items-center gap-1.5 font-bold text-sm bg-gray-100 px-3.5 py-1.5 rounded-full text-gray-500">
            <Clock className="w-4 h-4" />
            <span>{item.time}</span>
          </div>
          <div className="flex items-center gap-1.5 font-bold text-sm bg-gray-100 px-3.5 py-1.5 rounded-full text-gray-500">
            <MapPin className="w-4 h-4" />
            <span>{item.distance}</span>
          </div>
        </div>

        {/* Description */}
        <h3 className="font-bold text-lg mb-2 text-[#2D2D2D]">Description</h3>
        <p className="text-gray-400 font-medium text-sm leading-relaxed mb-8">
          {item.description}
        </p>

        {/* Quantity */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg text-[#2D2D2D]">Quantity</h3>
          <QuantitySelector
            quantity={quantity}
            onIncrease={() => setQuantity(q => q + 1)}
            onDecrease={() => setQuantity(q => Math.max(1, q - 1))}
          />
        </div>
      </div>

      {/* Sticky Bottom */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white px-5 py-5 pb-8 border-t border-gray-100 z-50">
        <PrimaryButton onClick={handleAddToCart}>
          Add to Cart — ${(item.price * quantity).toFixed(2)}
        </PrimaryButton>
      </div>
    </div>
  );
}
