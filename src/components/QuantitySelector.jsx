import React from 'react';
import { Minus, Plus } from 'lucide-react';

export default function QuantitySelector({ quantity, onIncrease, onDecrease }) {
  return (
    <div className="flex items-center gap-3 bg-white px-3 py-1.5 rounded-full shadow-sm border border-gray-100">
      <button
        onClick={onDecrease}
        className="w-7 h-7 rounded-full bg-[#F9D8D6] flex items-center justify-center text-[#E55B4C] hover:bg-[#E55B4C] hover:text-white transition"
      >
        <Minus className="w-3.5 h-3.5" />
      </button>
      <span className="font-bold text-base w-4 text-center text-[#2D2D2D]">{quantity}</span>
      <button
        onClick={onIncrease}
        className="w-7 h-7 rounded-full bg-[#E55B4C] flex items-center justify-center text-white hover:brightness-110 transition"
        style={{ boxShadow: '0 4px 12px rgba(229,91,76,0.3)' }}
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
