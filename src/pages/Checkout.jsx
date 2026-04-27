import React from 'react';
import { CheckCircle, MapPin, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from '../components/PrimaryButton';

export default function Checkout({ cart, clearCart }) {
  const navigate = useNavigate();
  const [placed, setPlaced] = React.useState(false);

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = cart.length > 0 ? 2.99 : 0;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = () => {
    setPlaced(true);
    setTimeout(() => {
      clearCart();
    }, 500);
  };

  if (placed) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-8">
        <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mb-6 animate-bounce">
          <CheckCircle className="w-14 h-14 text-green-500" />
        </div>
        <h1 className="font-extrabold text-2xl text-[#2D2D2D] mb-2 text-center">Order Placed!</h1>
        <p className="text-gray-400 font-medium text-center mb-2">Your food is being prepared</p>
        <div className="flex items-center gap-2 text-gray-400 text-sm font-semibold mb-8">
          <Clock className="w-4 h-4" />
          <span>Estimated delivery: 25–35 min</span>
        </div>
        <PrimaryButton onClick={() => navigate('/')}>
          Back to Home
        </PrimaryButton>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f9f9f9] pb-36">
      <div className="bg-white px-5 py-5 pt-10 shadow-sm sticky top-0 z-40">
        <h1 className="font-bold text-xl text-center text-[#2D2D2D]">Checkout</h1>
      </div>

      <div className="px-5 py-6 space-y-4">
        {/* Delivery Address */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-bold text-base text-[#2D2D2D] mb-3 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#E55B4C]" /> Delivery Address
          </h3>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#F9D8D6]/60 flex items-center justify-center">
              <MapPin className="w-6 h-6 text-[#E55B4C]" />
            </div>
            <div>
              <p className="font-bold text-sm text-[#2D2D2D]">Home</p>
              <p className="text-gray-400 text-xs font-medium">123 Main Street, Apt 4B</p>
            </div>
          </div>
        </div>

        {/* Items Summary */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-bold text-base text-[#2D2D2D] mb-3">Order Items</h3>
          {cart.map(item => (
            <div key={item.id} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
              <div className="flex items-center gap-3">
                <span className="bg-[#F9D8D6]/60 text-[#E55B4C] font-bold text-xs w-6 h-6 rounded-full flex items-center justify-center">{item.quantity}x</span>
                <span className="font-semibold text-sm text-[#2D2D2D]">{item.title}</span>
              </div>
              <span className="font-bold text-sm text-[#2D2D2D]">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        {/* Payment Summary */}
        <div className="bg-white rounded-2xl p-5 shadow-sm space-y-3">
          <h3 className="font-bold text-base text-[#2D2D2D] mb-1">Payment Summary</h3>
          <div className="flex justify-between text-gray-400 font-medium text-sm">
            <span>Subtotal</span>
            <span className="text-[#2D2D2D]">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-400 font-medium text-sm">
            <span>Delivery Fee</span>
            <span className="text-[#2D2D2D]">${deliveryFee.toFixed(2)}</span>
          </div>
          <div className="border-t border-dashed border-gray-200 pt-3 flex justify-between">
            <span className="font-bold text-lg text-[#2D2D2D]">Total</span>
            <span className="font-extrabold text-xl text-[#E55B4C]">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Place Order */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white px-5 py-5 pb-8 border-t border-gray-100 z-50">
        <PrimaryButton onClick={handlePlaceOrder}>
          Place Order — ${total.toFixed(2)}
        </PrimaryButton>
      </div>
    </div>
  );
}
