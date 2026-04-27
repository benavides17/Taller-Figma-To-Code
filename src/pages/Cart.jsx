import React from 'react';
import { ChevronLeft, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import QuantitySelector from '../components/QuantitySelector';
import PrimaryButton from '../components/PrimaryButton';

export default function Cart({ cart, updateQuantity, removeFromCart }) {
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = cart.length > 0 ? 2.99 : 0;
  const total = subtotal + deliveryFee;

  return (
    <div className="min-h-screen bg-[#f9f9f9] pb-36">
      {/* Header */}
      <div className="bg-white px-5 py-5 pt-10 flex items-center shadow-sm sticky top-0 z-40">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition">
          <ChevronLeft className="w-6 h-6 text-[#2D2D2D]" />
        </button>
        <h1 className="font-bold text-xl flex-1 text-center pr-8 text-[#2D2D2D]">My Cart</h1>
      </div>

      <div className="px-5 py-6">
        {cart.length === 0 ? (
          <div className="text-center mt-20">
            <p className="text-6xl mb-4">🛒</p>
            <h2 className="font-bold text-xl text-[#2D2D2D] mb-2">Your cart is empty</h2>
            <p className="text-gray-400 font-medium text-sm mb-6">Looks like you haven't added anything yet</p>
            <button
              onClick={() => navigate('/')}
              className="bg-[#E55B4C] text-white font-bold px-8 py-3 rounded-full shadow-lg hover:brightness-110 transition"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {cart.map(item => (
              <div key={item.id} className="bg-white p-4 rounded-2xl shadow-sm flex items-center gap-4">
                <img src={item.image} alt={item.title} className="w-20 h-20 rounded-xl object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-base text-[#2D2D2D] truncate">{item.title}</h3>
                  <p className="text-gray-400 text-xs font-semibold mt-0.5">{item.restaurant}</p>
                  <p className="text-[#E55B4C] font-bold text-base mt-1">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
                <div className="flex flex-col items-end gap-2 flex-shrink-0">
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-300 hover:text-red-500 p-1 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <QuantitySelector
                    quantity={item.quantity}
                    onIncrease={() => updateQuantity(item.id, item.quantity + 1)}
                    onDecrease={() => updateQuantity(item.id, item.quantity - 1)}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Order Summary */}
        {cart.length > 0 && (
          <div className="mt-8 bg-white rounded-2xl p-5 shadow-sm">
            <h3 className="font-bold text-lg mb-4 text-[#2D2D2D]">Order Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-gray-400 font-medium text-sm">
                <span>Subtotal ({cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
                <span className="text-[#2D2D2D]">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-400 font-medium text-sm">
                <span>Delivery Fee</span>
                <span className="text-[#2D2D2D]">${deliveryFee.toFixed(2)}</span>
              </div>
              <div className="border-t border-dashed border-gray-200 pt-3 flex justify-between items-center">
                <span className="font-bold text-lg text-[#2D2D2D]">Total</span>
                <span className="font-extrabold text-xl text-[#E55B4C]">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Checkout Button */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white px-5 py-5 pb-8 border-t border-gray-100 z-50">
          <PrimaryButton onClick={() => navigate('/checkout')}>
            Checkout — ${total.toFixed(2)}
          </PrimaryButton>
        </div>
      )}
    </div>
  );
}
