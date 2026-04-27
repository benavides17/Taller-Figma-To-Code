import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';

export default function SearchBar() {
  return (
    <div className="flex items-center gap-3 w-full">
      <div className="flex-1 bg-white rounded-full shadow-sm px-4 py-3 flex items-center gap-3 border border-gray-100">
        <Search className="text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="What are you craving?"
          className="bg-transparent flex-1 outline-none text-[#2D2D2D] placeholder-gray-400 font-medium text-sm"
        />
      </div>
      <button className="bg-[#E55B4C] p-3.5 rounded-full text-white flex-shrink-0 shadow-lg hover:brightness-110 transition" style={{ boxShadow: '0 8px 24px rgba(229,91,76,0.25)' }}>
        <SlidersHorizontal className="w-5 h-5" />
      </button>
    </div>
  );
}
