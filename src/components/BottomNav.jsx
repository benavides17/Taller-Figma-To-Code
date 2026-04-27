import React from 'react';
import { Home, Heart, ShoppingBag, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function BottomNav({ cartItemCount = 0 }) {
  const location = useLocation();

  const navItems = [
    { icon: Home, path: '/', label: 'Home' },
    { icon: Heart, path: '/favorites', label: 'Favorites' },
    { icon: ShoppingBag, path: '/cart', label: 'Cart', badge: cartItemCount },
    { icon: User, path: '/profile', label: 'Profile' }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-100 px-6 py-3 pb-5 flex justify-between items-center z-50">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link key={item.path} to={item.path} className="relative flex flex-col items-center gap-0.5">
            <div className="relative">
              <item.icon
                className={`w-6 h-6 transition ${isActive ? 'text-[#E55B4C]' : 'text-gray-400'}`}
                fill={isActive ? 'currentColor' : 'none'}
              />
              {item.badge > 0 && (
                <span className="absolute -top-1.5 -right-2.5 bg-[#E55B4C] text-white text-[9px] font-bold min-w-[16px] h-4 flex items-center justify-center rounded-full px-1">
                  {item.badge}
                </span>
              )}
            </div>
            <span className={`text-[10px] font-semibold transition ${isActive ? 'text-[#E55B4C]' : 'text-gray-400'}`}>
              {item.label}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
