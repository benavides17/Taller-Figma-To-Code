import React from 'react';

export default function PrimaryButton({ children, onClick, className = '' }) {
  return (
    <button
      onClick={onClick}
      className={`w-full h-14 bg-[#E55B4C] text-white rounded-2xl font-bold text-base hover:brightness-110 transition active:scale-[0.98] ${className}`}
      style={{ boxShadow: '0 8px 24px rgba(229,91,76,0.25)' }}
    >
      {children}
    </button>
  );
}
