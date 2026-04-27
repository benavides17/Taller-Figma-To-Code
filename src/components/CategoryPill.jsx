import React from 'react';

export default function CategoryPill({ category, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2.5 rounded-full font-bold text-sm transition-all whitespace-nowrap ${
        active
          ? 'text-white'
          : 'bg-[#F9D8D6] text-[#2D2D2D] hover:bg-[#f0c5c2]'
      }`}
      style={active ? { background: '#E55B4C', boxShadow: '0 8px 24px rgba(229,91,76,0.25)' } : undefined}
    >
      <span className="w-6 h-6 flex items-center justify-center text-sm rounded-full bg-white/20">
        {category.icon}
      </span>
      <span>{category.name}</span>
    </button>
  );
}
