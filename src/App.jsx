import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Detail from './pages/Detail';
import Cart from './pages/Cart';
import Favorites from './pages/Favorites';
import Profile from './pages/Profile';
import Checkout from './pages/Checkout';
import BottomNav from './components/BottomNav';
import { foodItems } from './data';

function AppContent() {
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const location = useLocation();

  const addToCart = (item, quantity) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i);
      }
      return [...prev, { ...item, quantity }];
    });
  };

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) {
      setCart(prev => prev.filter(i => i.id !== id));
      return;
    }
    setCart(prev => prev.map(i => i.id === id ? { ...i, quantity } : i));
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const clearCart = () => setCart([]);

  const toggleFavorite = (id) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Hide bottom nav on detail, checkout, and cart pages
  const hideNavPaths = ['/item/', '/checkout'];
  const showBottomNav = !hideNavPaths.some(p => location.pathname.startsWith(p));

  return (
    <div className="max-w-md mx-auto min-h-screen bg-[#f9f9f9] relative overflow-x-hidden shadow-2xl">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/item/:id" element={<Detail addToCart={addToCart} />} />
        <Route path="/cart" element={
          <Cart
            cart={cart}
            updateQuantity={updateQuantity}
            removeFromCart={removeFromCart}
          />
        } />
        <Route path="/favorites" element={<Favorites favorites={favorites} foodItems={foodItems} />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/checkout" element={<Checkout cart={cart} clearCart={clearCart} />} />
      </Routes>

      {showBottomNav && <BottomNav cartItemCount={cartItemCount} />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
