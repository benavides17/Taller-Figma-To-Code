import React from 'react';
import { MapPin, CreditCard, Bell, HelpCircle, LogOut, ChevronRight } from 'lucide-react';

export default function Profile() {
  const menuItems = [
    { icon: MapPin, label: 'Delivery Address', sub: 'Home — 123 Main St' },
    { icon: CreditCard, label: 'Payment Methods', sub: 'Visa ****4832' },
    { icon: Bell, label: 'Notifications', sub: 'Enabled' },
    { icon: HelpCircle, label: 'Help & Support', sub: '' },
  ];

  return (
    <div className="min-h-screen bg-[#f9f9f9] pb-28">
      <div className="bg-white px-5 pt-10 pb-8 shadow-sm">
        <h1 className="font-bold text-xl text-center text-[#2D2D2D] mb-6">Profile</h1>
        <div className="flex flex-col items-center">
          <img
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80"
            alt="Profile"
            className="w-24 h-24 rounded-full ring-4 ring-[#F9D8D6] ring-offset-2 mb-4"
          />
          <h2 className="font-extrabold text-xl text-[#2D2D2D]">Alex Johnson</h2>
          <p className="text-gray-400 font-medium text-sm mt-1">alex.j@email.com</p>
          <button className="mt-4 bg-[#F9D8D6] text-[#E55B4C] font-bold text-sm px-6 py-2 rounded-full hover:bg-[#E55B4C] hover:text-white transition">
            Edit Profile
          </button>
        </div>
      </div>

      <div className="px-5 py-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { value: '12', label: 'Orders' },
            { value: '$156', label: 'Saved' },
            { value: '4.9', label: 'Rating' },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-2xl p-4 text-center shadow-sm">
              <p className="font-extrabold text-xl text-[#E55B4C]">{stat.value}</p>
              <p className="text-gray-400 text-xs font-semibold mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Menu */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          {menuItems.map((item, idx) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition ${idx < menuItems.length - 1 ? 'border-b border-gray-50' : ''}`}
            >
              <div className="w-10 h-10 rounded-full bg-[#F9D8D6]/60 flex items-center justify-center">
                <item.icon className="w-5 h-5 text-[#E55B4C]" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-bold text-sm text-[#2D2D2D]">{item.label}</p>
                {item.sub && <p className="text-gray-400 text-xs font-medium mt-0.5">{item.sub}</p>}
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" />
            </button>
          ))}
        </div>

        {/* Log out */}
        <button className="mt-6 w-full flex items-center justify-center gap-2 py-4 text-red-400 font-bold text-sm hover:text-red-500 transition">
          <LogOut className="w-4 h-4" />
          <span>Log Out</span>
        </button>
      </div>
    </div>
  );
}
