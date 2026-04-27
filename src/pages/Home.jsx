import React, { useState } from 'react';
import SearchBar from '../components/SearchBar';
import CategoryPill from '../components/CategoryPill';
import FoodCard from '../components/FoodCard';
import PromoCard from '../components/PromoCard';
import { categories, foodItems, promos } from '../data';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All'
    ? foodItems
    : foodItems.filter(item => item.category === activeCategory);

  return (
    <div className="pb-28 pt-8 px-5">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <p className="text-gray-400 font-semibold text-xs tracking-wide uppercase">Deliver to</p>
          <h1 className="font-bold text-lg flex items-center gap-1.5 mt-0.5">
            <span>Home</span>
            <span className="text-[#E55B4C] text-xs">▼</span>
          </h1>
        </div>
        <img
          src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80"
          alt="Profile"
          className="w-11 h-11 rounded-full ring-2 ring-[#F9D8D6] ring-offset-2"
        />
      </div>

      {/* Hero text */}
      <h1 className="text-[28px] font-extrabold mb-6 leading-tight tracking-tight">
        What are you <br /> <span className="text-[#E55B4C]">craving</span> today?
      </h1>

      <SearchBar />

      {/* Promo Carousel */}
      <div className="mt-6 -mx-5">
        <div className="flex gap-3 overflow-x-auto px-5 pb-2 snap-x snap-mandatory scrollbar-hide">
          {promos.map(promo => (
            <div key={promo.id} className="snap-start">
              <PromoCard promo={promo} />
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="mt-6 mb-6">
        <div className="flex gap-2.5 overflow-x-auto pb-2 -mx-5 px-5 scrollbar-hide">
          {categories.map(category => (
            <CategoryPill
              key={category.id}
              category={category}
              active={activeCategory === category.name}
              onClick={() => setActiveCategory(category.name)}
            />
          ))}
        </div>
      </div>

      {/* Popular Items */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-xl">Popular Now</h2>
          <button className="text-[#E55B4C] font-semibold text-sm">See All</button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {filteredItems.map(item => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <p className="text-4xl mb-3">🍽️</p>
            <p className="font-semibold">No items in this category yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
