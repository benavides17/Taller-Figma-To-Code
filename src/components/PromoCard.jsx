import React from 'react';
import PrimaryButton from './PrimaryButton';

export default function PromoCard({ promo }) {
  return (
    <div
      className="flex-shrink-0 w-64 rounded-2xl p-5 text-white relative overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${promo.color}, ${promo.color}cc)` }}
    >
      <div className="absolute -right-4 -bottom-4 text-7xl opacity-20 rotate-12 select-none">{promo.emoji}</div>
      <h3 className="text-xl font-extrabold mb-1 relative z-10">{promo.title}</h3>
      <p className="text-sm font-semibold opacity-90 relative z-10">{promo.subtitle}</p>
      <div className="mt-4 w-40 relative z-10">
        <PrimaryButton variant="pill">Order Now</PrimaryButton>
      </div>
    </div>
  );
}
